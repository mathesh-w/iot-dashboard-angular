import { createReducer, on } from "@ngrx/store";
import * as AuthActions from './auth.actions';

export interface AuthState {
    token: string | null;
    email: string | null;
    loading: boolean;
    error: string | null;
}

export const initialState: AuthState = {
    token: null,
    email: null,
    loading: false,
    error: null
};

export const authReducer = createReducer(
    initialState,
    // login in process
    on(AuthActions.login, state => ({
        ...state,
        loading: true,
        error: null
    })),

    // login success
    on(AuthActions.loginSuccess, (state, {token, email}) => ({
        ...state,
        token: token ??  null,
        email: email,
        loading: false,
        error: null
    })),

    // login error
    on(AuthActions.loginFailure, (state, {errors}) => ({
        ...state,
        loading: false,
        error: errors
    })),

    // logout
     // login success
    on(AuthActions.logout, () => (initialState))
);