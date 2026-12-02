const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/WanderLust"; // Added port 27017 for safety

async function main() {
  await mongoose.connect(MONGO_URL);
}

main()
  .then(async () => {
    console.log("Database is connected");
    await initDB(); // <-- Called here so it waits for the connection
  })
  .catch((err) => {
    console.log(err);
  });

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({...obj, owner : "6b0d63ba34d1d12660247ede"}));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};