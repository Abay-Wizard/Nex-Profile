import Home from "./pages/Home"
import {Routes,Route} from 'react-router-dom'
function App() {

  return (
    <div className="p-13">
       <Routes>
         <Route path="/"  element={<Home/>}/>
       </Routes>
    </div>
  )
}

export default App
