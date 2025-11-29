export type  AxiosError = {
    response?: {
        status: number;
    };
    message: string;
}