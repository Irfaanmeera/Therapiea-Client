import productModel, { IProduct } from "../../../models/productModel";
import { BaseRepository } from "../../../repository/baseRepository";

export class ProductRepository extends BaseRepository<IProduct>{

    constructor(){
        super(productModel)
    }
}