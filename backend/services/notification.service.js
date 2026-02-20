const Notification = require("../models/Notification");

exports.createNotification = async (data) => {
  return Notification.create(data);
};
