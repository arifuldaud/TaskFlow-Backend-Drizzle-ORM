import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";
import { db } from "./db";
import { usersTable } from './db/schema/user';

import { eq } from "drizzle-orm";
import { userRoutes } from "./modules/user/user.routes";
import { globalErrorHandler } from "./errors/globalErrorhandler";

export const app = express();

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Daud",
	});
});
// app.get("/api/users",async(_req:Request,res:Response)=>{
// const users=await db.select().from(usersTable)
// res.status(200).json({
// 	success :true,
// 	message:"Users retrived successfully",
// 	data:users,
// })
// })

// app.post("/api/users",async(req:Request,res:Response)=>{
// const [user] =await db.insert(usersTable).values(req.body).returning()

// res.status(201).json({
// 	success:true,
// 	message:"User created succesfully",
// 	data:user,

// })
// })

// app.get("users/api/:id",async(req:Request,res:Response)=>{

// 	const id =Number(req.params.id)
	
// 	const [user]= await db.select().from(usersTable).where(eq(usersTable.id,id))

//   if (!user) {
//       res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//       return;
//     }
	
// 	res.status(200).json({
// 	success:true,
// 	message:"User retrived succesfully",
// 	data:user,

// })
// })

app.use("/api/users",userRoutes)


// Not FOund Middlware

app.use((_req:Request,res:Response)=>{
	res.status(404).json({message:"Route not found"})
})

app.use(globalErrorHandler)