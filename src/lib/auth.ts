import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import clientPromise from './mongodb';
import { nextCookies } from 'better-auth/next-js';


const client = await clientPromise;
const dbName = process.env.MONGODB_URL?.split("/").pop() || "authentication";
const db = client.db(dbName);

export const auth = betterAuth({
    
    database: mongodbAdapter(db), 
    emailAndPassword: {
        enabled: true
    },
    socialProviders :{
        google : {
            clientId : process.env.GOOGLE_CLIENT_ID as string || "",
            clientSecret : process.env.GOOGLE_CLIENT_SECRET as string || "",
        }
    },
    user: {
        modelName: "users",
    },
    session: {
        modelName: "sessions",
        expiresIn: 60 * 60 * 24 * 7,      // 7 days
        updateAge: 60 * 60 * 24,         // 1 day
        disableSessionRefresh:true,
        
    },
     plugins: [nextCookies()] 
});