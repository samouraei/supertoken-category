// Middleware: parse pagination, sorting and search query params and expose `req.pagination`.
// Query params supported: `page`, `limit`, `sort`, `order`, `search`.
// Example: GET /api/categories?page=2&limit=10&sort=name&order=asc&search=shoe
const allowedSortFields = ['name', 'createdAt', 'updatedAt', 'basePrice'];

function paginate(req, res, next) {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 20));
  const offset = (page - 1) * limit;

  const sort = req.query.sort || 'createdAt';
  const order = (req.query.order || 'DESC').toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
  const search = req.query.search || null;
  const includeItems = req.query.includeItems === 'true';

  const where = {};
  if (search) {
    // leave actual like/ilike building to controller/service; include search value here
    where.search = search;
  }

  req.pagination = {
    page,
    limit,
    offset,
    sort: allowedSortFields.includes(sort) ? sort : 'createdAt',
    order,
    search,
    where,
    includeItems,
  };

  next();
}

module.exports = paginate;
