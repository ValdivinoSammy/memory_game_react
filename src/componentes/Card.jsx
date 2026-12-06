import { useContext } from "react";
import { FlipContext } from "../context/FlipContext.jsx";
import jogo from "../jogo";

function Card(props) {
    let grid = jogo.tamanhoDaGrid === 20 ? "card cardMaior" : "card cardMenor";
    const {cardFlip, previa} = useContext(FlipContext);

    return (
        <div onClick={()=> cardFlip(props.card)} className={`${grid} ${props.card.flipped || previa === "mostrando"? "flip": ""}`} id={props.card.id}>
            <div className="verse">
                <img alt="verso da carta" className="imageCards" src={`${import.meta.env.BASE_URL}assets/imagens/verso.jfif`}/>
            </div>
            <div className="front">
                <img alt="frente da carta" className="frontCard" src={`${import.meta.env.BASE_URL}${props.card.icon}`} />
            </div>
        </div>
    )
}

export default Card
