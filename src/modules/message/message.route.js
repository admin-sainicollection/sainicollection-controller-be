import express from "express";
import {
    createMessage,
    getAllMessages,
    getMessageById,
    getMessagesByEmail,
    getMessagesByService
} from "./message.controller.js";

const router = express.Router();

// POST /api/messages - Create a new message
router.post("/message", createMessage);

// GET /api/messages - Get all messages
router.get("/messages", getAllMessages);

// GET /api/messages/:id - Get message by ID
router.get("/messages/:id", getMessageById);

// GET /api/messages/email/:email - Get messages by email
router.get("/messages/email/:email", getMessagesByEmail);

// GET /api/messages/service/:service - Get messages by service
router.get("/messages/service/:service", getMessagesByService);

export default router;