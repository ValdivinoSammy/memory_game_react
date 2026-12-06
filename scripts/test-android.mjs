import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { setTimeout as esperar } from "node:timers/promises";

const pacote = "io.github.valdivinosammy.memorygame.teste";
const atividade = "io.github.valdivinosammy.memorygame.MainActivity";
const adb = (...args) => execFileSync("adb", args, { encoding: "utf8", timeout: 30_000 }).trim();

async function ate(checar, mensagem) {
    for (let tentativa = 0; tentativa < 80; tentativa++) {
        const valor = await checar();
        if (valor) return valor;
        await esperar(250);
    }
    throw new Error(mensagem);
}

adb("install", "Jogo-da-Memoria-Android.apk");
adb("shell", "cmd", "connectivity", "airplane-mode", "enable");
adb("shell", "svc", "wifi", "disable");
adb("shell", "svc", "data", "disable");
assert.equal(adb("shell", "settings", "get", "global", "airplane_mode_on"), "1");
console.log(adb("shell", "am", "start", "-W", "-n", `${pacote}/${atividade}`));

const pid = adb("shell", "pidof", "-s", pacote);
const porta = adb("forward", "tcp:0", `localabstract:webview_devtools_remote_${pid}`);
let socket;
try {
    const aba = await ate(async () => {
        const r = await fetch(`http://127.0.0.1:${porta}/json/list`, { signal: AbortSignal.timeout(800) }).catch(() => null);
        if (r?.ok) return (await r.json()).find(item => item.type === "page");
    }, "Não foi possível conectar ao WebView do APK de teste.");

    socket = new WebSocket(aba.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
        socket.onopen = resolve;
        socket.onerror = reject;
    });

    let id = 0;
    function avaliar(expression) {
        const numero = ++id;
        return new Promise((resolve, reject) => {
            const limite = setTimeout(() => reject(new Error("O WebView não respondeu.")), 5000);
            socket.onmessage = evento => {
                const resposta = JSON.parse(evento.data);
                if (resposta.id !== numero) return;
                clearTimeout(limite);
                if (resposta.error || resposta.result?.exceptionDetails) {
                    reject(new Error(JSON.stringify(resposta)));
                } else {
                    resolve(resposta.result?.result?.value);
                }
            };
            socket.send(JSON.stringify({ id: numero, method: "Runtime.evaluate", params: { expression, returnByValue: true } }));
        });
    }

    await ate(() => avaliar('Boolean(document.querySelector(".menu-tamanhos button"))'), "O menu não abriu no APK.");
    assert.equal(await avaliar("location.origin"), "https://localhost");
    assert.equal(await avaliar('Boolean(document.querySelector(".menu-download"))'), false);
    await avaliar('document.querySelector(".menu-tamanhos button").click()');
    await ate(() => avaliar(`
        document.querySelectorAll(".card").length === 20 &&
        [...document.images].every(img => img.complete && img.naturalWidth > 0)
    `), "O tabuleiro ou suas imagens não carregaram em modo avião.");
    console.log("APK instalado e verificado em modo avião com 20 cartas e todas as imagens.");
} finally {
    socket?.close();
    adb("forward", "--remove", `tcp:${porta}`);
}
