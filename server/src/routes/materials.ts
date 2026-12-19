import {Router} from 'express'
import {pool} from '../db.js'
 
 const router=Router();

 router.get('/',async(_req,res)=>{
     const {rows}=await pool.query(
       'select id, name, category, unit, min_stock from materials order by name'
     )
     res.json(rows)
 })
 export default router