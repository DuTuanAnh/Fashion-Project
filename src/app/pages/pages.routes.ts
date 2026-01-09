import { Routes } from '@angular/router';
import { Documentation } from './documentation/documentation';
import { Crud } from './crud/crud';
import { Empty } from './empty/empty';
import { categoryRoutes } from './category/category.routes';

const pagesRoutes: Routes = [
    { path: 'documentation', component: Documentation },
    { path: 'crud', component: Crud },
    { path: 'empty', component: Empty },
    {
        path: 'category',
        children: categoryRoutes
    },
    { path: '**', redirectTo: '/notfound' }
] as Routes;

export default pagesRoutes;
