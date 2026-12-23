import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { pool } from '../db.js'
import jwt from 'jsonwebtoken'


const router = Router()
router.post('/login', async (req, res) => {
    const { email, password } = req.body ?? {}

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' })
    }

    try {
        const { rows } = await pool.query(
            'select id, full_name, role, site_id, password_hash from users where email = $1',
            [String(email).toLowerCase()]
        )
        const user = rows[0]
        const ok = user && (await bcrypt.compare(String(password), user.password_hash))
        if (!ok) {
            return res.status(401).json({ error: 'Wrong email or password' })
        }
        const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET!, { expiresIn: '8h' })

        res.json({
            token,
            user: { id: user.id, full_name: user.full_name, role: user.role, site_id: user.site_id },
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Login failed' })
    }
})
export default router