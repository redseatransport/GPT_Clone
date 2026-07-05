import db from "../../../db/db.config.js";

export async function createConversationService(question) {
  try {
    // Save the user's message
    await db.query("INSERT INTO conversation (role, content) VALUES (?, ?)", [
      "user",
      question,
    ]);

    // Mock assistant response
    const assistantReply = `You asked: ${question}`;

    // Save the assistant's reply
    await db.query("INSERT INTO conversation (role, content) VALUES (?, ?)", [
      "assistant",
      assistantReply,
    ]);

    return {
      userConversation: {
        role: "user",
        content: question,
      },
      assistantConversation: {
        role: "assistant",
        content: assistantReply,
      },
    };
  } catch (error) {
    throw error;
  }
}
