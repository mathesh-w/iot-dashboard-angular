import { createAction, props } from "@ngrx/store";
import { Credentials } from "../../services/auth.service";

export const login = createAction(
    '[Auth] Login',
    props<{credentials: Credentials}>()
);

export const loginSuccess = createAction(
    '[Auth] Login Success',
    props<{token?: string, email: string}>()
);

export const loginFailure = createAction(
    '[Auth] Login Failure',
    props<{errors: string}>()
);

export const logout = createAction('[Auth] Logout');