import { Link } from 'react-router-dom'
import './style.css'
import { useState } from 'react'

function Exer1() {
    const [numero1, setNumero1] = useState("")
    const [numero2, setNumero2] = useState("")
    const [resultado, setResultado] = useState()



    function handleSubmit(event) {
        event.preventDefault();
        console.log()
        setResultado(Number(numero1) + Number(numero2))



    }

    return (
        <>
            <h1>Exercicios 1</h1>
            <Link to="/">
                <button>navegar para Home</button>
            </Link>
            <form onSubmit={handleSubmit} >
                <label>Digite um numer:</label>
                <input
                    type="text"
                    value={numero1}
                    onChange={(event) => setNumero1(event.target.value)} />
                <label>Digite outro numero:</label>
                <input
                    type="text"
                    value={numero2}
                    onChange={(event) => setNumero2(event.target.value)} />
                <label>Somar os numeros:</label>
                <button type="Submit">Somar</button>
            </form>
            <p>RESULTADO: {resultado}</p>

        </>
    )
} export default Exer1