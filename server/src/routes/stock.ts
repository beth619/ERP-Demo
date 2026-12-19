import {Router} from 'express'
import {pool} from '../db.js'
 
 const router=Router()

 router.get('/', async(_req,res) =>{
     const { rows }=  await pool.query(
       'select name, quantity, unit, min_stock, is_low from current_stock order by name' 
     )
      res.json(rows)
 })  
  export default router