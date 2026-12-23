'use client';
import DashboardCard from "@/app/(DashboardLayout)/components/shared/DashboardCard";
import PageContainer from "@/app/(DashboardLayout)/components/container/PageContainer";
import {useParams} from "next/navigation";
import MovieDetailsUI from "@/app/(DashboardLayout)/movies/components/MovieDetailsUI";
import { Grid } from "@mui/material";
import {Review} from "@/lib/features/reviews/reviewApiSlice";
import {Movie} from "@/lib/features/movies/movieApiSlice";
import ReviewUI from "@/app/(DashboardLayout)/movies/components/ReviewUI";

const movie:Movie =
    {
        "_id": "6a4e01a1c27dcdbb9cd47b94",
        "title": "The Dark Knight",
        "director": {
            "name": "Christopher Nolan",
            "phoneNo": "099912",
            "_id": "6a4e01a2c27dcdbb9cd47b95"
        },
        "year": 2016,
        "genre": [
            "Adventure",
            "Action"
        ],

    };

const reviews:Review[] = [
        {
            "_id": "6a55298fda484112b33a65ac",
            "movie": "6a4e01a1c27dcdbb9cd47b84",
            "rating": 8.9,
            "review": "The best batman movie",
        },
        {
            "_id": "6a5542fc75786b87a170efac",
            "movie": "6a4e1dbec27dcdbb9cd47b9a",
            "rating": 7.8,
            "review": "What a interesting movie",
        },
        {
            "_id": "6a55e3fda341ac64b5238b63",
            "movie": "6a4e1df7c27dcdbb9cd47b9c",
            "rating": 6.5,
            "review": "Original Troy is better",
        },
        {
            "_id": "6a566cf67372fc7cf7560c2f",
            "movie": "6a4e01a1c27dcdbb9cd47b94",
            "rating": 5,
            "review": "Review One",
        },
        ]

export default function MovieDetailPage() {
    const params = useParams(); // client side params requesting

    return(
        <PageContainer title="Movie Page" description="this is Movie page">
            <DashboardCard title="Movie Page">
                <Grid container spacing={2}>
                    <Grid size={6}>
                        <MovieDetailsUI movie={movie}/>
                    </Grid>
                    <Grid size={6}>
                        {reviews.map(review => (
                            <ReviewUI
                                key={review._id}
                                review={review}
                            />
                        ))}
                    </Grid>
                </Grid>
            </DashboardCard>
        </PageContainer>
    );
}