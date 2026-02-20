const validatePost = ({ caption }) => {
  if (!caption) throw new Error("Caption required");
};

module.exports = { validatePost };
