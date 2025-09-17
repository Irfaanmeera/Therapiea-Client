"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRepository = void 0;
const productModel_1 = __importDefault(require("../../../models/productModel"));
const baseRepository_1 = require("../../../repository/baseRepository");
class ProductRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(productModel_1.default);
    }
}
exports.ProductRepository = ProductRepository;
