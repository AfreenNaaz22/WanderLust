const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        url: String,
        filename: String,
        // type: String,
        // default: "https://wanderworthy.com/wp-content/uploads/2022/11/Maldives-1024x512.jpg",
        // set: (v) => {
        //     // If v is an object (from data.js), extract the url property
        //     if (typeof v === "object" && v !== null && v.url) {
        //         return v.url;
        //     }
        //     // Otherwise, handle empty strings or normal string URLs
        //     return v === "" ? "https://wanderworthy.com/wp-content/uploads/2022/11/Maldives-1024x512.jpg" : v;
        // },

    },
    price: Number,
    location: String,
    country: String,
    reviews:[
        {
            type: Schema.Types.ObjectId,
            ref:"Review"
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
});

listingSchema.post("findOneAndDelete", async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.reviews}});
    }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;