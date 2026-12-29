import { z } from "zod";




const nameSchema=z.string()

const result =  nameSchema.safeParse(123)
console.log(result.error?.issues)