import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { setTimeout as esperar } from "node:timers/promises";

const executavel = process.argv[2];
assert.ok(executavel, "Informe o caminho do jogo instalado.");

const reserva = createServer();
await new Promise(resolve => reserva.listen(0, "127.0.0.1", resolve));
const porta = reserva.address().port;
await new Promise(resolve => reserva.close(resolve));

const jogo = spawn(executavel, [], {
    windowsHide: true,
    env: {
        ...process.env,
        WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS:
            `--remote-debugging-port=${porta} --host-resolver-rules="MAP * ~NOTFOUND, EXCLUDE tauri.localhost"`,
    },
});

async function ate(checar, erro) {
    for (let tentativa = 0; tentativa < 100; tentativa++) {
        const valor = await checar();
        if (valor) return valor;
        await esperar(250);
    }
    throw new Error(erro);
}

let socket;
try {
    const aba = await ate(async () => {
        const resposta = await fetch(`http://127.0.0.1:${porta}/json/list`).catch(() => null);
        if (resposta?.ok) return (await resposta.json()).find(item => item.type === "page");
    }, "A janela do jogo não abriu.");

    socket = new WebSocket(aba.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
        socket.onopen = resolve;
        socket.onerror = reject;
    });

    let id = 0;
    async function avaliar(expression) {
        const numero = ++id;
        return new Promise((resolve, reject) => {
            const limite = setTimeout(() => reject(new Error("O jogo não respondeu.")), 5000);
            socket.onmessage = evento => {
                const resposta = JSON.parse(evento.data);
                if (resposta.id !== numero) return;
                clearTimeout(limite);
                resolve(resposta.result?.result?.value);
            };
            socket.send(JSON.stringify({
                id: numero,
                method: "Runtime.evaluate",
                params: { expression, returnByValue: true },
            }));
        });
    }

    await ate(() => avaliar('Boolean(document.querySelector(".menu-tamanhos button"))'), "O menu não carregou.");
    assert.match(await avaliar("location.origin"), /^(https?:\/\/tauri\.localhost|tauri:\/\/localhost)$/);
    await avaliar('document.querySelector(".menu-tamanhos button").click()');
    await ate(() => avaliar(`
        document.querySelectorAll(".card").length === 20 &&
        [...document.images].every(img => img.complete && img.naturalWidth > 0)
    `), "O tabuleiro ou suas imagens não carregaram.");
    console.log("Instalador, menu e tabuleiro conferidos com rede externa bloqueada.");
} finally {
    socket?.close();
    jogo.kill();
}
