import { ProductI } from "../types/ProductI";
import { Request, Response } from "express";

//mock product data

// let products: ProductI[] = [
//     {id: 1, name: 'laptop', price: 45000},
// {id: 2, name: 'mobile', price: 25000},
// {id: 3, name: 'tablet', price: 15000}];


// //read all products
// export const readProduct = (req: Request, res: Response) => {
//     res.status(200).json({message: "all products", payload: products});
// };

//read all products
export const readProduct = async (req:Request, res:Response) => {
   const productCollectionObj = req.app.get("productCollectionObj");
   console.log("PC",productCollectionObj)
   let products = await productCollectionObj.find().toArray();
   console.log(products)
   res.status(200).json({message:"products data", payload:products});

};

//create product
export const createProduct = async (req:Request, res:Response)=>{
const productCollectionObj = req.app.get("productCollectionObj");
 let newProduct:ProductI = req.body;
 console.log("NewProduct",newProduct);

 let dbRes = await productCollectionObj.insertOne(newProduct);
 console.log("response",dbRes);
 if(dbRes.acknowledged==true){
    res.status(201).json({message:"product created", payLoad:dbRes});

 } else {
    res.status(500).json({message:"product not created"});
 }
};



// //read product by id
// export const readProductById = (req: Request, res: Response) => {
//     const productId = Number(req.params['productId']);
//     const productData = products.find(productObj => productObj.id === productId);
//     if (productData) {
//         res.status(200).json({message: "product found", payload: productData});
//     } else {
//         res.status(404).json({message: "product not found"});
//     }
// };  

// //create product
// export const createProduct = (req: Request, res: Response) => {
//     const productName= req.body["name"];
//     let verifiedProduct = products.find((pObj) => pObj.name === productName);
//     if (verifiedProduct === undefined  ) {
//         const newProduct: ProductI = {
//             id:req.body["id"],
//             name: req.body["name"],
//             price: req.body["price"]
//         };
//         products.push(newProduct);
//         console.log(newProduct);
//         res.status(201).json({message: "product created", payload: newProduct});
//     } else {
//         res.status(400).json({message: "product already exists"});
//     }   

// };

// //delete product by id
// export  const deleteProduct = (req: Request, res: Response) => {
//     const productId = Number(req.params['productId']);
//     products = products.filter(productObj => productObj.id !== productId);
//     res.status(200).json({message: "product deleted"});
// };
