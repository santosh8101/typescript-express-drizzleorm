import type { Request, Response, NextFunction } from 'express';
import { items } from "../models/item.model.js";
import { getItems } from "./item-controller.js";

describe('Item Controller', () => {
  it('should return an empty array when no items exist', () => {
    const res = {
      json: jest.fn(),
    } as unknown as Response;
    // Ensure that our in-memory store is empty
    items.length = 0;

    // Execute our controller function
    getItems({} as Request, res, jest.fn());

    expect(res.json).toHaveBeenCalledWith([]);
  })
})