import { User } from "../entities/User";
import UserDto from "../interfaces/UserDto";
import LoginDto from "../interfaces/LoginDto";
import { UpdateUserDto } from "../interfaces/UpdateUserDto";
export declare const createUserController: (userData: UserDto) => Promise<{
    user: User;
    token: string;
}>;
export declare const logueoUserController: (userData: LoginDto) => Promise<{
    user: User;
    token: string;
}>;
export declare const profileController: (id: number) => Promise<User>;
export declare const getAllUsersController: () => Promise<User[]>;
export declare const getByUserController: (id: number) => Promise<User | null>;
export declare const updateUserController: (id: number, userData: UpdateUserDto) => Promise<User>;
export declare const userDeleteController: (id: number) => Promise<{
    message: string;
}>;
//# sourceMappingURL=userController.d.ts.map