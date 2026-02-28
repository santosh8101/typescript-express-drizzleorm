import express from 'express';
import { createItem, getItemById, getItems } from './controllers/item-controller.js';
import config from './config/config.js';
const app = express();

app.use(express.json());
const itemRoutes = express.Router();
itemRoutes.get('/', getItems);
itemRoutes.get('/:id', getItemById);
itemRoutes.post('/', createItem);
app.use('/api/items', itemRoutes);
app.listen(config.port, () => {
  console.log(`Server running on port: 3000`)
});
export default app;