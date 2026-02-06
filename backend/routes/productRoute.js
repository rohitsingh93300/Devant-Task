import express from 'express'
import { createProduct, deleteProduct, stockUpdateStaffOnly, updateProduct, viewAllProduct } from '../controllers/productController.js'
import { isAdmin, isStaff } from '../middleware/role.js'


const router = express.Router()

router.post('/',isAdmin, createProduct)
router.get('/', viewAllProduct)
router.delete('/delete/:productId',isAdmin, deleteProduct)
router.put('/update/:productId',isAdmin, updateProduct)
router.patch('/update/stock/:productId', isStaff, stockUpdateStaffOnly)

export default router