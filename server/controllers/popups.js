import { pool } from '../config/database.js'

const getPopups = async (req, res) => {
  try {
      const results = await pool.query('SELECT * FROM popups ORDER BY id ASC')
      res.status(200).json(results.rows)
  } catch (error) {
      res.status(409).json( { error: error.message } )
  }
} 

const getPopupById = async (req, res) => {
    try {
        const selectQuery = `
        SELECT id, name, organizer, niche, image, description, time, address
        FROM popups
        WHERE id=$1
      `
            const popupId = req.params.popupId
            const results = await pool.query(selectQuery, [popupId])
        res.status(200).json(results.rows[0])
    } catch (error) {
        res.status(409).json({ error: error.message })
    }
}

export default { getPopups, getPopupById }