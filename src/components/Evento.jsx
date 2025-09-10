function Evento ({numero}){

    function meuEvento(){
        console.log(`teste teste ${numero}`)
    }

    return(
        <>
            <p> Selecione uma Frase do titio Cariri</p>
            <br />
            <button onClick={meuEvento}>Cueizy</button>
        </>
    )
}

export default Evento;
