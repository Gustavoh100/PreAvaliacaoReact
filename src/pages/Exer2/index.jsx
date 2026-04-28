import { Link } from 'react-router-dom'
import './style.css'
import { useState } from 'react'
function Exer2() {
    const [valorhora, setValorhora] = useState("")
    const [horas, setHoras] = useState("")
    const [resultado, setResultado] = useState()

    function handleSubmit(event) {
        event.preventDefault();
        console.log()
        setResultado(Number(valorhora) * Number(horas))
    }

    return (
        <>
            <h1>Exercicios 2</h1>
            <Link to="/">
                <button>navegar para Home</button>
            </Link>
            <form onSubmit={handleSubmit}>
                <label>Digite valor ganhado por Hora:</label>
                <input
                    type="text"
                    value={valorhora}
                    onChange={(event) => setValorhora(event.target.value)}
                />
                <label>Digite quantidades de Horas:</label>
                <input
                    type="text"
                    value={horas}
                    onChange={(event) => setHoras(event.target.value)}
                />
                <label>salario</label>
                <button type="submit">conta</button>
            </form>
            <p>resultado:{resultado}</p>
        </>
    )
} export default Exer2