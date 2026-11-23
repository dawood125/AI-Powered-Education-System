import { UserRole } from "../modules/users/user.model";
import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwtUtils";




export const authenticateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
        if (!token) {
            return res.status(401).json({
                message: "No token provided"
            });
        }

        const decodedToken = verifyToken(token) as {
            userId: string;
            role: UserRole;
            tenantId?: string | null;
        };
        if (req.tenant) {
            if (decodedToken.tenantId && decodedToken.tenantId !== req.tenant?._id.toString()) {
                return res.status(403).json({
                    message: "Forbidden Tenant"
                })
            }
        }
        req.user = decodedToken;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Failed to authenticate token"
        });
    }
}

export const requireRole = (...allowedRoles: UserRole[]) => (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
        return res.status(401).json({
            message: "Unauthorized"
        })
    }
    if (!allowedRoles.includes(user.role)) {
        return res.status(403).json({
            message: "Forbidden"
        })
    }
    next();
}