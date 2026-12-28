'use client';

import {Movie} from "@/lib/features/movies/movieApiSlice";
import { Card, CardContent, CardMedia, Grid, Typography} from "@mui/material";

interface MovieDetailsUIProps {
    movie: Movie;
}
export default function MovieDetailsUI({
    movie
                                       } : MovieDetailsUIProps)
{
    return(<div>

                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 370 }}
                        image="/images/dark_knight.jpg"
                        title="batman dark knight"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {movie.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Director: {movie.director?.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Year:  {movie.year}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Genre:  {movie.genre?.toString()}
                        </Typography>
                    </CardContent>
                </Card>

    </div>)
}