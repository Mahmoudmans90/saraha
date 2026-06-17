import { findOne } from "../../DB/db.reposatory.js";
import User from "../../DB/Models/User.model.js";
import successResponse from "../../utils/response/success.resonse.js";

export const getProfile = async (req, res) => {
  const { id } = req.user;
  const user = await findOne({ model: User, filter: { _id: id } });

  return successResponse({
    res,
    message: "Profile retrieved successfully",
    data: user,
  });
};
