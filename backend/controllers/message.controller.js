const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

exports.getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id,
    }).populate("participants", "username profileImage");

    res.json({ success: true, data: conversations });
  } catch (err) {
    next(err);
  }
};

exports.getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find({
      conversation: req.params.id,
    }).sort({ createdAt: 1 });

    res.json({ success: true, data: messages });
  } catch (err) {
    next(err);
  }
};
