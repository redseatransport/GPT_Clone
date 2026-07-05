import express from "express";

import {
  createConversationController,
  getConversationController,
} from "./controller/chat.controller.js";

const chatRouter = express.Router();

// Create a new conversation
chatRouter.post("/conversation", createConversationController);

// Get allconversation
chatRouter.get("/conversation", getConversationController);

export default chatRouter;
