import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env'});

const uri = process.env.MONGODB_URI;
let isConnected = false;


const connectDB = async () => {
    if(isConnected){
    console.log('Already connected to db');
    return;
    }

    try{
        if(!uri){
            throw new Error('Connection string uri not defined');
        }
        const connection = await mongoose.connect(uri);
        isConnected = true;
        console.log('connected to db', connection.connection.host);
        return connection;
    } catch(error){
        console.log('Error connecting to db', error);
        throw error;
    }
}

export default connectDB
