import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { Authorization } from './components/Authorization/Authorization'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Authorization />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
