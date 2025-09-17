import mongoose from "mongoose";

export interface IUser extends mongoose.Document {
    name: string;
    email: string;
    phoneNumber: number;
    role: "user" | "admin";
    image?: string;
    countryCode: string;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new mongoose.Schema<IUser>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        phoneNumber: { type: Number, required: true, unique: true },
        role: { type: String, default: "user", enum: ["user", "admin"] },
        image: { type: String },
        countryCode: { type: String, required: true },
    },
    { timestamps: true }
);

export default mongoose.model<IUser>("User", userSchema);
