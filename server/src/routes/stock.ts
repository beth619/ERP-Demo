import {Router} from 'express'
import {pool} from '../db.js'
 
 const router=Router()

 router.get('/', async(_req,res) =>{
     try {
         const { rows }=  await pool.query(
           'select name, quantity, unit, min_stock, is_low from current_stock order by name' 
         )
         res.json(rows)
     } catch (err) {
         console.error(err)
         res.status(500).json({ error: 'Failed to load stock' })
     }
 })  
  export default router