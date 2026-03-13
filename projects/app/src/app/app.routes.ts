import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: "",
        loadComponent: () => import("../app/page/app/main/main").then(m => m.Main)
    }
];
