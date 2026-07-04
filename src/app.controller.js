import dotenv from "dotenv";
import { connectDB, syncDB } from "./DB/connection.js";
import { User } from "./DB/Models/user.model.js";
import { Post } from "./DB/Models/post.model.js";
import { Comment } from "./DB/Models/comment.model.js";
import { userRouter, postRouter, commentRouter } from "./Modules/index.js";
dotenv.config({ path: "./src/Config/dev.env" });

export const bootstrap = async (app, express) => {
  app.use(express.json());

  await connectDB();
  await syncDB();
  //http://localhost:3000/api/v1/user
  app.use("/api/v1/user", userRouter);
  //http://localhost:3000/api/v1/post
  app.use("/api/v1/post", postRouter);
  //http://localhost:3000/api/v1/comment
  app.use("/api/v1/comment", commentRouter);

  app.all("/*dummy", (req, res) => {
    return res.status(400).json({ message: "Not Found Handler" });
  });
};
