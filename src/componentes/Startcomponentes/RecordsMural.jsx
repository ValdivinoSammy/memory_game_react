import { useRef, useState } from "react";
import ExplicandoRecords from "./ExplicandoRecords";

function RecordsMural() {
    const [nome, setNome] = useState(() => localStorage.getItem("apelidoSalvado") || "Anônimo");
    const [whatRecord, setWhatRecord] = useState("20");
    const apelido = useRef(null);
    const ajuda = useRef(null);

    function salvandoApelido(event) {
        event.preventDefault();
        const novoNome = new FormData(event.currentTarget).get("apelido").trim() || "Anônimo";
        setNome(novoNome);
        localStorage.setItem("apelidoSalvado", novoNome);
        apelido.current.close();
    }

    const normal = localStorage.getItem(`recordgrid${whatRecord}`);
    const hard = localStorage.getItem(`recordgrid${whatRecord}Hard`);

    return (
        <section className="menu-recordes" aria-labelledby="menu-recordes">
            <div className="menu-recordes-topo">
                <h2 id="menu-recordes">Recordes</h2>
                <button type="button" aria-label="Sobre os recordes" onClick={() => ajuda.current.showModal()}>?</button>
            </div>
            <div className="menu-recordes-tamanhos" aria-label="Tabuleiro dos recordes" role="group">
                <button type="button" aria-pressed={whatRecord === "20"} onClick={() => setWhatRecord("20")}>20 cartas</button>
                <button type="button" aria-pressed={whatRecord === "30"} onClick={() => setWhatRecord("30")}>30 cartas</button>
            </div>
            <dl className="menu-pontuacoes">
                <div><dt>Normal</dt><dd>{normal ? `${normal} ações` : "—"}</dd></div>
                <div><dt>Difícil</dt><dd>{hard ? `${hard} ações` : "—"}</dd></div>
            </dl>
            <button className="menu-apelido" type="button" onClick={() => apelido.current.showModal()}>
                <span>{nome}</span><span>Editar apelido</span>
            </button>

            <dialog ref={apelido} className="menu-dialog" aria-labelledby="titulo-apelido">
                <h2 id="titulo-apelido">Editar apelido</h2>
                <form onSubmit={salvandoApelido}>
                    <label htmlFor="user-name">Seu nome</label>
                    <input id="user-name" name="apelido" type="text" placeholder="Seu nome" />
                    <div className="menu-dialog-botoes">
                        <button type="button" onClick={() => apelido.current.close()}>Cancelar</button>
                        <button type="submit">Salvar</button>
                    </div>
                </form>
            </dialog>
            <dialog ref={ajuda} className="menu-dialog" aria-labelledby="titulo-recordes">
                <ExplicandoRecords />
                <button type="button" onClick={() => ajuda.current.close()}>Fechar</button>
            </dialog>
        </section>
    )
}

export default RecordsMural
