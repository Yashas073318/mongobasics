import connectDB from "./db.js";

async function main(){
    try{
        const db = await connectDB();
        console.log('connected to db');
        process.exit(0);
    } catch(error){
        console.log('error connecting to db', error);
        process.exit(1);
    }
}

main();