const asyncHandler = require('../middleware/asyncHandler');
const Product = require('../models/productModel');


const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, stock } = req.body;

  if (!name || !description || price === undefined || !category || stock === undefined) {
    res.status(400);
    throw new Error('All fields (name, description, price, category, stock) are required');
  }

  const product = new Product({
    name,
    description,
    price,
    category,
    stock,
  });

  const createdProduct = await product.save();
  res.status(201).json({
    success: true,
    product: createdProduct,
  });
});


const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  res.json({
    success: true,
    count: products.length,
    products,
  });
});


const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json({
      success: true,
      product,
    });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});


const updateProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, stock } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name !== undefined ? name : product.name;
    product.description = description !== undefined ? description : product.description;
    product.price = price !== undefined ? price : product.price;
    product.category = category !== undefined ? category : product.category;
    product.stock = stock !== undefined ? stock : product.stock;

    const updatedProduct = await product.save();
    res.json({
      success: true,
      product: updatedProduct,
    });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});


const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await Product.deleteOne({ _id: req.params.id });
    res.json({
      success: true,
      message: 'Product removed successfully',
    });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
