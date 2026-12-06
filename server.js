import "dotenv/config";
import app from "./src/app.js";
import { error } from "node:console";
import connectDB from "./src/common/config/db.js";
const port = process.env.PORT || 5000;

const start = async () => {
    //db connection

    await connectDB

    app.listen(port, () => {
        console.log(`Server is running on port ${port}, ${process.env.NODE_ENV} mode`);
    })
}

start().catch((err) => {
    console.log("failed to start server", err);
    process.exit(1);
});