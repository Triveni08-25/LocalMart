
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");
        console.log("Database:", mongoose.connection.name);

        const collections = await mongoose.connection.db
            .listCollections()
            .toArray();

        console.log("Collections found:");

        for (const collection of collections) {
            const count = await mongoose.connection.db
                .collection(collection.name)
                .countDocuments();

            console.log(`${collection.name}: ${count} documents`);
        }

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
