import joi from "joi";
export const SendMessageValidation = {
  body: joi.object({
    content: joi.string().min(2).max(500).required(),
  }),
};
