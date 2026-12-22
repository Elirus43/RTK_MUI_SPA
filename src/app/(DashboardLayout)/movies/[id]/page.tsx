'use client';
import DashboardCard from "@/app/(DashboardLayout)/components/shared/DashboardCard";
import PageContainer from "@/app/(DashboardLayout)/components/container/PageContainer";
import {useParams} from "next/navigation";
import {Movie} from "@/lib/features/movies/movieApiSlice";
import MovieDetailsUI from "@/app/(DashboardLayout)/movies/components/MovieDetailsUI";
import { Grid } from "@mui/material";

const movie: Movie = {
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
                        Right
                    </Grid>
                </Grid>
            </DashboardCard>
        </PageContainer>
    );
}