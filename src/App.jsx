import { useState } from 'react'
import './App.css'
import Cards from './Components/Cards'
import Navbar from './Components/Navbar'
import Sidebar from './Components/Sidebar'

function App() {
  const [selectedClothes, setSelectedClothes] = useState(null)

  return (
    <>
      <Navbar/>
      <div style={{display:"flex"}}>
        <Sidebar data={selectedClothes}/>
        <Cards onSelect={setSelectedClothes}/>
      </div>
    </>
  )
}

export default App
