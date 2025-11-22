export type Role = "admin" | "manager" | "cashier";

export interface UserEntity {
    id?: string,
    username: string,
    email: string,
    password: string,
    role: "admin" | "manager" | "cashier";
    isActive: boolean;
    branchId?:string;

}

export interface AuthenticatedUser {
    id: string;
    role: Role;
}