//We will use Movie Dialog box for New movie entry and editing existing movies

import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import * as React from "react";
import {Box, TextField} from "@mui/material";
import {MovieFormData, MovieSchema} from "@/lib/schema/movieSchema";
import {zodResolver} from "@hookform/resolvers/zod";
import {useFieldArray, useForm} from "react-hook-form";
import {Movie, useSaveMoviesMutation, useUpdateMoviesMutation} from "@/lib/features/movies/movieApiSlice";
import {useEffect} from "react";
import {useUpdateTodosMutation} from "@/lib/todos/todoApiSlice";


interface MovieDlgProps {
    open: boolean,
    handleClose: () => void,
    movieToEdit?: Movie;
}

function MovieFormToMovie(data: MovieFormData):Movie {
    return {
        _id: data._id,
        title: data.title,
        director: data.director,
        year: data.year,
        genre: data.genre.map(g => g.value )
    }
}


export default function MovieDlg({open, handleClose, movieToEdit} : MovieDlgProps) {
    const [saveMovies, saveResult] = useSaveMoviesMutation();
    const [updateMovies, updateMovieResult] = useUpdateMoviesMutation();


    let defaultGenre: Array<{ value: string }> = [];
    if (movieToEdit?.genre) {
        defaultGenre = movieToEdit?.genre.map(gen => ({value: gen}));
    }

    let defaultMovieValue = {
        _id: movieToEdit?._id ?? "",
        title: movieToEdit?.title ?? "",
        year: movieToEdit?.year ?? 0,
        director: {
            _id: movieToEdit?.director?._id ?? "",
            name: movieToEdit?.director?.name ?? ""
        },
        genre: defaultGenre
    }

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: {errors},
    } = useForm<MovieFormData>({
        resolver: zodResolver(MovieSchema),
        mode: "onChange",
        defaultValues: defaultMovieValue
    });

    useEffect(() => {
        console.log('MovieDlg useEffect ', movieToEdit);

        console.log("Default value ", defaultMovieValue);
        reset(defaultMovieValue);
    }, [movieToEdit]);

    const {fields: genreFields, append, remove} = useFieldArray({
        control,
        name: "genre"
    })

    const onSubmit = (data: MovieFormData) => {
            console.log("Movie Data ", data)
            let movie: Movie = MovieFormToMovie(data);

            if (!data._id) {
                console.log('Save Movie');
                delete movie._id;
                delete movie.director._id
                saveMovies(movie).then(() => {
                    handleClose()
                })
            } else {
                console.log('Update Movie');
                updateMovies(movie).then(() => {
                    handleClose()
                })
            }
        }
        ;

        const onError = (errors: any) => console.log('Validation Failed ', errors);
        // console.log("Errors ",errors);

        const addGenreHandler = () => {
            append({
                value: ""
            });
        }

        const handleCancel = () => {
            reset();
            handleClose();
        }

        return (
            <React.Fragment>
                <Dialog open={open} onClose={handleClose} fullWidth={true}>
                    <DialogTitle>Movie Entry</DialogTitle>
                    <DialogContent>

                        <form onSubmit={handleSubmit(onSubmit, onError)}>
                            <Box>
                                <div>
                                    <input
                                        type={"hidden"}
                                        {...register("_id")}
                                    />
                                </div>

                                <div>
                                    <TextField
                                        label="Title"
                                        fullWidth
                                        margin="normal"
                                        {...register("title")}
                                        error={!!errors.title}
                                        helperText={errors.title?.message}
                                    />
                                </div>

                                <div>
                                    <TextField
                                        label="Director"
                                        fullWidth
                                        margin="normal"
                                        {...register("director.name")}
                                        error={!!errors.director?.name}
                                        helperText={errors.director?.name?.message}
                                    />
                                </div>

                                <div>
                                    <TextField
                                        label="Year"
                                        fullWidth
                                        margin="normal"
                                        {...register("year")}
                                        error={!!errors.year}
                                        helperText={errors.year?.message}
                                    />
                                </div>

                                <div>
                                    {
                                        genreFields.map((gf, index) => <Box
                                            key={index}
                                            sx={{display: 'flex', gap: 1, alignItems: 'center'}}>
                                            <TextField
                                                key={index}
                                                label="Genre"
                                                size="medium"
                                                margin="normal"
                                                {...register(`genre.${index}.value`)}
                                                error={!!errors.genre?.[index]?.value}
                                                helperText={errors.genre?.[index]?.value?.message}
                                            />
                                            <Button onClick={() => remove(index)} type={"button"}
                                                    variant={"contained"}
                                                    size="medium"
                                                    color="error"
                                                    sx={{height: '40px'}}>Remove</Button>
                                        </Box>)
                                    }

                                </div>
                                <div>
                                    <Button onClick={addGenreHandler} type={"button"} variant={"contained"}>Add
                                        Genre</Button>
                                </div>

                                <DialogActions>
                                    <Button onClick={handleCancel}>Cancel</Button>
                                    <Button type="submit" variant="contained" color="primary">
                                        Save
                                    </Button>
                                </DialogActions>
                            </Box>
                        </form>
                    </DialogContent>
                </Dialog>
            </React.Fragment>)
    }
