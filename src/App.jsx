import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Triassic from './pages/Triassic'
import Jurassic from './pages/Jurassic'
import Cretaceous from './pages/Cretaceous'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />
      case 'triassic':
        return <Triassic />
      case 'jurassic':
        return <Jurassic />
      case 'cretaceous':
        return <Cretaceous />
      default:
        return <Home />
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">🦕 Dinosaur History</h1>
          <ul className="nav-links">
            <li><button onClick={() => setCurrentPage('home')} className={currentPage === 'home' ? 'active' : ''}>Home</button></li>
            <li><button onClick={() => setCurrentPage('triassic')} className={currentPage === 'triassic' ? 'active' : ''}>Triassic</button></li>
            <li><button onClick={() => setCurrentPage('jurassic')} className={currentPage === 'jurassic' ? 'active' : ''}>Jurassic</button></li>
            <li><button onClick={() => setCurrentPage('cretaceous')} className={currentPage === 'cretaceous' ? 'active' : ''}>Cretaceous</button></li>
          </ul>
        </div>
      </nav>
      <main className="main-content">
        {renderPage()}
      </main>
      <footer className="footer">
        <p>&copy; 2025 Dinosaur History Project. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
