import { Request, Response } from "express";
export declare const getAllUsers: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const createUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const logueo: (req: Request, res: Response) => Promise<void>;
export declare const profileHandler: (req: Request, res: Response) => Promise<void>;
export declare const getByUser: (req: Request, res: Response) => Promise<void>;
export declare const updateUserHandler: (req: Request, res: Response) => Promise<void>;
export declare const deleteUser: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=userHandler.d.ts.map