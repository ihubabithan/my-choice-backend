import mongoose from 'mongoose';
const dressSchema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, name: { type: String, required: true, trim: true, maxlength: 80 }, category: { type: String, enum: ['traditional', 'modern'], default: 'modern' }, imageUrl: { type: String, required: true }, suggestionPausedUntil: { type: String }, suggestionPausedForever: { type: Boolean, default: false } }, { timestamps: { createdAt: true, updatedAt: false } });
export const Dress = mongoose.model('Dress', dressSchema);
