import { Routes } from "@angular/router";
import { Login } from "./login/login";
import { Reset } from "./reset/reset";

export const authRoutes: Routes = [
    {path: '', component: Login},
    {path: 'reset', component: Reset},
];