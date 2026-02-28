import express from 'express';
import Message from './model/messagemodel.js';

const messageRouter = express.Router();

// store a new message
messageRouter.post('/message', async (req, res) => {
    const { senderId, receiverId, content } = req.body;

    if (!senderId || !receiverId || !content) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
        const msg = await Message.create({
            sender: senderId,
            receiver: receiverId,
            content,
        });
        return res.status(201).json(msg);
    } catch (err) {
        console.error('Error saving message:', err);
        return res.status(500).json({ message: err.message });
    }
});

// get conversation history with another user
// caller can pass currentUserId as query parameter for simplicity
messageRouter.get('/message/history/:otherId', async (req, res) => {
    const { otherId } = req.params;
    const currentUserId = req.query.currentUserId;

    if (!currentUserId) {
        return res.status(400).json({ message: 'currentUserId query param required' });
    }

    try {
        const msgs = await Message.find({
            $or: [
                { sender: currentUserId, receiver: otherId },
                { sender: otherId, receiver: currentUserId },
            ],
        })
            .sort('createdAt');

        return res.json(msgs);
    } catch (err) {
        console.error('Error fetching history:', err);
        return res.status(500).json({ message: err.message });
    }
});

export default messageRouter;
