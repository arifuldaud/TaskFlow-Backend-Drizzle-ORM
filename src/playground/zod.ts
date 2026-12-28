import { z } from "zod";




const nameSchema=z.string()

const result =  nameSchema.parse(123)
console.log(result.error?.issues)