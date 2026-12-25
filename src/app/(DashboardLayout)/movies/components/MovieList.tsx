'use client';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import {Movie, useDeleteMoviesMutation} from "@/lib/features/movies/movieApiSlice";
import {Button} from "@mui/material";
import ConfirmDialog from "@/app/(DashboardLayout)/components/shared/ConfirmDialog";
import MovieDlg from "@/app/(DashboardLayout)/movies/components/MovieDlg";
import * as React from "react";
import useDialog from "@/app/(DashboardLayout)/components/hooks/useDialog";
import {useRef} from "react";
import {underline} from "next/dist/lib/picocolors";
import {useRouter} from "next/navigation";

const movies:Movie[] = [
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

    },
    {
        "_id": "6a4e1dbec27dcdbb9cd47b9a",
        "title": "Inception",
        "director": {
            "name": "Christopher Nolan",
            "phoneNo": "099912",
            "_id": "6a4e1dbec27dcdbb9cd47b9b"
        },
        "year": 2020,
        "genre": [
            "Adventure",
            "Mystery"
        ],

    },
    {
        "_id": "6a4e1df7c27dcdbb9cd47b9c",
        "title": "The Odyssey",
        "director": {
            "name": "Christopher Nolan",
            "phoneNo": "099912",
            "_id": "6a4e1df7c27dcdbb9cd47b9d"
        },
        "year": 2018,
        "genre": [
            "Adventure",
            "Mystery"
        ],

    },
    {
        "_id": "6a52162a10fde41e0be79612",
        "title": "The Terminator 1",
        "director": {
            "name": "Christopher Nolan",
            "phoneNo": "099912",
            "_id": "6a52162a10fde41e0be79613"
        },
        "year": 2018,
        "genre": [
            "Adventure",
            "Action"
        ],

    },
    {
        "_id": "6a52163a10fde41e0be79614",
        "title": "The Terminator 2",
        "director": {
            "name": "Christopher Nolan",
            "phoneNo": "099912",
            "_id": "6a52163a10fde41e0be79615"
        },
        "year": 2019,
        "genre": [
            "Adventure",
            "Action"
        ],

    }
]

interface MovieListProps {
    movies:Movie[];
}

export default function MovieList({movies}: MovieListProps) {
    const router = useRouter();
    const {open, setOpen, handleClose} = useDialog();   // for movieList
    const [deleteMovie, deleteMovieResult] = useDeleteMoviesMutation();

    const movieToDeleteRef = useRef<Movie|undefined>(undefined);
    const movieToEditeRef = useRef<Movie|undefined>(undefined);

    const onDeleteConfirm = () => {
        console.log("Delete Confirm ", movieToDeleteRef.current);
        deleteMovie(movieToDeleteRef.current as Movie)
        .then(() => {
            handleClose();
        })
    }
    const handleShowDeleteDlg = (movie: Movie) => {
        movieToDeleteRef.current = movie;
        setOpen(true);
    }

    const { open:movieDlgOpen,     // for movieDlg
        setOpen: movieDlgSetOpen,
        handleClose:movieDlgHandleClose} = useDialog();

    const handleShowMovieDlg = () => {
        movieDlgSetOpen(true);
    }

    const newMovieHandler = () => {
        movieToEditeRef.current = undefined;
        movieDlgSetOpen(true);
    }

    const editHandler = (movie: Movie) => {
        console.log("Movie to Edit ", movie);
        movieToEditeRef.current = movie;
        movieDlgSetOpen(true);
    }

    const detailHandler = (movie: Movie) => {
        console.log("Movie Detail ", movie);
        router.push(`/movies/${movie._id}`);
    }

    return (
        <div>
            <MovieDlg open={movieDlgOpen} handleClose={movieDlgHandleClose} movieToEdit={movieToEditeRef.current}/>
            <Button variant="contained" type="button" onClick={newMovieHandler} sx={{ mb: 2 }}>New Movie</Button>

            <ConfirmDialog title={"Delete Movie"}
                           content ={"Are you sure Delete this Movie?"}
                           open={open}
                            onConfirm={onDeleteConfirm}
                           handleClose={handleClose} />

            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell component="th">Title</TableCell>
                            <TableCell align="right" component="th" sx={{fontWeight: "bold"}}>Director</TableCell>
                            <TableCell align="right" component="th" sx={{fontWeight: "bold"}}>Year</TableCell>
                            <TableCell align="right" component="th" sx={{fontWeight: "bold"}}>Genre</TableCell>
                            <TableCell align="right" component="th" sx={{fontWeight: "bold"}}>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {movies.map((movie) => (
                            <TableRow
                                key={movie._id}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {movie.title}
                                </TableCell>
                                <TableCell align="right">{movie.director.name}</TableCell>
                                <TableCell align="right">{movie.year}</TableCell>
                                <TableCell align="right">{movie.genre.toString()}</TableCell>
                                <TableCell align="right">
                                    <Button variant="contained" type="button" onClick={() => editHandler(movie)}>Edit</Button>
                                    &nbsp;
                                    <Button variant="contained" type="button" onClick={() => handleShowDeleteDlg(movie)}>Delete</Button>
                                    &nbsp;
                                    <Button variant="contained" type="button" onClick={() => detailHandler(movie)}>Details</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>

    );
}