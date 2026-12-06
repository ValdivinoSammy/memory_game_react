import { useContext, useEffect, useState } from "react";
import { FlipContext } from "../context/FlipContext.jsx";
import jogo from "../jogo";
import Card from "./Card";
import { iniciarTrilha } from "../sons";
import "./GridGame.css";


function GridGame(props) {
    let grid = jogo.tamanhoDaGrid === 20 ? "gridTemplate20cards" : "gridTemplate30cards";
    const {cards, modoHard, previa} = useContext(FlipContext);
    const [trilhaMutada, setTrilhaMutada] = useState(() => localStorage.getItem("trilhaMutada") === "true");

    useEffect(() => {
        if (!trilhaMutada) return iniciarTrilha();
    }, [trilhaMutada]);

    function trocarTrilha() {
        localStorage.setItem("trilhaMutada", String(!trilhaMutada));
        setTrilhaMutada(!trilhaMutada);
    }

    if(!cards) return;
    return (
        <main className="arcade">
            <div className="arcade-monitor">
                <header className="arcade-topo">
                    {props.children}
                    <h1>Jogo da Memória</h1>
                    <button className="arcade-som" type="button" aria-label="Silenciar trilha" aria-pressed={trilhaMutada} title={trilhaMutada ? "Reativar trilha" : "Silenciar trilha"} onClick={trocarTrilha}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M3 9v6h4l5 4V5L7 9H3Z" />
                            {trilhaMutada ? <path d="m16 9 6 6m0-6-6 6" /> : <path d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" />}
                        </svg>
                    </button>
                </header>
                <div className="arcade-tela">
                    <div className="arcade-status">
                        <span>{jogo.tamanhoDaGrid} cartas · {modoHard ? "Difícil" : "Normal"}</span>
                        {previa && <span role="status">{previa === "mostrando" ? "Memorize!" : "Aguarde…"}</span>}
                    </div>
                    <div id="container" className={grid}>
                        {cards.map((card,index) =>
                            <Card key={index} card={card} />
                        )}
                    </div>
                </div>
                <div className="arcade-base" aria-hidden="true">
                    <div className="arcade-adesivo"><span /><i /><i /><i /></div>
                    <div className="arcade-respiradouro" />
                    <div className="arcade-chaveiro">
                        <img src={`${import.meta.env.BASE_URL}assets/animais_soft_pastel_pixel_art/01_gato.png`} alt="" />
                    </div>
                </div>
            </div>
        </main>
    )
}



export default GridGame
