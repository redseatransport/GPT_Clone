import {createConversationService} from "../service/chat.service.js";

export async function createConversationController(req, res) {
  try {
    const {question} = req.body;

    const result = await createConversationService(question);

    res.status(201).json({
      success: true,
      message: "Conversation posted successfully.",
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getConversationController(req, res) {
  try {
    res.status(200).json({
      success: true,
      message: "Conversation fetched successfully.",
      data: {
        conversation: [],
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
