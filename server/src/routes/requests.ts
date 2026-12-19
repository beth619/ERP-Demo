import { Router } from 'express'
import { pool } from '../db.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()
const Decisions = ['approved', 'rejected']

// Reads the Postgres error code from a caught error, if it has one
function pgCode(err: unknown) {
  return (err as { code?: string }).code
}

router.get('/', async (req, res) => {
  const user = req.user!
  let where = 'r.site_id = $1'
  const values = [user.site_id]

  if (user.role === 'engineer') {
    where += ' and r.requested_by = $2'
    values.push(user.id)
  }

  try {
    const { rows } = await pool.query(
      `select r.id, r.status, r.note, r.created_at, r.decided_at,
              u.full_name as requested_by,
              d.full_name as decided_by,
              coalesce(
                json_agg(json_build_object(
                  'material', m.name, 'unit', m.unit, 'quantity', i.quantity
                )) filter (where i.id is not null),
                '[]'::json
              ) as items
       from material_requests r
       join users u on u.id = r.requested_by
       left join users d on d.id = r.decided_by
       left join request_items i on i.request_id = r.id
       left join materials m on m.id = i.material_id
       where ${where}
       group by r.id, u.full_name, d.full_name
       order by r.created_at desc`,
      values
    )
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to load requests' })
  }
})

router.post('/', requireRole('engineer'), async (req, res) => {
  const { note, items } = req.body ?? {}
  const purpose = typeof note === 'string' ? note.trim() : ''

  if (!purpose || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'A purpose and at least one item are required' })
  }

  for (const item of items) {
    if (!item || !item.material_id || !(Number(item.quantity) > 0)) {
      return res.status(400).json({ error: 'Each item needs a material and a quantity above zero' })
    }
  }

  const user = req.user!
  const client = await pool.connect()

  try {
    await client.query('begin')

    const { rows } = await client.query(
      'insert into material_requests (site_id, requested_by, note) values ($1, $2, $3) returning id',
      [user.site_id, user.id, purpose]
    )
    const requestId = rows[0].id

    for (const item of items) {
      await client.query(
        'insert into request_items (request_id, material_id, quantity) values ($1, $2, $3)',
        [requestId, item.material_id, Number(item.quantity)]
      )
    }

    await client.query('commit')
    res.status(201).json({ id: requestId })
  } catch (err) {
    await client.query('rollback')
    if (pgCode(err) === '23503' || pgCode(err) === '22P02') {
      return res.status(400).json({ error: 'Unknown material' })
    }
    console.error(err)
    res.status(500).json({ error: 'Failed to create request' })
  } finally {
    client.release()
  }
})

router.patch('/:id', requireRole('manager'), async (req, res) => {
  const { id } = req.params
  const user = req.user!
  const { decision } = req.body ?? {}

  if (!Decisions.includes(decision)) {
    return res.status(400).json({ error: 'Decision must be approved or rejected' })
  }

  try {
    const { rows } = await pool.query(
      `update material_requests
       set status = $1, decided_by = $2, decided_at = now()
       where id = $3 and site_id = $4 and status = 'pending'
       returning id`,
      [decision, user.id, id, user.site_id]
    )
    if (rows.length === 0) {
      return res.status(409).json({ error: 'Request not found or already decided' })
    }
    res.json({ id: rows[0].id, status: decision })
  } catch (err) {
    if (pgCode(err) === '22P02') {
      return res.status(400).json({ error: 'Invalid request id' })
    }
    console.error(err)
    res.status(500).json({ error: 'Failed to update request' })
  }
})

export default router