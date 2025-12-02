import { Request, Response } from 'express';
import { Order } from '../models/Order';
import { Product } from '../models/Product';

export async function checkout(req: any, res: Response) {
  const { products } = req.body;
  if (!products || !Array.isArray(products) || products.length === 0)
    return res.status(400).json({ message: 'No products' });

  let total = 0;
  for (const item of products) {
    const prod = await Product.findById(item.product);
    if (!prod || prod.stock < item.qty)
      return res.status(400).json({ message: 'Product unavailable', product: item.product });
    total += prod.price * item.qty;
  }

  const newOrder = await Order.create({
    user: req.user._id,
    products,
    total
  });

  for (const item of products) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.qty } });
  }

  return res.status(201).json({ order: newOrder });
}
