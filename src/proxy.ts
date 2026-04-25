import { NextRequest, NextResponse } from "next/server";
import {getSessionCookie} from 'better-auth/cookies';

export async function proxy(req:NextRequest){
    const session = await getSessionCookie(req);
    if(!session && req.nextUrl.pathname.startsWith("/dashboard")){
        return NextResponse.redirect(new URL("/api/auth/login",req.url));   
    }
    return NextResponse.next();

}

export const config = {
    matcher: ["/dashboard/:path*"]
}