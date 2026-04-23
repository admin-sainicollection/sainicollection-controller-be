import mongoose, { Schema } from "mongoose";

const messageSchema = new Schema({
    fullName: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        trim: true
    },
    phoneNo: {
        type: Number,
        trim:true
    },
    service: {
        type: String,
        trim: true
    },
    message: {
        type: String,
        trim: true
    }
})

export default mongoose.model("Message", messageSchema);