import connectToDatabase from "./DB/connection.js";
import {
  authController,
  messagesController,
  userController,
} from "./modules/index.js";
import cors from "cors";
import { GlobalErrorHandler } from "./utils/response/error.response.js";

const bootstrap = async (app, express) => {
  await connectToDatabase();
  app.use(cors(["*"]));
  app.use(express.json());
  app.use("/auth", authController);
  app.use("/user", userController);
  app.use("/messages", messagesController);
  app.use(GlobalErrorHandler);
};

export default bootstrap;
