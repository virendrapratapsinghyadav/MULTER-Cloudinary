import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ImageDetails from '../src/components/ImageDetails'
import ImageGallery from '../src/components/ImageGallery'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Routes>
          <Route path='/' element={<ImageGallery/> }></Route>
          <Route path='/:id' element={<ImageDetails/> }></Route>
        </Routes>
    </>
  )
}

export default App
