import exp from "express";
import { userApp } from "./routes/UserRoutes";
import { productApp } from "./routes/ProductRoute";
import { Request, Response } from "express";
import { NextFunction } from "express";
import { Errback } from "express-serve-static-core";
import { MongoClient } from "mongodb";

const app = exp();
//assign port number
const port = 3000;
app.use(exp.json());

//DB CONNECTION 
const dbUrl = "mongodb://localhost:27017";
const client = new MongoClient(dbUrl);
async function ConnectDB() {
    try {
         await client.connect();
        //create user collection, productCollection object
        const db = client.db("demoDB")
        const userCollectionObj = db.collection("users");
        const productCollectionObj = db.collection("products");

        //share userCollectionObj,productCollectionObj to controllers
        app.set("userCollectionObj", userCollectionObj);
        app.set("productCollectionObj", productCollectionObj);
        console.log("DB connection successful");
         app.listen(port, () => console.log(`Server is listening at port  ${port}`));
 
    } catch (error) {
        console.error("MongoDB connection error:", error);
    }
}
ConnectDB();

app.use("/user-api", userApp);
app.use("/product-api", productApp);

//redirect userApp when path starts with /user-api

//handle invalid path
app.use((req: Request, res: Response, next: NextFunction) => {
    res.status(404).json({ message: "path not found" });
});

//error handling middleware
app.use((err:Errback,req:Request,res:Response,next:NextFunction)=>{
    res.status(500).json({message:"error occured", error: err});
})