export interface APIResponse<T>{
    code: number,
    data: T,
    message: string
}

export class ResponseClient {
    static create<T> (code: number, message: string, data: T): APIResponse<T>  {
        return {
            code: code,
            message: message,
            data: data
        } as APIResponse<T>;
    }
}