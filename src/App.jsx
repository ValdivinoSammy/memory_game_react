import { useContext, useEffect } from "react";
import { FlipContext } from "./context/FlipContext.jsx";
import Start from "./componentes/Start.jsx";
import GridGame from "./componentes/GridGame.jsx";
import WinScream from "./componentes/WinScream";
import BackBtn from "./componentes/BackBtn.jsx";
import { somDeBotao } from "./sons";


function App() {
    const { whatCanvaShow, btnBack} = useContext(FlipContext);

    useEffect(() => {
        const raiz = document.getElementById("root");

        function tocarClique(event) {
            if (event.target.closest?.('button:not(:disabled):not([role="switch"])')) {
                somDeBotao();
            }
        }

        raiz.addEventListener("click", tocarClique, true);
        return () => raiz.removeEventListener("click", tocarClique, true);
    }, []);

    return (
        <>
            {whatCanvaShow === "Start" && <Start />}
            {whatCanvaShow === "Gaming" && <GridGame>{btnBack && <BackBtn />}</GridGame>}
            {whatCanvaShow === "WinScream" && <WinScream  />}
        </>
    )
}

export default App
