const { msgList, message } = require("../config/messages_user.js");
const { StatusCodes } = require("http-status-codes");
const catchAsync = require("../error-handler/catchAsync.js");
const categoryService = require('../services/categoryService.js');
const itemService = require('../services/itemService.js');
const slugify = require('../utils/slugify.js');
const { NotFoundError } = require('../error-handler/error-handler');


exports.create = catchAsync(async (req, res) => {
  const payload = { ...req.body };
  if (!payload.slug) payload.slug = slugify(payload.name);
  const category = await categoryService.createCategory(payload);
  return message('custom', { status: StatusCodes.CREATED, message: msgList.success.register_step_one.msg, data: category }, res);
});

exports.list = catchAsync(async (req, res) => {
  const p = req.pagination || {
    page: Number(req.query.page || 1),
    limit: Number(req.query.limit || 20),
    search: req.query.search || null,
    includeItems: req.query.includeItems === 'true'
  };

  const result = await categoryService.getAll({
    page: p.page,
    limit: p.limit,
    includeItems: p.includeItems || false,
    search: p.search,
    sort: p.sort,
    order: p.order
  });

  return message('custom', { status: StatusCodes.OK, message: result.rows, results: result.count }, res);
});

exports.get = catchAsync(async (req, res) => {
  const includeItems = req.query.includeItems === 'true';
  const cat = await categoryService.getById(req.params.id, includeItems);
  if (!cat) throw new NotFoundError('Category not found', 'category.controller get()');
  return message('custom', { status: StatusCodes.OK, message: cat }, res);
});

exports.update = catchAsync(async (req, res) => {
  if (req.body.name && !req.body.slug) req.body.slug = slugify(req.body.name);
  const cat = await categoryService.update(req.params.id, req.body);
  if (!cat) throw new NotFoundError('Category not found', 'category.controller update()');
  return message('custom', { status: StatusCodes.OK, data: cat }, res);
});

exports.remove = catchAsync(async (req, res) => {
  const cat = await categoryService.remove(req.params.id);
  if (!cat) throw new NotFoundError('Category not found', 'category.controller remove()');
  return message('custom', { status: StatusCodes.NO_CONTENT }, res);
});

exports.createItem = catchAsync(async (req, res) => {
  const categoryId = req.params.id;
  const category = await categoryService.getById(categoryId);
  if (!category) throw new NotFoundError('Category not found', 'category.controller createItem()');
  const payload = { ...req.body, categoryId };
  if (!payload.slug) payload.slug = slugify(payload.name);
  const item = await itemService.createItem(payload);
  return message('custom', { status: StatusCodes.CREATED, data: item }, res);
});

exports.removeItem = catchAsync(async (req, res) => {
  const { id: categoryId, itemId } = req.params;
  const removed = await itemService.removeItem(categoryId, itemId);
  if (!removed) throw new NotFoundError('Item not found in this category', 'category.controller removeItem()');
  return message('custom', { status: StatusCodes.NO_CONTENT }, res);
});
