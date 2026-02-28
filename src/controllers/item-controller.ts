import type { Request, Response, NextFunction } from 'express';
import { items, type Item } from '../models/item.model.js';

export const createItem = (req: Request, res: Response, next: NextFunction) => {
  try {
      const { name } = req.body;
      const newItem: Item = {
        id: Date.now(),
        name
      };
      items.push(newItem);
      console.log('item created 123');
      res.status(201).json(newItem);
  } catch (error) {
    next(error);
  }
}

export const getItems = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(items);
  } catch(error) {
    next(error);
    console.log(error);
  }
}

export const getItemById = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    const resultItem = items.find((item: Item) => item.id === id);
    if (!resultItem) {
      res.status(401).json({ message: 'item not found' });
      return;
    }
    res.json(resultItem);
  } catch(error) {
    next(error);
  }
}