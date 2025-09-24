const { Item, Service } = require('../models');
const { ServerError } = require('../error-handler/error-handler');

exports.createItem = async (payload) => {
  try {
    return await Item.create(payload);
  } catch (err) {
    throw new ServerError(err.message || 'Failed to create item', 'item.service createItem()');
  }
};

exports.getItemsByCategory = async (categoryId, { page = 1, limit = 50 } = {}) => {
  try {
    return await Item.findAndCountAll({
      where: { categoryId },
      include: [{ model: Service, as: 'services' }],
      limit,
      offset: (page - 1) * limit
    });
  } catch (err) {
    throw new ServerError(err.message || 'Failed to get items', 'item.service getItemsByCategory()');
  }
};

exports.removeItem = async (categoryId, itemId) => {
  try {
    const item = await Item.findOne({ where: { id: itemId, categoryId } });
    if (!item) return null;
    await item.destroy();
    return item;
  } catch (err) {
    throw new ServerError(err.message || 'Failed to remove item', 'item.service removeItem()');
  }
};


