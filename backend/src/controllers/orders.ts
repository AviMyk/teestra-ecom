import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../index';

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { items, shippingAddressId, billingAddress, paymentMethodId, email } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: { message: 'Order items required' } });
    }

    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        return res.status(404).json({ error: { message: `Product ${item.productId} not found` } });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
        size: item.size,
        color: item.color,
      });
    }

    const tax = Math.round(subtotal * 0.08 * 100) / 100;
    const shipping = subtotal > 100 ? 0 : 10;
    const total = subtotal + tax + shipping;

    const order = await prisma.order.create({
      data: {
        userId: req.userId!,
        shippingAddressId: shippingAddressId || '',
        billingAddress: JSON.stringify(billingAddress),
        paymentMethod: paymentMethodId,
        subtotal,
        tax,
        shipping,
        total,
        status: 'pending',
        items: {
          create: orderItems,
        },
      },
      include: {
        items: { include: { product: true } },
      },
    });

    res.status(201).json({ data: order });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: { message: 'Failed to create order' } });
  }
};

export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.userId },
      include: {
        items: { include: { product: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ data: orders });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: { message: 'Failed to fetch orders' } });
  }
};

export const getOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: { include: { product: true } },
      },
    });

    if (!order) {
      return res.status(404).json({ error: { message: 'Order not found' } });
    }

    if (order.userId !== req.userId) {
      return res.status(403).json({ error: { message: 'Unauthorized' } });
    }

    res.json({ data: order });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: { message: 'Failed to fetch order' } });
  }
};

export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await prisma.order.update({
      where: { id },
      data: { status },
      include: { items: { include: { product: true } } },
    });

    res.json({ data: order });
  } catch (error) {
    console.error('Update order error:', error);
    res.status(500).json({ error: { message: 'Failed to update order' } });
  }
};