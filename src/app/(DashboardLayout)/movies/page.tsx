'use client';
import DashboardCard from "@/app/(DashboardLayout)/components/shared/DashboardCard";
import PageContainer from "@/app/(DashboardLayout)/components/container/PageContainer";
import MovieList from "@/app/(DashboardLayout)/movies/components/MovieList";
import * as React from "react";

export default function RTKQueryPage() {
    return(
        <PageContainer title="Movie Page" description="this is Movie page">
            <DashboardCard title="Movie Page">

                <MovieList />
            </DashboardCard>
        </PageContainer>
    );
}