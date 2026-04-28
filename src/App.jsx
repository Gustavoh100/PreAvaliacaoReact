
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Componentes/Header'
import Home from './pages/Home'
import Exer1 from './pages/Exer1'
import Exer2 from './pages/Exer2'
import Exer3 from './pages/Exer3'
function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exer1" element={<Exer1 />} />
        <Route path="/exer2" element={<Exer2 />} />
          <Route path="/exer3" element={<Exer3 />} />
      </Routes>

    </>
  )
}

export default App
