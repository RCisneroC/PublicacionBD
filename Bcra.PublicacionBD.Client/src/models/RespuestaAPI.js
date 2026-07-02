
export interface RespuestaAPI<T> {
    statusCode: number;
    isSuccess: boolean;
    errorMessages: string[];
    result?: T;
}
