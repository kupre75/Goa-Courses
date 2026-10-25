import mongoose from "mongoose";

const theaterSchema = new mongoose.Schema({
  theaterId: Number,
  location: {
    address: {
      street1: String,
      city:String,
      state:String,
      zipcode: String
    },
    geo: {
      type: String,
      coordinates: [Number]
    }
  }
});
export const Theater = mongoose.model("theaters", theaterSchema);