import { useContext } from "react";
import { FlipContext } from "../context/FlipContext.jsx";
import jogo from "../jogo";
import "./WinScream.css";

function WinScream() {
    const {setWhatCanvaShow , restart, modoHard} = useContext(FlipContext);
    const record = localStorage.getItem(`recordgrid${jogo.tamanhoDaGrid}${modoHard ? "Hard" : ""}`);

    return (
        <main className="arcade arcade-teclas">
            <div className="arcade-monitor vitoria-monitor">
                <header className="arcade-topo">
                    <h1>Jogo da Memória</h1>
                    <span className="arcade-led" aria-hidden="true" />
                </header>
                <section className="arcade-tela vitoria-tela" aria-labelledby="titulo-vitoria">
                    <div className="vitoria-trofeu" aria-hidden="true" />
                    <h2 id="titulo-vitoria">Você venceu!</h2>
                    <p>{jogo.tamanhoDaGrid} cartas · {modoHard ? "Hard" : "Normal"}</p>
                    <dl className="vitoria-pontuacao">
                        <div><dt>Movimentos</dt><dd>{jogo.moves}</dd></div>
                        <div><dt>Recorde</dt><dd>{record ?? "—"}</dd></div>
                    </dl>
                </section>
                <div className="vitoria-acoes">
                    <button type="button" onClick={restart}>Jogar de novo</button>
                    <button type="button" onClick={()=> setWhatCanvaShow("Start")}>Tela inicial</button>
                </div>
                <div className="vitoria-base arcade-respiradouro" aria-hidden="true" />
            </div>
        </main>
    )
}

export default WinScream
