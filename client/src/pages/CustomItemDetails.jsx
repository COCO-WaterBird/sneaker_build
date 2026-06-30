import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { getCustomItemById } from '../services/customItemsAPI'

const CustomItemDetails = () => {
  const { id } = useParams()

  const [item, setItem] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const data = await getCustomItemById(id)
        setItem(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [id])

  if (loading) {
    return <p>Loading custom sneaker...</p>
  }

  if (error) {
    return <p className="error-message">{error}</p>
  }

  if (!item) {
    return <p>Custom sneaker not found.</p>
  }

  return (
    <main className="detail-page">
      <h1>{item.name}</h1>

      <p>Shoe Type: {item.shoe_type}</p>
      <p>Upper Color: {item.upper_color}</p>
      <p>Material: {item.material}</p>
      <p>Sole Type: {item.sole_type}</p>
      <p>Add-on: {item.addon}</p>
      <h2>Total Price: ${item.total_price}</h2>

      <Link to={`/custom-items/${item.id}/edit`}>
        Edit This Sneaker
      </Link>

      <br />

      <Link to="/custom-items">
        Back to All Sneakers
      </Link>
    </main>
  )
}

export default CustomItemDetails