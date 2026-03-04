import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import {JWT_SECRET,JWT_EXPIRES_IN} from "../config/env.js";


export const signUp = async (req, res, next ) => {
    //Implement sign up logic here
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        //logic to create a new user
        const {name, email, password} = req.body;

        //check if a user already exists
        const existingUser = await User .findOne({email});
        if (existingUser) {
            const error = new Error('User already exists');
            error.statusCode = 409;
            throw error;
        }
        //hash password
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);
        const newUser=await user.create([{name, email, password: hashPassword}], {session});
        const token = jwt.sign({userId: newUser[0]._id}, JWT_SECRET,{expiresIn: JWT_EXPIRES_IN});


        await session.commitTransaction();
        session.endSession();
        res.status(201).json({
            success: true,
            message: 'User create  successfully ',
            data:{
                token,
                user: newUser[0],
            }
        });
    }catch (error) {
        await session.startTransaction();
        session.endSession();
        next(error);
    }
}
export const signIn = async (req, res, next ) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        const isPasswordValid= await bcrypt.compare(password,user.password);

        if (!isPasswordValid) {
            const error = new Error('Invalid password');
            error.statusCode = 401;
            throw error;
        }
        const token = jwt.sign({userId:user._id} , JWT_SECRET,{expiresIn: JWT_EXPIRES_IN});
        res.status(200).json({
            success: true,
            message: 'User signed in successfully',
            data:{
                token,
                user,
            }
        });
    }catch (error) {
        next(error);
    }
}

export const signOut = async (req, res, next ) => {}