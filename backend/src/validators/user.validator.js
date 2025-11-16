// validators/userValidator.js
import { body } from "express-validator";

export const updateUserValidator = [
  body("bio")
    .optional()
    .isString()
    .isLength({ max: 250 })
    .withMessage("Bio must be at most 250 characters long"),

  body("name").optional().isString().withMessage("Name must be a string"),
  body("dateOfBirth")
    .optional()
    .isISO8601()
    .toDate()
    .withMessage("Invalid date of birth format"),
  body("location")
    .optional()
    .isObject()
    .withMessage("Location must be an object"),
];
