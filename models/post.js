// models/post.js
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Post = sequelize.define("Post", {
    content: {
      type: DataTypes.STRING,
      allowNull: false
    },
  });

  return Post;
};
