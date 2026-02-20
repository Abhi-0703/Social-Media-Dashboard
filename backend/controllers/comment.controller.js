const Comment = require("../models/Comment");
const Post = require("../models/Post");
const notificationService = require("../services/notification.service");

exports.createComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
      post: req.params.id,
      author: req.user._id,
      content: req.body.content,
    });

    await Post.findByIdAndUpdate(req.params.id, {
      $inc: { commentCount: 1 },
    });

    await notificationService.createNotification({
      recipient: req.body.postAuthor,
      sender: req.user._id,
      type: "COMMENT",
      post: req.params.id,
    });

    res.json({ success: true, data: comment });
  } catch (err) {
    next(err);
  }
};
