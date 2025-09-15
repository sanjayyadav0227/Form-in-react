import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SignIn from './SignIn'
import Login from './LogIn'
import Header from './Header'

function App() {
  

  return (
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<SignIn/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
