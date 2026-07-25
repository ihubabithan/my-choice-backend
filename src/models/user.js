import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  googleId: { type: String, unique: true, sparse: true, index: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, select: false },
  profileImage: String,
}, { timestamps: { createdAt: true, updatedAt: false } });
export const User = mongoose.model('User', userSchema);
