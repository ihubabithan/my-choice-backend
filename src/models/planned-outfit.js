import mongoose from 'mongoose';
const plannedOutfitSchema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, dressId: { type: mongoose.Schema.Types.ObjectId, ref: 'Dress', required: true }, date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ } }, { timestamps: true });
plannedOutfitSchema.index({ userId: 1, date: 1 }, { unique: true });
export const PlannedOutfit = mongoose.model('PlannedOutfit', plannedOutfitSchema);
