const User = require("../models/User");

exports.getOverview = async (userId) => {
  const posts = await Post.find({ author: userId });

  const totalLikes = posts.reduce((sum, p) => sum + p.likes.length, 0);
  const totalComments = posts.reduce((sum, p) => sum + p.commentCount, 0);

  const user = await User.findById(userId);

  const engagementRate =
    user.followers.length > 0
      ? ((totalLikes + totalComments) / user.followers.length) * 100
      : 0;

  const mostEngaged = posts.sort(
    (a, b) =>
      b.likes.length + b.commentCount -
      (a.likes.length + a.commentCount)
  )[0];

  return {
    totalPosts: posts.length,
    totalLikes,
    totalComments,
    followers: user.followers.length,
    engagementRate,
    mostEngagedPost: mostEngaged,
  };
};
