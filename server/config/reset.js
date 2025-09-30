import './dotenv.js'
import { pool } from './database.js'
import popupsData from '../data/popups.js'

const createTable = async () => {
  const createTableQuery = `
    DROP TABLE IF EXISTS popups;

    CREATE TABLE IF NOT EXISTS popups (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      organizer VARCHAR(255) NOT NULL,
      niche VARCHAR(255) NOT NULL,
      image VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      time VARCHAR(255) NOT NULL,
      address VARCHAR(255) NOT NULL
    );
  `

  try {
    await pool.query(createTableQuery)
    console.log('🎉 popups table created successfully')
  } catch (err) {
    console.error('⚠️ error creating popups table', err)
    throw err
  }
}

const seedPopupsTable = async () => {
  await createTable()

  for (const popup of popupsData) {
    const text = 'INSERT INTO popups (name, organizer, niche, image, description, time, address) VALUES ($1, $2, $3, $4, $5, $6, $7)'
    const values = [
      popup.name,
      popup.organizer,
      popup.niche,
      popup.image,
      popup.description,
      popup.time,
      popup.address
    ]

    pool.query(text, values, (err, res) => {
      if (err) {
        console.error('⚠️ error inserting popup', popup.name, err)
      } else {
        console.log(`✅ ${popup.name} added successfully`)
      }
    })
  }
}

seedPopupsTable()