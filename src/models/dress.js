import mongoose from 'mongoose';
const dressSchema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, name: { type: String, required: true, trim: true, maxlength: 80 }, imageUrl: { type: String, required: true } }, { timestamps: { createdAt: true, updatedAt: false } });
export const Dress = mongoose.model('Dress', dressSchema);
