import { readUser } from '../controller/UserController';
import { readUserByName } from '../controller/UserController';
import { createUser } from '../controller/UserController';
import { updateUserByName } from '../controller/UserController';
import { deleteUserByName } from '../controller/UserController';
import { readUserById } from '../controller/UserController';
import exp from 'express';
import expressAsyncHandler = require('express-async-handler');
//create mini express application

//read user
export const userApp = exp.Router();// this router method simply creates mini application
userApp.get('/user', expressAsyncHandler(readUser));

//read userByName
userApp.get('/users', expressAsyncHandler(readUserByName));

//read userBy_id(objectId)
userApp.get('/users/:id', expressAsyncHandler(readUserById));

//create user
userApp.post('/users', expressAsyncHandler(createUser));

//update UserByname
userApp.put('/u-user', expressAsyncHandler(updateUserByName));

//delete userByName
userApp.delete('/user', expressAsyncHandler(deleteUserByName));




