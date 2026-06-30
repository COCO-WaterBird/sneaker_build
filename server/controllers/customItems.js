import { pool } from '../config/database.js'

const buildErrorResponse = (res, statusCode, code, message, operation, error = null) => {
  const response = {
    code,
    message,
    operation,
    timestamp: new Date().toISOString(),
    requestId: res.get('X-Request-ID') || null
  }

  if (error && process.env.NODE_ENV !== 'production') {
    response.details = error.message || String(error)
  }

  console.error(`[${operation}] ${code}: ${message}`, error || '')
  res.status(statusCode).json(response)
}

const isImpossibleCombo = (item) => {
  return item.shoe_type === 'Slip-On' && item.addon === 'Custom Laces'
}

export const getAllCustomItems = async (req, res) => {
  try {
    const results = await pool.query(
      'SELECT * FROM custom_items ORDER BY id ASC'
    )

    res.status(200).json(results.rows)
  } catch (error) {
    buildErrorResponse(res, 500, 'ITEM_FETCH_FAILED', 'Failed to fetch custom items.', 'customItems.getAll', error)
  }
}

export const getCustomItemById = async (req, res) => {
  const id = parseInt(req.params.id)

  try {
    const results = await pool.query(
      'SELECT * FROM custom_items WHERE id = $1',
      [id]
    )

    if (results.rows.length === 0) {
      return res.status(404).json({
        code: 'ITEM_NOT_FOUND',
        message: 'Custom item not found.',
        operation: 'customItems.getById',
        timestamp: new Date().toISOString(),
        requestId: res.get('X-Request-ID') || null
      })
    }

    res.status(200).json(results.rows[0])
  } catch (error) {
    buildErrorResponse(res, 500, 'ITEM_FETCH_FAILED', 'Failed to fetch custom item.', 'customItems.getById', error)
  }
}

export const createCustomItem = async (req, res) => {
  const {
    name,
    shoe_type,
    upper_color,
    material,
    sole_type,
    addon,
    total_price
  } = req.body

  if (!name || !shoe_type || !upper_color || !material || !sole_type || !addon) {
    return res.status(400).json({
      code: 'VALIDATION_FAILED',
      message: 'Please complete all required fields.',
      operation: 'customItems.create',
      timestamp: new Date().toISOString(),
      requestId: res.get('X-Request-ID') || null
    })
  }

  const newItem = {
    shoe_type,
    addon
  }

  if (isImpossibleCombo(newItem)) {
    return res.status(400).json({
      code: 'INVALID_ITEM_COMBINATION',
      message: 'Slip-On shoes cannot have Custom Laces.',
      operation: 'customItems.create',
      timestamp: new Date().toISOString(),
      requestId: res.get('X-Request-ID') || null
    })
  }

  try {
    const results = await pool.query(
      `
      INSERT INTO custom_items
      (name, shoe_type, upper_color, material, sole_type, addon, total_price)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
      `,
      [
        name,
        shoe_type,
        upper_color,
        material,
        sole_type,
        addon,
        total_price
      ]
    )

    res.status(201).json(results.rows[0])
  } catch (error) {
    buildErrorResponse(res, 500, 'ITEM_CREATE_FAILED', 'Failed to create custom item.', 'customItems.create', error)
  }
}

export const updateCustomItem = async (req, res) => {
  const id = parseInt(req.params.id)

  const {
    name,
    shoe_type,
    upper_color,
    material,
    sole_type,
    addon,
    total_price
  } = req.body

  if (!name || !shoe_type || !upper_color || !material || !sole_type || !addon) {
    return res.status(400).json({
      code: 'VALIDATION_FAILED',
      message: 'Please complete all required fields.',
      operation: 'customItems.update',
      timestamp: new Date().toISOString(),
      requestId: res.get('X-Request-ID') || null
    })
  }

  const updatedItem = {
    shoe_type,
    addon
  }

  if (isImpossibleCombo(updatedItem)) {
    return res.status(400).json({
      code: 'INVALID_ITEM_COMBINATION',
      message: 'Slip-On shoes cannot have Custom Laces.',
      operation: 'customItems.update',
      timestamp: new Date().toISOString(),
      requestId: res.get('X-Request-ID') || null
    })
  }

  try {
    const results = await pool.query(
      `
      UPDATE custom_items
      SET name = $1,
          shoe_type = $2,
          upper_color = $3,
          material = $4,
          sole_type = $5,
          addon = $6,
          total_price = $7
      WHERE id = $8
      RETURNING *
      `,
      [
        name,
        shoe_type,
        upper_color,
        material,
        sole_type,
        addon,
        total_price,
        id
      ]
    )

    if (results.rows.length === 0) {
      return res.status(404).json({
        code: 'ITEM_NOT_FOUND',
        message: 'Custom item not found.',
        operation: 'customItems.update',
        timestamp: new Date().toISOString(),
        requestId: res.get('X-Request-ID') || null
      })
    }

    res.status(200).json(results.rows[0])
  } catch (error) {
    buildErrorResponse(res, 500, 'ITEM_UPDATE_FAILED', 'Failed to update custom item.', 'customItems.update', error)
  }
}

export const deleteCustomItem = async (req, res) => {
  const id = parseInt(req.params.id)

  try {
    const results = await pool.query(
      'DELETE FROM custom_items WHERE id = $1 RETURNING *',
      [id]
    )

    if (results.rows.length === 0) {
      return res.status(404).json({
        code: 'ITEM_NOT_FOUND',
        message: 'Custom item not found.',
        operation: 'customItems.delete',
        timestamp: new Date().toISOString(),
        requestId: res.get('X-Request-ID') || null
      })
    }

    res.status(200).json({
      code: 'ITEM_DELETED',
      message: 'Custom item deleted successfully.',
      operation: 'customItems.delete',
      timestamp: new Date().toISOString(),
      requestId: res.get('X-Request-ID') || null
    })
  } catch (error) {
    buildErrorResponse(res, 500, 'ITEM_DELETE_FAILED', 'Failed to delete custom item.', 'customItems.delete', error)
  }
}