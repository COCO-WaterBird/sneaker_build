import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import {
  getCustomItemById,
  updateCustomItem
} from '../services/customItemsAPI'
import { calculateTotalPrice } from '../utilities/calcPrice'
import { validateCustomItem } from '../utilities/validation'

import SneakerPreview from '../components/SneakerPreview'
import OptionSection from '../components/OptionSection'

import './CreateItem.css'

const SECTION_CONFIG = [
  {
    key: 'upper',
    label: 'UPPER COLOR',
    field: 'upper_color',
    options: ['Black', 'White', 'Red', 'Blue']
  },
  {
    key: 'material',
    label: 'MATERIAL',
    field: 'material',
    options: ['Canvas', 'Leather', 'Suede']
  },
  {
    key: 'sole',
    label: 'SOLE TYPE',
    field: 'sole_type',
    options: ['Standard', 'Platform', 'Sport']
  },
  {
    key: 'addons',
    label: 'ADD-ONS',
    field: 'addon',
    options: ['None', 'LED Lights', 'Custom Laces']
  }
]

const EditCustomItem = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [item, setItem] = useState(null)
  const [activeSection, setActiveSection] = useState('upper')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const data = await getCustomItemById(id)
        setItem({
          name: data.name || '',
          shoe_type: data.shoe_type || 'Low Top',
          upper_color: data.upper_color || 'Black',
          material: data.material || 'Canvas',
          sole_type: data.sole_type || 'Standard',
          addon: data.addon || 'None'
        })
      } catch (err) {
        setError(err.message || 'Failed to load custom sneaker.')
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [id])

  const updateField = (field, value) => {
    if (!item) return

    const updatedItem = { ...item, [field]: value }

    if (updatedItem.shoe_type === 'Slip-On' && updatedItem.addon === 'Custom Laces') {
      updatedItem.addon = 'None'
    }

    setItem(updatedItem)
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!item) return

    const validationError = validateCustomItem(item)
    if (validationError) {
      setError(validationError)
      return
    }

    const totalPrice = calculateTotalPrice(item)

    try {
      setSaving(true)
      await updateCustomItem(id, {
        ...item,
        total_price: totalPrice
      })
      navigate('/custom-items')
    } catch (err) {
      setError(err.message || 'Failed to update custom sneaker.')
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="helper-text">Loading custom sneaker...</p>
  }

  if (!item) {
    return <p>Custom sneaker not found.</p>
  }

  const totalPrice = calculateTotalPrice(item)

  return (
    <main className="create-page">
      <section className="preview-panel">
        <SneakerPreview item={item} />
        <form className="price-form" onSubmit={handleSubmit}>
          <div className="price-block">
            <span className="price-label">Total Price</span>
            <span className="price-value">${totalPrice}</span>
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="primary-button" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </section>

      <section className="config-panel">
        <nav className="section-tabs">
          {SECTION_CONFIG.map((section) => (
            <button
              key={section.key}
              type="button"
              className={`section-tab ${activeSection === section.key ? 'is-active' : ''}`}
              onClick={() => setActiveSection(section.key)}
            >
              {section.label}
            </button>
          ))}
        </nav>

        {SECTION_CONFIG.map((section) => (
          <div
            key={section.key}
            className={`section-body ${activeSection === section.key ? 'is-active' : ''}`}
          >
            <OptionSection
              label={section.label}
              field={section.field}
              options={section.options}
              value={item[section.field]}
              onChange={(value) => updateField(section.field, value)}
            />
          </div>
        ))}

        <div className="config-footer">
          <label className="name-field">
            <span>Sneaker Name</span>
            <input
              type="text"
              name="name"
              value={item.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Name your design"
            />
          </label>
          <div className="shoe-type-row">
            <span className="helper-text">Shoe Type</span>
            <div className="shoe-type-options">
              {['Low Top', 'High Top', 'Slip-On'].map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`shoe-type-button ${item.shoe_type === type ? 'is-selected' : ''}`}
                  onClick={() => updateField('shoe_type', type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default EditCustomItem
