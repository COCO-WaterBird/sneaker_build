import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { createCustomItem } from '../services/customItemsAPI'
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

const CreateItem = () => {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('upper')

  const [item, setItem] = useState({
    name: '',
    shoe_type: 'Low Top',
    upper_color: 'Black',
    material: 'Canvas',
    sole_type: 'Standard',
    addon: 'None'
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const totalPrice = calculateTotalPrice(item)

  const updateField = (field, value) => {
    const updatedItem = { ...item, [field]: value }

    if (updatedItem.shoe_type === 'Slip-On' && updatedItem.addon === 'Custom Laces') {
      updatedItem.addon = 'None'
      setError('Slip-On shoes cannot have Custom Laces.')
      setSuccess('')
      setItem(updatedItem)
      return
    }

    setItem(updatedItem)
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationError = validateCustomItem(item)
    if (validationError) {
      setError(validationError)
      return
    }

    try {
      await createCustomItem({
        ...item,
        total_price: totalPrice
      })

      setSuccess('Custom sneakers saved successfully.')
      navigate('/custom-items')
    } catch (err) {
      setError(err.message || 'Failed to save custom sneakers.')
    }
  }

  return (
    <main className="create-page">
      <section className="preview-panel">
        <SneakerPreview item={item} />
        <form className="price-form price-card" onSubmit={handleSubmit}>
          <div className="price-block">
            <span className="price-label">Total Price</span>
            <span className="price-value">${totalPrice}</span>
          </div>
          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}
          <button type="submit" className="primary-button">Save Custom Sneakers</button>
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

export default CreateItem
