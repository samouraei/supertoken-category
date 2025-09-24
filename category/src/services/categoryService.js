const { Category, Item, Service, Sequelize } = require('../models');
const { Op } = Sequelize;
const { ServerError } = require('../error-handler/error-handler');

exports.createCategory = async (payload) => {
  try {
    return await Category.create(payload);
  } catch (err) {
    throw new ServerError(err.message || 'Failed to create category', 'category.service createCategory()');
  }
};

exports.getAll = async ({ page = 1, limit = 20, includeItems = false, search, sort = 'name', order = 'ASC' }) => {
  try {
    const offset = (page - 1) * limit;
    const where = search ? { name: { [Op.iLike]: `%${search}%` } } : {};
    const include = includeItems ? [
      { model: Item, as: 'items', include: [{ model: Service, as: 'services' }] }
    ] : [];

    const orderClause = [[sort, order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC']];

    return await Category.findAndCountAll({
      where,
      limit,
      offset,
      include,
      order: orderClause
    });
  } catch (err) {
    throw new ServerError(err.message || 'Failed to get categories', 'category.service getAll()');
  }
};

exports.getById = async (id, includeItems = false) => {
  try {
    const include = includeItems ? [{ model: Item, as: 'items', include: [{ model: Service, as: 'services' }] }] : [];
    return await Category.findByPk(id, { include });
  } catch (err) {
    throw new ServerError(err.message || 'Failed to get category by id', 'category.service getById()');
  }
};

exports.update = async (id, payload) => {
  try {
    const cat = await Category.findByPk(id);
    if (!cat) return null;
    return await cat.update(payload);
  } catch (err) {
    throw new ServerError(err.message || 'Failed to update category', 'category.service update()');
  }
};

exports.remove = async (id) => {
  try {
    const cat = await Category.findByPk(id);
    if (!cat) return null;
    await cat.destroy();
    return cat;
  } catch (err) {
    throw new ServerError(err.message || 'Failed to remove category', 'category.service remove()');
  }
};


