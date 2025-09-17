import express from 'express';

import productRouter from '../api/user/product/productRoutes';
const userRoutes = express.Router();


userRoutes.use("/product",productRouter)

export default userRoutes;