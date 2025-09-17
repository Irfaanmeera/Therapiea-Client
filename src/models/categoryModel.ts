import mongoose from "mongoose";

export interface ICategory extends mongoose.Document{
    name:string;
    description:string;
}

const categorySchema = new mongoose.Schema({
    name:{type:String, required:true},
    description:{type:String, required:true},
})

export default mongoose.model("Category", categorySchema);