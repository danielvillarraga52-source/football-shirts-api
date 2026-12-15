import { NextFunction, Request, Response } from "express";
declare const verifyToken: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const verifyRole: (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
export default verifyToken;
//# sourceMappingURL=auth.d.ts.map