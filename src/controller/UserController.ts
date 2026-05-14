import {UserI} from '../types/UserI';
import {Request, Response} from 'express';

import expressAsyncHandler = require('express-async-handler');




//read all users
export const readUser= async (req:Request, res:Response) => {
   //get userCollectionObj from app
   const userCollectionObj = req.app.get("userCollectionObj");

       let users = await userCollectionObj.find().toArray();
       res.status(200).json({ message: "users data", payload: users });
}

//read user by name
export const readUserByName=async (req:Request, res:Response) => {
    //get userCollectionObj from app
    const userCollectionObj = req.app.get("userCollectionObj");
    //get name from url query
    let nameOfUser = req.query["name"];
    //find a user by name 
    let user = await userCollectionObj.findOne({name: nameOfUser});
    if(user==null){
        res.status(404).json({message:"user not found"});
    }
    else{
        res.status(200).json({ message: "user data", payload: user });
    }   
    
}

//create user By _id(objectId)
export const readUserById= async (req:Request, res:Response) => {
    const userCollectionObj = req.app.get("userCollectionObj");
    let newUser:UserI = req.body;
    
}


//create user
export const createUser= async (req:Request, res:Response) => {
    //get userCollectionObj from app
    const userCollectionObj = req.app.get("userCollectionObj");
    //get user obj from req body
    let newUser: UserI = req.body;
    //insert new user
    let dbRes = await userCollectionObj.insertOne(newUser);

    if(dbRes.acknowledged==true){
    res.status(201).json({ message: "user created", payload: dbRes });
}   else{
    res.status(500).json({ message: "user not created" });
}
};

//update user by userName

export const updateUserByName= async (req:Request, res:Response) => {
    const userCollectionObj = req.app.get("userCollectionObj");
    console.log(userCollectionObj);
    //get collection obj from app
    let user = req.query["name"];
    console.log("Name of user",user)
    //get modified user 
    //update
    let dbRes = await userCollectionObj.updateOne({name: user}, {$set: {...req.body}});
    // console.log("db user")
    console.log(dbRes);
    if(dbRes.modifiedCount===1){
        res.status(200).json({ message: "user updated" });
    }   else{
        res.status(500).json({ message: "error in updating user" });
    }
}
 
//DELETE user by name
export const deleteUserByName= async (req:Request, res:Response) => {
    const userCollectionObj = req.app.get("userCollectionObj");
    //get name from url query
    let nameOfUser = req.query["name"];
    //delete user by name
    let dbRes = await userCollectionObj.deleteOne({name: nameOfUser});
    if(dbRes.deletedCount==1){
        res.status(200).json({ message: "user deleted" });
    }
    else{
        res.status(404).json({ message: "user not found" });
    }
}


