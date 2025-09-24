'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Service extends Model {
    static associate(models) {
      this.belongsTo(models.Item, { foreignKey: 'itemId', as: 'item' });
    }
  }

  Service.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: { type: DataTypes.STRING, allowNull: false },
      price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
      deliveryTimeHours: { type: DataTypes.INTEGER, allowNull: true },
      itemId: { type: DataTypes.UUID, allowNull: false },
    },
    { sequelize, modelName: 'Service' }
  );

  return Service;
};


