const { success } = require("../utils/apiResponse");
const postService = require("../services/post.service");

exports.createPost = async (req, res, next) => {
  try {
    const post = await postService.createPost(req.user._id, req.body);
    success(res, post, "Post created");
  } catch (err) {
    next(err);
  }
};

exports.getFeed = async (req, res, next) => {
  try {
    const page = req.query.page || 1;
    const posts = await postService.getFeed(page);
    success(res, posts);
  } catch (err) {
    next(err);
  }
};

exports.like = async (req, res, next) => {
  try {
    const post = await postService.likePost(req.params.id, req.user._id);
    success(res, post);
  } catch (err) {
    next(err);
  }
};

exports.unlike = async (req, res, next) => {
  try {
    const post = await postService.unlikePost(req.params.id, req.user._id);
    success(res, post);
  } catch (err) {
    next(err);
  }
};

exports.createPost = async (req, res, next) => {
  try {
    const mediaUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const post = await postService.createPost(req.user._id, {
      caption: req.body.caption,
      mediaUrl,
      mediaType: req.file?.mimetype.startsWith("video")
        ? "video"
        : "image",
    });

    success(res, post);
  } catch (err) {
    next(err);
  }
};
