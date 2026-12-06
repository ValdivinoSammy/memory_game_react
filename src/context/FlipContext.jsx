import { createContext, useEffect, useState } from "react";
import jogo from "../jogo";
import { somDeVitoria } from "../sons";

export const FlipContext = createContext();

export function FlipProvider(props) {
    const [whatCanvaShow, setWhatCanvaShow] = useState("Start");
    const [gridEscolhida, setGridEscolhida] = useState(false);
    const [btnBack, setBtnBack] = useState(false);
    const [cards, setCards] = useState([]);
    const [cardCriado, setCardCriado] = useState(false);
    const [modoHard, setModoHard] = useState(false);
    const [previa, setPrevia] = useState("");

    let recordgrid20 = modoHard? "recordgrid20Hard":"recordgrid20";
    let recordgrid30 = modoHard? "recordgrid30Hard":"recordgrid30";

    useEffect(() => {
        if (gridEscolhida) {
            jogo.clearCards();
            setCards(jogo.createCards());
            setCardCriado(true);
            setGridEscolhida(false);
        }
    }, [gridEscolhida])

    useEffect(() => {
        if (cardCriado) {
            setPrevia(modoHard? "": "mostrando");
            setWhatCanvaShow("Gaming");
            setBtnBack(true);
            setCardCriado(false);
        }
    }, [cardCriado])

    useEffect(() => {
        if (whatCanvaShow !== "Gaming" || !previa) return;

        const tempo = setTimeout(() => {
            setPrevia(previa === "mostrando"? "virando": "");
        }, previa === "mostrando"? 3000: 600);

        return () => clearTimeout(tempo);
    }, [whatCanvaShow, previa])

    function cardFlip(card) {
        if (previa) return;

        if (jogo.setCard(card.id)) {
            if (jogo.secondCard) {
                if (jogo.checkMatch()) {
                    jogo.clearCards();
                    if (jogo.checkGameOver()) {
                        // WinScream
                        somDeVitoria();
                        setBtnBack(false);
                        if (jogo.tamanhoDaGrid === 20) {
                            let record = Number(localStorage.getItem(recordgrid20))
                            if (record) {
                                if (record > jogo.moves) {
                                    localStorage.setItem(recordgrid20, jogo.moves);
                                    setWhatCanvaShow("WinScream");
                                    return;
                                }
                                setWhatCanvaShow("WinScream");
                                return;
                            }
                            localStorage.setItem(recordgrid20, jogo.moves);
                            setWhatCanvaShow("WinScream");
                            return;
                        }

                        if (jogo.tamanhoDaGrid === 30) {
                            let record = Number(localStorage.getItem(recordgrid30))
                            if (record) {
                                if (record > jogo.moves) {
                                    localStorage.setItem(recordgrid30, jogo.moves);
                                    setWhatCanvaShow("WinScream");
                                    return;
                                }
                                setWhatCanvaShow("WinScream");
                                return;
                            }
                            localStorage.setItem(recordgrid30, jogo.moves);
                            setWhatCanvaShow("WinScream");
                            return;
                        }
                    }
                } else {
                    setTimeout(() => {
                        // semPares
                        jogo.unflipCards();
                        setCards([...jogo.cards])
                    }, 600);

                };
            }
            setCards([...jogo.cards])
        }
    }

    function restart() {
        jogo.clearCards();
        jogo.moves = 0;
        setCards(jogo.createCards());
        setPrevia(modoHard? "": "mostrando");
        setWhatCanvaShow("Gaming");
        setBtnBack(true);
    }

    return (
        <FlipContext.Provider value={{ cardFlip, restart, cards, setCards, gridEscolhida, setGridEscolhida, whatCanvaShow, setWhatCanvaShow, btnBack, setBtnBack, modoHard, setModoHard, previa }} >
            {props.children}
        </FlipContext.Provider>
    )
}
