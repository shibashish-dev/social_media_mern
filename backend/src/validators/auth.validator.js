import { body } from "express-validator";

export const registerValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  body("bio").optional().isLength({ max: 300 }).withMessage("Bio too long"),
  body("profile").optional().isURL().withMessage("Profile must be a valid URL"),
  body("dateOfBirth").optional().isISO8601().withMessage("Invalid date format"),
  body("location").optional().isArray(),
];

export const loginValidator = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];
