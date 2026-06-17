import mongoose from "mongoose";
const MessagesSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: [true, "Message content is required"],
      minLength: [2, "Message must be at least 2 characters long"],
      maxLength: [500, "Message must be less than 500 characters long"],
    },
    reciver_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Reciver id is required"],
    },
    sender_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Sender id is required"],
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Messages", MessagesSchema);
