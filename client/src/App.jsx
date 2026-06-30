import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import CreateItem from './pages/CreateItem'
import CustomItemsList from './pages/CustomItemsList'
import CustomItemDetails from './pages/CustomItemDetails'
import EditCustomItem from './pages/EditCustomItem'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <h1>Sneaker Builder</h1>
        <nav className="app-nav">
          <Link className="nav-link" to="/create">
            Create Sneakers
          </Link>
          <Link className="nav-link" to="/custom-items">
            All Custom Sneakers
          </Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<CreateItem />} />
        <Route path="/create" element={<CreateItem />} />
        <Route path="/custom-items" element={<CustomItemsList />} />
        <Route path="/custom-items/:id" element={<CustomItemDetails />} />
        <Route path="/custom-items/:id/edit" element={<EditCustomItem />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
