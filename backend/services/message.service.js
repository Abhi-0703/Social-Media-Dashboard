const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

exports.createConversation = async (participants) => {
  let convo = await Conversation.findOne({
    participants: { $all: participants, $size: participants.length },
  });

  if (!convo)
    convo = await Conversation.create({ participants });

  return convo;
};

exports.saveMessage = async (conversationId, sender, content) => {
  const message = await Message.create({
    conversation: conversationId,
    sender,
    content,
  });

  await Conversation.findByIdAndUpdate(conversationId, {
    lastMessage: content,
  });

  return message;
};
