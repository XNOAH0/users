
import Joi = require("joi");

export const userSchema =Joi.object({
    username:Joi.string().min(3).max(30).required(),
    password:Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{4,30}')).required()
})