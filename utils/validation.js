import { body } from "express-validator";

const self = {};

self.registerValidation = [
  body("firstName").not().isEmpty(),
  body("lastName").not().isEmpty(),
  body("email").not().isEmpty().isEmail(),
  body("password").not().isEmpty().isLength({ min: 6 }),
];

self.loginValidation = [
  body("email").not().isEmpty().isEmail(),
  body("password").not().isEmpty(),
];

export default self;
