import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "./jwt";

declare global {
    namespace Express {
        interface Request {
            user?: { id: number; email: string };
        }
    }
}

export const requireAuth = (req: Request, res: Response, next: NextFunction): void => {
    const authorization = req.headers.authorization;
    const [scheme, token] = authorization?.split(" ") ?? [];

    if (scheme !== "Bearer" || !token) {
        res.status(401).json({ message: "Authorization header must use Bearer token" });
        return;
    }

    try {
        const payload = verifyAccessToken(token);
        req.user = { id: Number(payload.sub), email: payload.email };
        next();
    } catch {
        res.status(401).json({ message: "Invalid or expired token" });
    }
};
