const { z } = require("zod");

const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })  
    .trim()
    .email({message:"Invalid Email"})
    .min(3, "Email must be at least 3 characters long")
    .max(20, "Email must be at most 20 characters long"),

    password: z
    .string({ required_error: "Password is required" })
    .trim()
    .min(3, "Password must be at least 3 characters long")
    .max(20, "Password must be at most 20 characters long"),
})

const signupSchema = loginSchema.extend({
  username: z
    .string({ required_error: "Username is required" })
    .trim()
    .min(3, "Username must be at least 3 characters long")
    .max(20, "Username must be at most 20 characters long"),
  phone: z
    .string({ required_error: "Phone is required" })
    .trim()
    .min(10, "Phone must be at least 3 characters long")
    .max(10, "Phone must be at most 20 characters long"),
  
});



module.exports = {  loginSchema, signupSchema };