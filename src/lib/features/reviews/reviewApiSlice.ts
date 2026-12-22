import {Movie} from "@/lib/features/movies/movieApiSlice";

export interface Review {
    _id?: string,
    movie: Movie,
    rating: number,
    review: string,
}