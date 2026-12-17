export interface ApiResponse<T>     // <T> generics why generics?
{
    message: string;
    data: T;
}