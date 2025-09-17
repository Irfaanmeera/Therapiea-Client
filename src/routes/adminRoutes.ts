import express from 'express';
import couponRouter from '../api/admin/coupon/couponRouter';
import productRouter from '../api/user/product/productRoutes';
const adminRoutes = express.Router();

adminRoutes.use('/coupons',couponRouter);
adminRoutes.use("/product",productRouter);
export default adminRoutes;