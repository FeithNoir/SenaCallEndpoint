import { User } from "./user.interface";

export interface ApiResponse {
    count: number;
    data: User[];
    ok: boolean;
}