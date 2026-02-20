const validateProfileUpdate = ({ bio }) => {
  if (bio && bio.length > 250)
    throw new Error("Bio too long");
};

module.exports = { validateProfileUpdate };
