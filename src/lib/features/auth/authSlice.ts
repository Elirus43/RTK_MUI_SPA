import {createAppSlice} from "@/lib/createAppSlice";
import {BASE_API} from "@/util/config";
import {AuthFormData} from "@/lib/schema/authSchema";

export interface AuthState {
    token?: string | null;
}

const initialState: AuthState = {
    token: null,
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
            async (user:AuthFormData, {rejectWithValue}) => {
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
                if(!json?.token)
                {
                    return rejectWithValue(json);
                }
                console.log("API Login ", json)
                return json;
            },
            {
                pending: (state) => {
                    console.log("Pending state ", state)
                },
                fulfilled: (state, action) => {
                    console.log("Successful state ", action)
                    state.token = action.payload?.token;
                },
                rejected: (state, action) => {
                    console.log("Rejected state", action.payload);
                    state.token = null;
                }
            },
        ),
    }),
    selectors: {
        selectAuth: (state) => state.token,
    }
});

export const {login, logout} = authSlice.actions;

export const {selectAuth} = authSlice.selectors;