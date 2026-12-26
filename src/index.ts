import {eq} from "drizzle-orm"
import { db } from "./db/index";
import { usersTable } from "./db/schema/user";

const main = async () => {
const [created] =await db 
.insert(usersTable)
.values({name:"john",age:30,email:"john@gmail.com"})
.returning()
console.log("Created:",created)

await db.$client.end()
}
main();