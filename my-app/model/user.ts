import bcrypt from "bcryptjs";
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:false},
    profilepic:{type:String},
    role:{type:String,enum:["user","admin"]}
})

UserSchema.pre("save",async function(){
    if(!this.isModified("password")) return

    this.password = await bcrypt.hash(this.password,10)
    


    
})

const User = mongoose.models.User || mongoose.model("User",UserSchema)

export default User