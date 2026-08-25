import "dotenv/config";
import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

export interface AuthTokenPayload extends JwtPayload {
    sub: string;
    email: string;
}

const getJwtSecret = (): string => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is not configured");
    }
    return secret;
};

export const createAccessToken = (user: { id: number; email: string }): string =>
    jwt.sign({ email: user.email, sub: String(user.id) }, getJwtSecret(), {
        expiresIn: (process.env.JWT_EXPIRES_IN || "1d") as SignOptions["expiresIn"],
    });

export const verifyAccessToken = (token: string): AuthTokenPayload => {
    const payload = jwt.verify(token, getJwtSecret());
    if (typeof payload === "string" || !payload.sub || typeof payload.email !== "string") {
        throw new Error("Invalid token payload");
    }
    return payload as AuthTokenPayload;
};
