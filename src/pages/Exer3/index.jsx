import { Link } from 'react-router-dom'
import './style.css'
import { useState } from 'react'
function Exer3() {
    const [peso1, setPeso1] = useState("")
   const [peso2, setPeso2] = useState("")
   const [peso3, setPeso3] = useState("")
   const [peso4, setPeso4] = useState("")
   const [peso5, setPeso5] = useState("")
    const [resultado, setResultado] = useState()
    function handleSubmit (event){
    event.preventDefault ();
    console.log()
    setResultado (Number(peso1)+Number(peso2)+Number(peso3)+Number(peso4)+Number(peso5)/5)
    
    }
return<>
<h1>Exercicios 3</h1>
            <Link to="/">
                <button>navegar para Home</button>
            </Link>
<form onSubmit={}>
<label>Digite o nome da pessoa1</label>
<input 
type="text" 
value={peso1}
onChange={(event)=> setPeso1 (event.target.value)}
/>
<label>Digite o nome da pessoa2</label>
<input 
type="text" 
value={peso2}
onChange={(event)=> setPeso2 (event.target.value)}
/>
<label>Digite o nome da pessoa3</label>
<input 
type="text" 
value={peso3}
onChange={(event)=> setPeso3 (event.target.value)}
/>
<label>Digite o nome da pessoa4</label>
<input 
type="text" 
value={peso4}
onChange={(event)=> setPeso4 (event.target.value)}
/>
<label>Digite o nome da pessoa5</label>
<input 
type="text" 
value={peso5}
onChange={(event)=> setPeso5 (event.target.value)}
/>

<label>aperte para saber as medias dos pesos:</label>
<button type="submit">media</button>
</form>
<p>resultado{resultado}</p>

</>

} export default Exer3