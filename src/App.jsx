
import { BrowserRouter, Route ,Routes} from 'react-router-dom'
import './App.css'
import Login from './Login'
import Home from './Home'

function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login></Login>}></Route>
      <Route path="/home" element={<Home></Home>}></Route>
    </Routes>
    </BrowserRouter>
      </>
  )
}

export default App
