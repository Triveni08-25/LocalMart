
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");

dotenv.config();

const Product = require("./models/Product");

const images = [
    ["Basmati Rice", "Basmati -Rice.jpg"],
    ["Butter Biscuits", "Butter- Biscuits.jpg.jpg"],
    ["Chocolate Wafer", "Chocolate - Wafer.jpg"],
    ["Dark Chocolate", "Dark - chocolate.jpg.jpg"],
    ["Fresh Cauliflower", "Fresh - Cauliflowers.jpg.jpg"],
    ["Fresh Cucumber", "Fresh - Cucumber.jpg.jpg"],
    ["Fresh Onions", "Fresh - Onions.jpg.jpg"],
    ["Fresh Apples", "Fresh -Apples.jpg.jpg"],
    ["Fresh Bananas", "Fresh -Bananas.jpg.jpg"],
    ["Fresh Brinjals", "Fresh -Brinjals.jpg.jpg"],
    ["Fresh Oranges", "Fresh -Oranges.jpg.jpg"],
    ["Fresh Tomatoes", "Fresh -Tomatoes.jpg.jpg"],
    ["Fresh Mangoes", "Fresh- Mangoes.jpg.jpg"],
    ["Fresh Milk", "Fresh- Milk.jpg.jpg"],
    ["Fresh Papaya", "Fresh- Papaya.jpg.jpg"],
    ["Fresh Potatoes", "fresh- potatoes.jpg.jpg"],
    ["Fresh Carrots", "fresh-carrots.jpg.jpg"],
    ["Fresh Grapes", "Fresh-Grapes.jpg.jpg"],
    ["Fresh Spinach", "fresh-spinach.jpg.jpg"],
    ["Instant Noodles", "Instant -Noodles.jpg.jpg"],
    ["Iodized Salt", "Iodzed -Salt.jpg.jpg"],
    ["Milk Chocolate", "Milk -Chocolate.jpg.jpg"],
    ["Mixture Namkeen", "Mixture -Namkeen.jpg.jpg"],
    ["Moong Dal", "Moong- Dal.jpg.jpg"],
    ["Potato Chips", "Potato- chips.jpg.jpg"],
    ["Premium Rice", "premium-rice.jpg.jpg"],
    ["Red Chilli Powder", "Red- Chilli -Powder.jpg.jpg"],
    ["Salted Popcorn", "salted -popcorn.jpg.jpg"],
    ["Sunflower Oil", "SunFlower- Oil.jpg.jpg"],
    ["Tea Powder", "Tea- Powder.jpg.jpg"],
    ["Toor Dal", "Toor -Dal.jpg.jpg"],
    ["Turmeric Powder", "Tumeric- Powder.jpg.jpg"],
    ["Wheat Flour", "wheat- Flour.jpg.jpg"],
    ["White Sugar", "White-Sugar.jpg.jpg"]
];

async function updateImages() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI not found in .env file");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully!");

        const imageFolder = path.join(
            __dirname,
            "../frontend/public/product-images"
        );

        let updated = 0;
        let missingFiles = 0;
        let missingProducts = 0;

        for (const [productName, filename] of images) {
            const fullPath = path.join(imageFolder, filename);

            if (!fs.existsSync(fullPath)) {
                console.log("IMAGE FILE NOT FOUND:", filename);
                missingFiles++;
                continue;
            }

            let product;

            if (productName === "Fresh Brinjals") {
                product = await Product.findOne({
                    name: /brinjal/i
                });
            } else {
                product = await Product.findOne({
                    name: {
                        $regex: "^" +
                            productName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
                            "$",
                        $options: "i"
                    }
                });
            }

            if (!product) {
                console.log("PRODUCT NOT FOUND:", productName);
                missingProducts++;
                continue;
            }

            product.imageUrl =
                "/product-images/" + encodeURIComponent(filename);

            await product.save();

            console.log("IMAGE CONNECTED:", product.name);
            updated++;
        }

        console.log("\n========== IMAGE UPDATE SUMMARY ==========");
        console.log("Images connected:", updated);
        console.log("Missing image files:", missingFiles);
        console.log("Missing products:", missingProducts);
        console.log("All other products have been preserved.");

    } catch (error) {
        console.error("ERROR:", error.message);
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
        }
    }
}

updateImages();
