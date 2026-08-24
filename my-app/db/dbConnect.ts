import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI

let cach = global.mongoose

if(!cach){
    cach = global.mongoose = {conn:null,promise:null}
}

async function dbConnect() {
    if(cach.conn) return cach.conn

    if(!cach.promise){
        cach.promise = mongoose.connect(MONGODB_URI)
    }
    cach.conn = await cach.promise

    return cach.conn
}

export default dbConnect
