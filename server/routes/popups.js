import express from 'express'
import PopupsController from '../controllers/popups.js'

const router = express.Router()
router.get('/', PopupsController.getPopups);
router.get('/:popupId', PopupsController.getPopupById)

export default router