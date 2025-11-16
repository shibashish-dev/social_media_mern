import { body } from "express-validator";

export const postValidator = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 100 })
    .withMessage("Title must be less than 100 characters"),

  body("content")
    .notEmpty()
    .withMessage("Content is required")
    .isLength({ max: 5000 })
    .withMessage("Content must be less than 5000 characters"),

  body("media")
    .optional()
    .isArray()
    .withMessage("Media must be an array of objects"),

  body("media.*.url")
    .optional(),
  body("media.*.type")
    .optional()
    .isIn(["image", "video"])
    .withMessage('Media type must be either "image" or "video"'),
];
