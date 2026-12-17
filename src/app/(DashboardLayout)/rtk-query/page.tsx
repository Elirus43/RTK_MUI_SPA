'use client';
import DashboardCard from "@/app/(DashboardLayout)/components/shared/DashboardCard";
import {Typography} from "@mui/material";
import PageContainer from "@/app/(DashboardLayout)/components/container/PageContainer";
import TodoRtkQuery from "@/app/(DashboardLayout)/rtk-query/component/TodoRtkQuery";

export default function RTKQueryPage() {
    return(
        <PageContainer title="Sample Page" description="this is Sample page">
        <DashboardCard title="RTK Query Page">
            <TodoRtkQuery />
        </DashboardCard>
    </PageContainer>
    );
}