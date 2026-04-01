import { Hono } from "hono";
import { getAllPosts, getPostById, createPost, updatePostById, deletePostById } from "../controllers/post.controller.js";

const postRoute = new Hono();

postRoute.get("/", getAllPosts);
postRoute.get("/:id", getPostById);
postRoute.post("/", createPost); 
postRoute.patch("/:id", updatePostById);
postRoute.delete("/:id", deletePostById);

export default postRoute;