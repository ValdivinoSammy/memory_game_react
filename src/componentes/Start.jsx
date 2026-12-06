import { useContext } from "react";
import { FlipContext } from "../context/FlipContext.jsx";
import RecordsMural from "./Startcomponentes/RecordsMural.jsx";
import jogo from "../jogo";
import { somDoInterruptor } from "../sons";
import "./Start.css";

function Start() {
    const {setGridEscolhida, modoHard, setModoHard} = useContext(FlipContext);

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
                <div className="menu-base arcade-respiradouro" aria-hidden="true" />
            </div>
        </main>
    )
}

export default Start
