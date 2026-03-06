import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: "",
        loadComponent: () => import("./page/marketing/landing/landing").then(m => m.Landing)
    },
    {
        path: "about-us",
        loadComponent: () => import("./page/marketing/about-us/about-us").then(m => m.AboutUs)
    },
    {
        path: "solutions",
        loadComponent: () => import("./page/marketing/solutions/solutions").then(m => m.Solutions)
    },
    {
        path: "contact",
        loadComponent: () => import("./page/marketing/contact/contact").then(m => m.Contact)
    },
    {
        path: "create-enterprise",
        loadComponent: () => import("./page/enterprise/create-enterprise/create-enterprise").then(m => m.CreateEnterprise)
    }
];
