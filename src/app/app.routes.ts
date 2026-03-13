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
        path: "pricing",
        loadComponent: () => import("./page/marketing/pricing/pricing").then(m => m.Pricing)
    },
    {
        path: "create-enterprise",
            loadComponent: () => import("./page/create-enterprise/create-enterprise").then(m => m.CreateEnterprise)
        }
];
