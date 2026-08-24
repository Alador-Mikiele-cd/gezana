import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        listingType: {
            type: String,
            enum: ["sale", "rent"],
            required: true,
        },

        propertyType: {
            type: String,
            enum: [
                "house",
                "apartment",
                "condo",
                "land",
                "commercial",
            ],
            required: true,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        location: {
            city: {
                type: String,
                required: true,
            },

            area: {
                type: String,
                required: true,
            },

            address: {
                type: String,
            },
        },

        bedrooms: {
            type: Number,
            default: 0,
        },

        bathrooms: {
            type: Number,
            default: 0,
        },

        area: {
            type: Number,
        },

        images: {
            type: [String],
            default: [],
        },

        amenities: {
            type: [String],
            default: [],
        },

        status: {
            type: String,
            enum: ["available", "sold", "rented"],
            default: "available",
        },
    },
    {
        timestamps: true,
    }
);

const Property =
    mongoose.models.Property ||
    mongoose.model("Property", propertySchema);

export default Property;
