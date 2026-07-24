import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({ googleId: { type: String, required: true, unique: true, index: true }, name: { type: String, required: true }, email: { type: String, required: true, lowercase: true }, profileImage: String }, { timestamps: { createdAt: true, updatedAt: false } });
export const User = mongoose.model('User', userSchema);
