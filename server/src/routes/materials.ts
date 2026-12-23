import {Router} from 'express'
import {pool} from '../db.js'
 
 const router=Router();

 router.get('/',async(_req,res)=>{
     try {
         const {rows}=await pool.query(
           'select id, name, category, unit, min_stock from materials order by name'
         )
         res.json(rows)
     } catch (err) {
         console.error(err)
         res.status(500).json({ error: 'Failed to load materials' })
     }
 })
 export default router