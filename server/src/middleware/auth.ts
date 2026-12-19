import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { pool } from '../db.js'

export type Role = 'storekeeper' | 'engineer' | 'manager'
export interface AuthUser {
    id: string
    full_name: string
    role: Role
    site_id: string
}
declare global {
    namespace Express {
        interface Request {
            user?: AuthUser
        }
    }
}
export async function authenticate(req: Request, _res: Response, next: NextFunction) {
    const header = req.header('authorization')
    if (header?.startsWith('Bearer ')) {

        try {
            const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET!) as { sub: string }
            const { rows } = await pool.query(
                'select id,full_name,role,site_id from users where id= $1 ',
                [payload.sub]
            )
            if (rows[0]) req.user = rows[0]

        }
        catch {


        }

    } 
     next()
}
export function requireLogin(req:Request,res:Response,next:NextFunction){
    if (!req.user){
        return res.status(401).json ({
            error:'Unauthorized'
        })
    }
    next()
}
export function requireRole(...roles:Role[]){
     return function (req:Request,res:Response,next:NextFunction){
        if(!req.user){
            return res.status(401).json({error:'Unauthorized'})
        }
       if(!roles.includes(req.user.role)){
            return  res.status(403).json({error:'Not allowed for your role'})
        }
          next()
     }
   
     }
