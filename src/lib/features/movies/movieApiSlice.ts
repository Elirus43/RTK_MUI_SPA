import {Todo, todoApiSlice} from "@/lib/todos/todoApiSlice";
import {ApiResponse} from "@/util/ApiResponse";

export interface Director
{
    _id?: string,
    name: string,
    phoneNo?: string,
}
export interface Movie
{
    _id?: string,
    title:string,
    director:Director,
    year:number,
    genre:string[],
}
const movieApiSlice  = todoApiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllMovies: build.query <Movie[], undefined>({      // Query has given generics including two para (ApiResponse, Input)
            query: () => `/api/movies `,
            transformResponse: (response: ApiResponse<Movie[] >, ) : Array<Movie> => response.data,
            providesTags: (result, error, id) => [{ type: "Movies", id }],
        }),
        saveMovies: build.mutation<ApiResponse<Movie>, Movie>({
            query: (movie:Movie) => ({
                url: `/api/movies`,
                method: "POST",
                body: movie,
            }),
            // invalidatesTags: ["Todos"]
            // Optimistic update
            async onQueryStarted(movie, {dispatch, queryFulfilled} ) {
                try {
                    const {data: savedMovie} = await queryFulfilled
                    const saveResult = dispatch (
                        movieApiSlice.util.updateQueryData('getAllMovies', undefined, (draft) => {
                            draft.push(savedMovie.data);
                            return draft
                        }),
                    )
                } catch {

                }
            },
        }),
    }),
    overrideExisting: false,
})
export const {
    useGetAllMoviesQuery,
    useSaveMoviesMutation,
    useDeleteTodosMutation,
    useUpdateTodosMutation } = movieApiSlice;
