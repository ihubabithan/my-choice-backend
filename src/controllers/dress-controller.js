import { Dress } from '../models/dress.js';
import { PlannedOutfit } from '../models/planned-outfit.js';
import { deleteImage } from '../services/r2.js';
export async function listDresses(req, res) { res.json(await Dress.find({ userId: req.user.sub }).sort({ createdAt: -1 })); }
export async function createDress(req, res) { const { name, imageUrl } = req.body; if (!name?.trim() || !imageUrl) return res.status(400).json({ message: 'A dress name and uploaded image are required.' }); res.status(201).json(await Dress.create({ userId: req.user.sub, name: name.trim(), imageUrl })); }
export async function updateDress(req, res) { const dress = await Dress.findOneAndUpdate({ _id: req.params.id, userId: req.user.sub }, { name: req.body.name?.trim() }, { new: true, runValidators: true }); if (!dress) return res.status(404).json({ message: 'Dress not found.' }); res.json(dress); }
export async function removeDress(req, res) { const dress = await Dress.findOneAndDelete({ _id: req.params.id, userId: req.user.sub }); if (!dress) return res.status(404).json({ message: 'Dress not found.' }); await PlannedOutfit.deleteMany({ dressId: dress.id, userId: req.user.sub }); await deleteImage(dress.imageUrl); res.status(204).end(); }
