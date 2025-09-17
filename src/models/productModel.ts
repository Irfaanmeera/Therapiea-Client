import mongoose from "mongoose";

export interface IProduct extends mongoose.Document{
    name:string;
    description:string;
    price:number;
}

const productSchema = new mongoose.Schema<IProduct>({
    name:{type:String, required:true},
    description:{type:String, required:true},
    price:{type:Number, required:true},
})


export default mongoose.model<IProduct>("Product", productSchema);