import { Request, Response } from 'express';
import { prisma } from '../index';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 12, category, collection, search, sort = 'popular', minPrice, maxPrice } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = { inStock: true };

    if (category) where.category = { equals: category, mode: 'insensitive' };
    if (collection) where.collection = { equals: collection, mode: 'insensitive' };
    if (minPrice) where.price = { gte: parseFloat(minPrice as string) };
    if (maxPrice) where.price = { ...where.price, lte: parseFloat(maxPrice as string) };

    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    const total = await prisma.product.count({ where });

    let orderBy: any = { createdAt: 'desc' };
    switch (sort) {
      case 'price-low':
        orderBy = { price: 'asc' };
        break;
      case 'price-high':
        orderBy = { price: 'desc' };
        break;
      case 'rating':
        orderBy = { rating: 'desc' };
        break;
      case 'newest':
        orderBy = { createdAt: 'desc' };
        break;
    }

    const products = await prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: parseInt(limit as string),
      include: {
        variants: true,
        reviews: { take: 5 },
      },
    });

    res.json({
      data: products,
      pagination: {
        total,
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        pages: Math.ceil(total / parseInt(limit as string)),
      },
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: { message: 'Failed to fetch products' } });
  }
};

export const getProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        variants: true,
        reviews: {
          include: { user: { select: { id: true, firstName: true, lastName: true, avatar: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!product) {
      return res.status(404).json({ error: { message: 'Product not found' } });
    }

    res.json({ data: product });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: { message: 'Failed to fetch product' } });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, price, originalPrice, category, collection, material, images, sizes, colors } = req.body;

    if (!name || !price || !category || !images || images.length === 0) {
      return res.status(400).json({ error: { message: 'Missing required fields' } });
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : undefined,
        category,
        collection,
        material,
        images,
        sizes,
        colors: colors || [],
        inStock: true,
      },
    });

    res.status(201).json({ data: product });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: { message: 'Failed to create product' } });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, price, originalPrice, category, collection, material, images, sizes, colors, inStock } = req.body;

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        price: price ? parseFloat(price) : undefined,
        originalPrice: originalPrice ? parseFloat(originalPrice) : undefined,
        category,
        collection,
        material,
        images,
        sizes,
        colors,
        inStock,
      },
    });

    res.json({ data: product });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: { message: 'Failed to update product' } });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.product.delete({ where: { id } });

    res.json({ data: { message: 'Product deleted successfully' } });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: { message: 'Failed to delete product' } });
  }
};