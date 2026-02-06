import './App.css'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import About from './screens/about'
import Home from './screens/home'

function App() {


  return (
    <>
   <Router>
    <Routes>
      <Route path="/about" element={<About/>}/>
      <Route path="/" element={<Home/>}/>
    </Routes>
   </Router>
    </>
  )
}

export default App
