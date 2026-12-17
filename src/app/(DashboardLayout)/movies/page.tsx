'use client';
import DashboardCard from "@/app/(DashboardLayout)/components/shared/DashboardCard";
import {Typography} from "@mui/material";
import PageContainer from "@/app/(DashboardLayout)/components/container/PageContainer";
import MovieList from "@/app/(DashboardLayout)/movies/components/MovieList";
import Button from "@mui/material/Button";
import * as React from "react";
import ConfirmDialog from "@/app/(DashboardLayout)/components/shared/ConfirmDialog";

export default function RTKQueryPage() {
    return(
        <PageContainer title="Movie Page" description="this is Movie page">
            <DashboardCard title="Movie Page">

                <MovieList />
            </DashboardCard>
        </PageContainer>
    );
}