import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/db/dbConnect";
import Property from "@/model/property";
import { auth } from "@/auth";
import mongoose from "mongoose";

type Params = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(
    _req: NextRequest,
    { params }: Params
) {
    try {
        await dbConnect();

        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { message: "Invalid property ID" },
                { status: 400 }
            );
        }

        const property = await Property.findById(id)
            .populate("owner", "name email profilepic");

        if (!property) {
            return NextResponse.json(
                { message: "Property not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(property, { status: 200 });
    } catch (error) {
        console.error("GET PROPERTY ERROR:", error);

        return NextResponse.json(
            { message: "Failed to get property" },
            { status: 500 }
        );
    }
}

export async function PATCH(
    req: NextRequest,
    { params }: Params
) {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        await dbConnect();

        const { id } = await params;

        const property = await Property.findById(id);

        if (!property) {
            return NextResponse.json(
                { message: "Property not found" },
                { status: 404 }
            );
        }

        if (property.owner.toString() !== session.user.id) {
            return NextResponse.json(
                { message: "You can only edit your own properties" },
                { status: 403 }
            );
        }

        const body = await req.json();

        const updatedProperty = await Property.findByIdAndUpdate(
            id,
            body,
            {
                new: true,
                runValidators: true,
            }
        );

        return NextResponse.json(updatedProperty, {
            status: 200,
        });
    } catch (error) {
        console.error("UPDATE PROPERTY ERROR:", error);

        return NextResponse.json(
            { message: "Failed to update property" },
            { status: 500 }
        );
    }
}

export async function DELETE(
    _req: NextRequest,
    { params }: Params
) {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        await dbConnect();

        const { id } = await params;

        const property = await Property.findById(id);

        if (!property) {
            return NextResponse.json(
                { message: "Property not found" },
                { status: 404 }
            );
        }

        if (property.owner.toString() !== session.user.id) {
            return NextResponse.json(
                { message: "You can only delete your own properties" },
                { status: 403 }
            );
        }

        await Property.findByIdAndDelete(id);

        return NextResponse.json(
            { message: "Property deleted successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("DELETE PROPERTY ERROR:", error);

        return NextResponse.json(
            { message: "Failed to delete property" },
            { status: 500 }
        );
    }
}
