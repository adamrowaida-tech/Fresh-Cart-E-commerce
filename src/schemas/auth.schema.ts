import * as zod from "zod";

export const myRegisterSchema = zod
  .object({
    name: zod
      .string()
      .min(3, "Name must be at least 3 characters")
      .nonempty("Name is required")
      .max(10, "Name must be at most 10 characters"),
    email: zod.string("Invalid email").nonempty("Email is required"),
    phone: zod
      .string()
      .regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone")
      .nonempty("Phone is required"),
    password: zod
      .string()
      .nonempty("Password is required")
      .min(8, "At least 8 characters")
      .regex(/[0-9]/, "Must contain a number")
      .regex(/[^A-Za-z0-9]/, "Must contain a symbol"),
    rePassword: zod
      .string("Confirm your password")
      .nonempty("Confirm your password"),
  })
  .refine((object) => object.password === object.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export type RegisterType = zod.infer<typeof myRegisterSchema>;
