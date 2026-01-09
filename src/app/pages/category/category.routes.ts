import { Routes } from '@angular/router';
import { CategoryListComponent } from './list/category-list.component';
import { CategoryFormComponent } from './form/category-form.component';
import { CategoryDetailComponent } from './detail/category-detail.component';


export const categoryRoutes: Routes = [
  { path: '', component: CategoryListComponent },
  { path: 'new', component: CategoryFormComponent },
  { path: 'edit/:id', component: CategoryFormComponent },
  { path: 'detail/:id', component: CategoryDetailComponent }
];
