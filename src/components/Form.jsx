import { useState } from "react";

function Form (){
    function cadastrarUsuario(event){
        event.preventDefault()
        console.log(`Cadastrou usuário ${name} com senha ${password}`)
        console.log(name)
        console.log(password)
        alert(`Usuário: ${name} senha: ${password}`);
    }

    const [name, setName] = useState()
    const [password, setPassword] = useState()

    return(
        <>
            <h1>Login</h1>
                <form onSubmit={cadastrarUsuario}>
                    <div>
                        <label htmlFor="name">Nome: </label>
                            <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            placeholder="Digite o Nome"
                            onChange={(event) => setName(event.target.value)}
                            />
                    </div>

                    <div>
                        <label htmlFor="password">Senha: </label>
                            <input 
                            type="password" 
                            id="password" 
                            password="password" 
                            placeholder="Digite sua Senha"
                            onChange={(event) => setPassword(event.target.value)}
                            />
                    </div>

                    <div>
                        <input type="submit" id="cadastrar" cadastrar="cadastrar" value="Cadastrar"/>
                    </div>
                </form>
        </>
    )
}

export default Form;