import dbConnect from "@/db/dbConnect"
import { NextResponse,NextRequest } from "next/server"
import { auth } from "@/auth"
import Property from "@/model/property"
export const POST = async (res:NextRequest)=>{
    try{
        await dbConnect()
        const session = await auth()
        if(!session?.user?.id){
            return NextResponse.json("not autherrizd",{status:500})
        }
        const body = await res.json()

        const propert = await Property.create({...body,owner:session.user.id})
        if(!propert){
            return NextResponse.json("prpertey not saved",{status:500})
        }
        return NextResponse.json(propert,{status:201})

    }catch(err){
        return NextResponse.json(err,{status:500})
    }
}

export const GET = async (req:NextRequest)=>{
    try{
        await dbConnect()
        const session = await auth()
        if(!session?.user?.id){
            return NextResponse.json("not autherrizd",{status:500})
        }
        const {searchParams} = new URL(req.url)
        const listingType = searchParams.get("listingType");
        const propertyType = searchParams.get("propertyType");
       
        const city = searchParams.get("city");
         const filter: Record<string, unknown> = {status: "available",};
         if (listingType) {
    filter.listingType = listingType;
}if (propertyType) {
    filter.propertyType = propertyType;
}if (city) {
    filter["location.city"] = city;
}
        const propert = await Property.find(filter).populate("owner", "name email profilepic") .sort({ createdAt: -1 });
        return NextResponse.json(propert,{status:201})

    }catch(err){
        return NextResponse.json(err,{status:500})
    }
}