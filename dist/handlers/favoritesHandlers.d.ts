import { Response, Request } from "express";
export declare const getAllFavorites: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const createFavoriteController: (req: Request, res: Response) => Promise<void>;
export declare const deleteFavoriteHandler: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=favoritesHandlers.d.ts.map