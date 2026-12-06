let audio;

function obterAudio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audio ??= new AudioContext({ latencyHint: "interactive" });
    return audio;
}

function tocarNota(contexto, destino, frequencia, inicio, duracao, intensidade) {
    const nota = contexto.createOscillator();
    const volume = contexto.createGain();
    const fim = inicio + duracao;

    nota.type = "triangle";
    nota.frequency.value = frequencia;
    volume.gain.setValueAtTime(0.001, inicio);
    volume.gain.exponentialRampToValueAtTime(intensidade, inicio + 0.008);
    volume.gain.exponentialRampToValueAtTime(0.001, fim);
    nota.connect(volume).connect(destino);
    nota.onended = () => {
        nota.disconnect();
        volume.disconnect();
    };
    nota.start(inicio);
    nota.stop(fim);
}

function tocarNotas(notas, intensidade = 0.075) {
    const contexto = obterAudio();
    if (!contexto) return;

    function tocar() {
        let inicio = contexto.currentTime;
        for (const [frequencia, duracao] of notas) {
            tocarNota(contexto, contexto.destination, frequencia, inicio, duracao, intensidade);
            inicio += duracao + 0.015;
        }
    }

    if (contexto.state === "running") tocar();
    else contexto.resume().then(tocar).catch(() => {});
}

export function somDeBotao() {
    tocarNotas([[620, 0.032], [370, 0.035]], 0.042);
}

export function somDoInterruptor(ligado) {
    tocarNotas(ligado ? [[523, 0.055], [784, 0.085]] : [[659, 0.055], [440, 0.085]]);
}

export function somDeVitoria() {
    tocarNotas([[523, 0.09], [659, 0.09], [784, 0.09], [1047, 0.18], [880, 0.1], [1047, 0.28]]);
}

// Motivo de quatro compassos em Dó maior, com baixo e melodia leves.
const melodia = [
    523, 0, 659, 784, 0, 659, 587, 0,
    440, 0, 523, 659, 0, 523, 494, 0,
    440, 0, 523, 698, 0, 659, 523, 0,
    494, 0, 587, 784, 0, 587, 494, 0,
];
const baixo = [131, 110, 87, 98];

export function iniciarTrilha() {
    const contexto = obterAudio();
    if (!contexto) return;

    const volume = contexto.createGain();
    volume.connect(contexto.destination);
    const pulso = 0.32;
    let passo = 0;
    let proximaNota = contexto.currentTime + 0.16;

    function agendar() {
        if (contexto.state !== "running") return;
        const agora = contexto.currentTime;
        proximaNota = Math.max(proximaNota, agora);

        while (proximaNota < agora + 0.15) {
            if (melodia[passo]) {
                tocarNota(contexto, volume, melodia[passo], proximaNota, 0.22, 0.018);
            }
            if (passo % 4 === 0) {
                tocarNota(contexto, volume, baixo[Math.floor(passo / 8)], proximaNota, 0.52, 0.023);
            }
            passo = (passo + 1) % melodia.length;
            proximaNota += pulso;
        }
    }

    const intervalo = window.setInterval(agendar, 60);
    return () => {
        window.clearInterval(intervalo);
        volume.disconnect();
    };
}
