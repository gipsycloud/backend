import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { Prisma, PrismaClient } from "../../generated/prisma/client";
import { CreateUserDto, UpdateUserDto, User } from "../../types/user";
import { IUserRepository } from "./user.IRepository";

const publicUser = { id: true, name: true, email: true, phone: true } as const;

const hashPassword = (password: string) => {
    const salt = randomBytes(16).toString("hex");
    const hash = scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${hash}`;
};

const verifyPassword = (password: string, storedPassword: string): boolean => {
    const [salt, storedHash] = storedPassword.split(":");
    if (!salt || !storedHash) return false;
    const hash = scryptSync(password, salt, 64);
    const expected = Buffer.from(storedHash, "hex");
    return hash.length === expected.length && timingSafeEqual(hash, expected);
};

export class UserRepository implements IUserRepository {
    constructor(private prisma: PrismaClient) {}

    async createUser(dto: CreateUserDto): Promise<User> {
        try {
            return await this.prisma.user.create({
                data: { ...dto, password: hashPassword(dto.password) },
                select: publicUser,
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
                throw new Error("Email already exists");
            }
            // const prismaError = error as {
            //     code?: unknown;
            //     meta?: { target?: unknown };
            //     message?: unknown;
            // };
            // const target = prismaError.meta?.target;
            // const isEmailConflict =
            //     Array.isArray(target) && target.includes("email");
            // const message = typeof prismaError.message === "string"
            //     ? prismaError.message
            //     : "";

            // if (
            //     (prismaError.code === "P2002" ||
            //         message.includes("Unique constraint failed")) &&
            //     (isEmailConflict || message.includes("email"))
            // ) {
            //     throw new Error("Email already exists");
            // }

            throw error;
        }
    }

    getAllUsers(): Promise<User[]> {
        return this.prisma.user.findMany({ select: publicUser });
    }

    getUserById(id: number): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { id }, select: publicUser });
    }

    updateUser(id: number, dto: UpdateUserDto): Promise<User> {
        const { password, ...fields } = dto;
        return this.prisma.user.update({
            where: { id },
            data: { ...fields, ...(password ? { password: hashPassword(password) } : {}) },
            select: publicUser,
        });
    }

    deleteUser(id: number): Promise<User> {
        return this.prisma.user.delete({ where: { id }, select: publicUser });
    }

    async authenticate(email: string, password: string): Promise<User | null> {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user || !verifyPassword(password, user.password)) return null;
        return this.prisma.user.findUnique({ where: { id: user.id }, select: publicUser });
    }
}
