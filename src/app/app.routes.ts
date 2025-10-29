import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Skills } from './pages/skills/skills';
import { Projects } from './pages/projects/projects';
import { Education } from './pages/education/education';
import { Contact } from './pages/contact/contact';
import { PageNotFound } from './pages/page-not-found/page-not-found';
export const routes: Routes = [
    {path:'',component:Home},
    {path:'about',component:About},
    {path:'skills',component:Skills},
    {path:'projects',component:Projects},
    {path:'education',component:Education},
    {path:'contact',component:Contact},
    {path:'**',component:PageNotFound}
];
