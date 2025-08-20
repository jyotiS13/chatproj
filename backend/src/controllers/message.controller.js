import user from "../models/user.model.js"

import Message from "../models/message.model.js"

import cloudinary from "../lib/cloudinary.js"
import {io,getReciverSocketId} from "../lib/socket.js"
import { updateprofile } from "./auth.controllers.js";

export const getUsersforSidebar = async (req, res) => {
    try {
        const LoggedInUserId = req.user._id;
        const filteredUsers = await User.find({ _id: { $ne: LoggedInUserId } }).select("-password")
        res.status(200).json(filteredUsers)


    } catch (error) {
        console.error("Error in getUsersForSidebar:", error.message);
        res.status(500).json({ error: "Internal Server error" })

    }
}


export const getMessage = async (req, res) => {
    try {
        const { id: userToChatid } = req.params;
        const myId = req.user._id;
        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userTochatId },
                { senderId: userToChatid, receiverId: myId }

            ]
        })
        res.status(200).json(messages)

    } catch (error) {
        console.error("Error in getUsersForSidebar:", error.message);
        res.status(500).json({ error: "Internal Server error" })

    }
}

export const sendMessage = async (req, res) => {
    try {
        const { text, image } = req.body;
        const { id: receiverId } = req.params;

        const senderId = req.user._id;
        let imageUrl;
        if (image) {
            const upLoadResponse = await cloudinary.uploader.upload(image);
            imageUrl = upLoadResponse.secure_url;
        }
        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image: imageUrl
        })
        await newMessage.save()
        const receiverSocketId=getReciverSocketId(receiverId)

        if(receiverSocketId){
            io.to(receiverSocketIdcd).emit("newMessage",newMessage)
        }


        res.status(200).json(newMessage);

    } catch (error) {
        console.error("Error in sendMessage:", error.message);
        res.status(500).json({ error: "Internal Server error" })
    }
}

