const User = require("../models/User");

exports.getProfileByUsername = async (username) => {
  return User.findOne({ username })
    .select("-password")
    .populate("followers", "username profileImage")
    .populate("following", "username profileImage");
};

exports.followUser = async (currentUserId, targetUserId) => {
  if (currentUserId === targetUserId)
    throw new Error("Cannot follow yourself");

  const current = await User.findById(currentUserId);
  const target = await User.findById(targetUserId);

  if (!target) throw new Error("User not found");

  if (!current.following.includes(targetUserId)) {
    current.following.push(targetUserId);
    target.followers.push(currentUserId);
    await current.save();
    await target.save();
  }

  return true;
};

exports.unfollowUser = async (currentUserId, targetUserId) => {
  await User.findByIdAndUpdate(currentUserId, {
    $pull: { following: targetUserId },
  });

  await User.findByIdAndUpdate(targetUserId, {
    $pull: { followers: currentUserId },
  });

  return true;
};
