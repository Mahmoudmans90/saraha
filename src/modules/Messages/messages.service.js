import { create } from "../../DB/db.reposatory.js";
import MessagesModel from "../../DB/Models/Messages.model.js";
import { BadRequestError } from "../../utils/response/error.response.js";
import successResponse from "../../utils/response/success.resonse.js";

export async function SendMessage(req, res) {
  const { content } = req.body;
  const { id: reciver_id } = req.params;
  const sender_id = req.user.id;
  if (!reciver_id || !sender_id) {
    throw BadRequestError("Reciver id and sender id are required");
  }

  const message = await create({
    model: MessagesModel,
    data: {
      content,
      reciver_id,
      sender_id,
    },
  });
  return successResponse({
    res,
    data: {
      message: "Message sent successfully",
      data: message,
    },
    statusCode: 201,
  });
}
