import {todoApiSlice} from "@/lib/todos/todoApiSlice";
import {ApiResponse} from "@/util/ApiResponse";
import {Movie} from "@/lib/features/movies/movieApiSlice";

export interface Review {
    _id?: string,
    movie: string,
    rating: number,
    review: string,
}
export const reviewApiSlice  = todoApiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllReviewsByMovieId: build.query <Review[], string>({
            query: (movieId: string) => `/api/reviews/movies/${movieId}`,
            transformResponse: (response: ApiResponse<Review[] >, ) : Array<Review> => response.data,
            providesTags: (result, error, id) => [{ type: "Reviews", id }],
        }),
        saveReviews: build.mutation<ApiResponse<Review>, Review>({
            query: (review:Review) => ({
                url: `/api/reviews`,
                method: "POST",
                body: review,
            }),
        //     // invalidatesTags: ["Todos"]
        //     // Optimistic update
            async onQueryStarted(review, {dispatch, queryFulfilled} ) {
                try {
                    const {data: savedReview} = await queryFulfilled
                    const saveResult = dispatch (
                        reviewApiSlice.util.updateQueryData('getAllReviewsByMovieId', review.movie, (draft) => {
                            draft.push(savedReview.data);
                            return draft
                        }),
                    )
                } catch(e) {
                    console.log("Error ", e);
                }
            },
        }),
        updateReviews: build.mutation<ApiResponse<Review>, Review>({
            query: (review:Review) => ({
                url: `/api/reviews/${review._id}`,
                method: "PUT",
                body: review,
            }),
            // invalidatesTags: ["Todos"]

            // Optimistic update
            async onQueryStarted(review, {dispatch, queryFulfilled} ) {
                const updateResult = dispatch (
                    reviewApiSlice.util.updateQueryData('getAllReviewsByMovieId', review.movie, (draft) => {
                        draft = draft.map(re => re._id == review._id ? review : re);
                        return draft;
                    })
                )
                try {
                    await queryFulfilled
                } catch {
                    updateResult.undo()
                }
            },
        }),
        // deleteMovies: build.mutation<ApiResponse<Movie>, Movie>({
        //     query: (movie:Movie) => ({
        //         url: `/api/movies/${movie._id}`,
        //         method: "DELETE"
        //     }),
        //     // invalidatesTags: ["Todos"]
        //
        //     // Optimistic update
        //     async onQueryStarted(movie, {dispatch, queryFulfilled} ) {
        //         const deleteResult = dispatch (
        //             movieApiSlice.util.updateQueryData('getAllMovies', undefined, (draft) => {
        //                 return draft.filter(mv => mv._id !== movie._id);
        //             })
        //         )
        //         try {
        //             await queryFulfilled
        //         } catch {
        //             deleteResult.undo()
        //         }
        //     },
        // })
    }),
    overrideExisting: true,
});
export const {
    useGetAllReviewsByMovieIdQuery,
    useSaveReviewsMutation,
    useUpdateReviewsMutation,
    // useDeleteMoviesMutation,
} = reviewApiSlice;