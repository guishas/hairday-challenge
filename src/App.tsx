import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import Components from './pages/components'
import Home from './pages/home'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/components" element={<Components />} />
      </Routes>
    </BrowserRouter>
  )
}
