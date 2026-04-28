import { Link } from 'react-router-dom'
import './style.css'
function Home (){

return ( 
    <>
    <h2>HOME</h2>


    <Link to='Exer1' >
    <button>Exercicio 1</button>
    </Link>
    <Link to='Exer2' >
    <button>Exercicio 2</button>
    </Link>
     <Link to='Exer3' >
    <button>Exercicio 2</button>
    </Link>
     

    </>
)
}export default Home