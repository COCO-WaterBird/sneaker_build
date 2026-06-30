import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  getAllCustomItems,
  deleteCustomItem
} from '../services/customItemsAPI'
import SneakerPreview from '../components/SneakerPreview'

import './CustomItemsList.css'

const CustomItemsList = () => {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchItems = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getAllCustomItems()
      setItems(Array.isArray(data) ? data : [])
    } catch (fetchError) {
      setError(fetchError.message || 'Failed to fetch custom items.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const handleDelete = async (id) => {
    const previousItems = items
    setItems((current) => current.filter((item) => item.id !== id))

    try {
      await deleteCustomItem(id)
    } catch (deleteError) {
      setError(deleteError.message || 'Failed to delete custom item.')
      setItems(previousItems)
    }
  }

  const isDatabaseMisconfigured =
    !loading && error && error.toLowerCase().includes('render username')

  return (
    <main className="list-page">
      <div className="list-header">
        <h1>Submitted Custom Sneakers</h1>
        <Link to="/create">Create New Sneakers</Link>
      </div>

      {loading && <p className="helper-text">Loading custom sneakers...</p>}

      {!loading && error && (
        <div className="error-card">
          <p className="error-title">Unable to load custom sneakers</p>
          <p className="error-body">
            {isDatabaseMisconfigured
              ? 'The app is not connected to the database yet. Please update `server/.env` with your Render PostgreSQL credentials, then restart the backend.'
              : error}
          </p>
          <button className="retry-button" onClick={fetchItems}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="empty-state">
          <p>No custom sneakers have been submitted yet.</p>
          <Link className="create-link" to="/create">
            Create your first sneaker
          </Link>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <section className="items-grid">
          {items.map((item) => (
            <article key={item.id} className="item-card">
              <SneakerPreview item={item} />

              <h2 className="item-title">{item.name || 'Untitled'}</h2>

              <div className="item-details">
                <p><span className="detail-label">Type:</span> {item.shoe_type}</p>
                <p><span className="detail-label">Color:</span> {item.upper_color}</p>
                <p><span className="detail-label">Material:</span> {item.material}</p>
                <p><span className="detail-label">Sole:</span> {item.sole_type}</p>
                <p><span className="detail-label">Add-on:</span> {item.addon}</p>
                <h3 className="item-price">Price: ${Number(item.total_price || 0).toFixed(2)}</h3>
              </div>

              <div className="card-actions">
                <Link to={`/custom-items/${item.id}`}>View Details</Link>
                <Link to={`/custom-items/${item.id}/edit`}>Edit</Link>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default CustomItemsList
