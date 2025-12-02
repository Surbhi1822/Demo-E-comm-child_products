import { Request, Response } from 'express';
import { Product } from '../models/Product';

export async function listProducts(req: Request, res: Response) {
  const products = await Product.find({});
  return res.json({ products });
}

export async function getProduct(req: Request, res: Response) {
  const { id } = req.params;
  const product = await Product.findById(id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  return res.json({ product });
}
