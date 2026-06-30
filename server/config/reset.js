import { pool } from './database.js'

const createTables = async () => {
  const query = `
    DROP TABLE IF EXISTS custom_items;

    CREATE TABLE custom_items (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      shoe_type TEXT NOT NULL,
      upper_color TEXT NOT NULL,
      material TEXT NOT NULL,
      sole_type TEXT NOT NULL,
      addon TEXT NOT NULL,
      total_price NUMERIC(10, 2) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `

  try {
    await pool.query(query)
    console.log('custom_items table created successfully')
  } catch (error) {
    console.error('Error creating custom_items table:', error)
  } finally {
    await pool.end()
  }
}

export const resetDatabase = createTables
