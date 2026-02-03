import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  total: Number,
  date: String,
  address: String,
});

export default mongoose.models.Order ||
  mongoose.model("Order", OrderSchema);
