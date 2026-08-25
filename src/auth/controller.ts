import { Request, Response } from "express";
import { createAccessToken } from "./jwt";
import { UserService } from "../user/useCase/user.service";

export class AuthController {
    constructor(private userService: UserService) {}

    register = async (req: Request, res: Response) => {
        const user = await this.userService.createUser(req.body);
        return res.status(201).json({ user, token: createAccessToken(user) });
    };

    login = async (req: Request, res: Response) => {
        const user = await this.userService.login(req.body);
        return res.status(200).json({ user, token: createAccessToken(user) });
    };
}
