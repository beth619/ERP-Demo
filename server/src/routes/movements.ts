import { Router } from 'express'
import { pool } from '../db.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

const TYPES = ['received', 'issued', 'returned', 'damaged']

router.post('/', requireRole('storekeeper', 'manager'), async (req, res) => {
    const { material_id, type, quantity, reference, note } = req.body ?? {}
    const qty = Number(quantity)
    const removing = type === 'issued' || type === 'damaged'

    if (!material_id || !TYPES.includes(type) || !(qty > 0)) {
        return res.status(400).json({ error: 'Invalid material, type, or quantity' })
    }
    if (removing && !reference) {
        return res.status(400).json({ error: 'Say what it was issued for' })
    }

    const user = req.user!

    // 1. Borrow one connection for the whole transaction
    const client = await pool.connect()

    try {
        // 2. Start the transaction
        await client.query('begin')

        // 3. Lock this material's row (and check it exists)
        const { rows: found } = await client.query(
            'select id from materials where id = $1 for update',
            [material_id]
        )
        if (found.length === 0) {
            await client.query('rollback')
            return res.status(404).json({ error: 'Material not found' })
        }

        // 4. Stock check, only when stock is going out
        if (removing) {
            const { rows: stockRows } = await client.query(
                `select coalesce(sum(case when type in ('received','returned') then quantity else -quantity end), 0) as total
                 from stock_movements
                 where site_id = $1 and material_id = $2`,
                [user.site_id, material_id]
            )
            const available = Number(stockRows[0].total)

            if (available < qty) {
                await client.query('rollback')
                return res.status(409).json({ error: `Only ${available} in stock` })
            }
        }

        // 5. Save the movement
        const { rows } = await client.query(
            'insert into stock_movements (site_id, material_id, type, quantity, reference, note, created_by) values ($1,$2,$3,$4,$5,$6,$7) returning *',
            [user.site_id, material_id, type, qty, reference ?? null, note ?? null, user.id]
        )

        // 6. Make it permanent and reply
        await client.query('commit')
        res.status(201).json(rows[0])
    } catch (err) {
        // 7. Something failed: undo everything
        await client.query('rollback')
        console.error(err)
        res.status(500).json({ error: 'Failed to record a movement' })
    } finally {
        // 8. Always give the connection back
        client.release()
    }
})

     router.get('/',async(req,res)=>{
        const user=req.user!
        try{ 
            const {rows}=await pool.query(  `select m.id, m.type, m.quantity, m.reference, m.note, m.created_at,
            mat.name as material, mat.unit,
            u.full_name as recorded_by
     from stock_movements m
     join materials mat on mat.id = m.material_id
     join users u on u.id = m.created_by
     where m.site_id = $1
     order by m.created_at desc
     limit 100`,
    [user.site_id])
            res.json(rows)
        }
        catch (err){
          console.error(err)
          res.status(500).json({error:'Failed to load movements'})

        }
     })
export default router