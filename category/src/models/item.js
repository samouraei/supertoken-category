'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Item extends Model {
    static associate(models) {
      this.belongsTo(models.Category, { foreignKey: 'categoryId', as: 'category' });
      this.hasMany(models.Service, { foreignKey: 'itemId', as: 'services' });
    }
  }

  Item.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: { type: DataTypes.STRING, allowNull: false },
      slug: { type: DataTypes.STRING, allowNull: false },
      description: DataTypes.TEXT,
      basePrice: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
      categoryId: { type: DataTypes.UUID, allowNull: false },
    },
    { sequelize, modelName: 'Item' }
  );

  return Item;
};


