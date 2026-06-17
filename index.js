import express from "express";
import bootstrap from "./src/app.controller.js";
const app = express();

bootstrap(app, express);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
