const DataTypes = require("sequelize");
const dbConnection = require("../database/dbConnection");

const sequelize = dbConnection.getInstance();

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    fname: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    lname: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    cellphone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    mail: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(10),
      allowNull: false,
      defaultValue: "active",
    },
    type: {
      type: DataTypes.STRING(10),
      allowNull: false,
      defaultValue: "user",
    },
    country: {
      type: DataTypes.STRING(4),
      allowNull: false,
      defaultValue: "+1",
    },
    supertoken_id: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: "",
    },
    birthday: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "users",
    timestamps: false, // disable createdAt/updatedAt if not needed
  }
);

module.exports = User;
