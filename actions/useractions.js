"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDB from "@/db/connectDB.js"
import User from "@/models/User"


export const initiate = async (amount, to_username, paymentform) => {
    await connectDB()

    //fetch the secret of the user who is getting the payment
        let user = await User.findOne({ username: to_username })
        const secret = user.razorpaysecret

    var instance = new Razorpay({ key_id: user.razorpayid, key_secret: secret })
    instance.orders.create({
        amount: 50000,
        currency: "INR",
        receipt: "receipt#1",
        notes: {
            key1: "value3",
            key2: "value2"
        }
    })

    let options = {
        amount: Number.parseInt(amount),
        currency: "INR",
    }

    let x = await instance.orders.create(options)

    //creae a payment object that shows a pending payment in dTABASE
    await Payment.create({
        oid: x.id, amount: amount, to_user: to_username, name: paymentform.name,
        message: paymentform?.message || ""
    })

    return x

}






export const fetchuser = async (username) => {
    await connectDB()

    const u = await User.findOne({ username: username }).lean()
    // check if user exists
    if (!u) {
        return null
    }


    return JSON.parse(JSON.stringify(u))
}





export const fetchpayments = async (username) => {
    await connectDB()
    //find all payments orted by descending order in amounts and flatten object ids
    let p = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(10).lean()
    return JSON.parse(JSON.stringify(p))
    // return payments
}


export const updateProfile = async (data, oldusername) => {
    await connectDB()
    let ndata = Object.fromEntries(data)
    //if the username is being updated, check if the new username is already taken
    if (oldusername !== ndata.username) {
        let u = await User.findOne({ username: ndata.username })

        if (u) {
            return { error: "Username already taken" }
        }
        await User.updateOne({ email: ndata.email }, ndata)
        //now update the username in payments collection as well
        await Payment.updateMany({ to_user: oldusername }, { to_user: ndata.username })
    }
    else{
        await User.updateOne({ email: ndata.email }, ndata)
    }
}