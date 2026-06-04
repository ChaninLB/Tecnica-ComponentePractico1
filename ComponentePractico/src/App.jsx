import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './pages/Home.jsx';
import Information from './pages/Information.jsx';
import Abaut from './pages/Abaut.jsx';
import Header from './Complementos/Header.jsx';

const App = () => {
  return (
    <BrowserRouter>
    <Header />  
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/Abaut' element={<Abaut />}/>
        <Route path='/Information' element={<Information />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
