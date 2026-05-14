import exp from 'express';
import { readProduct } from '../controller/ProductController';
//import { readProductById } from '../controller/ProductController';
import { createProduct } from '../controller/ProductController';
//import { deleteProduct } from '../controller/ProductController';
import expressasynchandler from 'express-async-handler';
import expressAsyncHandler from 'express-async-handler';
//create mini express application  

//read all products
export const productApp = exp.Router();// this router method simply creates mini application
productApp.get("/products", expressAsyncHandler(readProduct));

//read product by id
//roductApp.get("/products/:productId", readProductById);

//create product
productApp.post("/product", expressAsyncHandler( createProduct));




