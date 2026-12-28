import {createAppSlice} from "@/lib/createAppSlice";
import {BASE_API} from "@/util/config";
import {AuthFormData} from "@/lib/schema/authSchema";

export interface AuthState {
    token?: string
}

const initialState: AuthState = {
    token: '',
}

export const authSlice = createAppSlice({
    name: "auth",
    initialState,
    reducers: (create) => ({
        logout: create.reducer(
            (state) => {
                state.token = undefined;
            },
        ),
        login: create.asyncThunk(
            async (user:AuthFormData) => {
                console.log("API login")
                const response = await fetch(BASE_API + `/api/users/login`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        // 'Authorization': 'Bearer YOUR_TOKEN', // Include if auth is required
                    },
                    body: JSON.stringify(user),
                });
                const json = await response.json();
                console.log("API Login ", json)
                return json;
            },
            {
                pending: (state) => {
                    console.log("Pending state ", state)
                },
                fulfilled: (state, action) => {
                    console.log("Successful state ", action)
                    state.token = action.payload.token;
                },
                rejected: (state) => {
                    console.log("Rejected state")
                    state.token = undefined;
                },
            },
        ),
    }),
    selectors: {
        selectAuth: (state) => state.token,
    }
});

export const {login, logout} = authSlice.actions;

export const {selectAuth} = authSlice.selectors;