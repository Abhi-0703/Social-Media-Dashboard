const Post = require("../models/Post");

exports.createPost = async (authorId, data) => {
  const hashtags = data.caption.match(/#\w+/g) || [];

  return Post.create({
    author: authorId,
    caption: data.caption,
    mediaUrl: data.mediaUrl,
    mediaType: data.mediaType,
    hashtags,
  });
};

exports.getFeed = async (page = 1, limit = 10) => {
  return Post.find()
    .populate("author", "username profileImage")
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);
};

exports.likePost = async (postId, userId) => {
  return Post.findByIdAndUpdate(
    postId,
    { $addToSet: { likes: userId } },
    { new: true }
  );
};

exports.unlikePost = async (postId, userId) => {
  return Post.findByIdAndUpdate(
    postId,
    { $pull: { likes: userId } },
    { new: true }
  );
};

await notificationService.createNotification({
  recipient: post.author,
  sender: userId,
  type: "LIKE",
  post: postId,
});
