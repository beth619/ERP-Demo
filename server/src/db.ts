/*owkay let's create one database conncetion that the rest of us can reuse
so in order to conncet to a database what do we need we need the conncection url
 its in .env  which is a text file that node our friend can't read
 how do we access it?
 we need to use Node's built-in object of enviroment varialbe so
 where do we get this ? we use a library that can copy our file into the built in object
 how? we import  it 
LINE 1
-----
so in order to access our database we import pg from pg which is a postgress library
 ---
 LINE 2
  now after importing files we need a conncetion in order to conncet with a database
   so we create a pool so that multiple conncetions can be created, saves us time instead of creating multiple conncetions each time
   the conncetion should know to which database it is talking to so we read from .env in which we copied the contents to process.env 
*/

import 'dotenv/config'
import pg from 'pg'

export const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
})
