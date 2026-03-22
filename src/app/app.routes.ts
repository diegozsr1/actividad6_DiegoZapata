import { Routes } from '@angular/router';
import { NewUserComponent } from './pages/new-user/new-user.component';
import { HomeComponent } from './pages/home/home.component';
import { UserPageComponent } from './pages/user-page/user-page.component';
import { UpdateUserComponent } from './pages/update-user/update-user.component';

export const routes: Routes = [
    {path: '', pathMatch: 'full', redirectTo: 'home' },
    {path: 'home', component: HomeComponent},
    {path: 'new-user', component: NewUserComponent },
    {path: 'user/:_id', component: UserPageComponent },
    {path: 'update-user/:_id', component: UpdateUserComponent },
    {path: '**', redirectTo: 'home' }
];
