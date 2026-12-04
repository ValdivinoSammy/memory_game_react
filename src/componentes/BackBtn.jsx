import { useContext } from "react";
import { FlipContext } from "../context/FlipContext.jsx";

function BackBtn(props) {

    const {setBtnBack, setWhatCanvaShow } = useContext(FlipContext);
    
    return (
    <button className="to-back" aria-label="Voltar" onClick={()=>{
        setWhatCanvaShow("Start");
        setBtnBack(false);
    }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 8l-5 5 5 5M4 13h12a4 4 0 0 0 4-4V6" />
        </svg>
    </button>
    )
}

export default BackBtn
