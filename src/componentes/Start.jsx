import { useContext, useRef } from "react";
import { FlipContext } from "../context/FlipContext.jsx";
import RecordsMural from "./Startcomponentes/RecordsMural.jsx";
import jogo from "../jogo";
import { somDeBotao, somDoInterruptor } from "../sons";
import "./Start.css";

const instaladorWindows = "https://github.com/ValdivinoSammy/memory_game_react/releases/latest/download/Jogo-da-Memoria-Windows-x64.exe";
const instaladorAndroid = "https://github.com/ValdivinoSammy/memory_game_react/releases/download/android-v0.1.2/Jogo-da-Memoria-Android.apk";

function Start() {
    const {setGridEscolhida, modoHard, setModoHard} = useContext(FlipContext);
    const downloads = useRef(null);
    const instalado = ["windows", "android"].includes(import.meta.env.MODE);

    function Gaming(tamanho) {
        jogo.whatIsGrid(tamanho);
        jogo.moves = 0;
        setGridEscolhida(true);
    }

    function trocarModo() {
        setModoHard(!modoHard);
        somDoInterruptor(!modoHard);
    }

    return (
        <main id="start" className="arcade arcade-teclas menu-arcade">
            <div className="arcade-monitor">
                <header className="arcade-topo">
                    <h1>Jogo da Memória</h1>
                    <span className="arcade-led" aria-hidden="true" />
                </header>
                <div className="menu-layout">
                    <section className="arcade-tela menu-jogar" aria-labelledby="menu-tabuleiro">
                        <h2 id="menu-tabuleiro">Escolha o tabuleiro</h2>
                        <div className="menu-tamanhos">
                            <button onClick={() => Gaming(20)}><strong>20</strong> Cartas</button>
                            <button onClick={() => Gaming(30)}><strong>30</strong> Cartas</button>
                        </div>
                        <button className="menu-hard" type="button" role="switch" aria-checked={modoHard} onClick={trocarModo}>
                            <span>Modo Difícil</span>
                            <span className="menu-alavanca" aria-hidden="true">{modoHard ? "ON" : "OFF"}</span>
                        </button>
                    </section>
                    <RecordsMural />
                </div>
                {instalado ? (
                    <div className="menu-base arcade-respiradouro" aria-hidden="true" />
                ) : (
                    <div className="menu-download">
                        <button type="button" aria-haspopup="dialog" onClick={() => downloads.current.showModal()}>DOWNLOAD</button>
                        <dialog ref={downloads} className="menu-dialog menu-dialog-download" aria-labelledby="titulo-download">
                            <h2 id="titulo-download">Downloads</h2>
                            <div className="menu-download-opcoes">
                                <a className="arcade-download" href={instaladorWindows} onClick={somDeBotao}>Baixar para Windows <span>64 bits</span></a>
                                <a className="arcade-download" href={instaladorAndroid} onClick={somDeBotao}>Baixar para Android <span>APK de teste</span></a>
                            </div>
                            <button type="button" onClick={() => downloads.current.close()}>Fechar</button>
                        </dialog>
                    </div>
                )}
            </div>
        </main>
    )
}

export default Start
