import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = "Royal";
const secret = new TextEncoder().encode(JWT_SECRET);
export async function signToken(payload: any) {
    const token = await new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("1d")
        .sign(secret);
    return token;
}
export async function verifyToken(token: string) {
    try {
        const { payload } = await jwtVerify(token, secret);
        return payload;
    }
    catch (error) {
        return null;
    }
}