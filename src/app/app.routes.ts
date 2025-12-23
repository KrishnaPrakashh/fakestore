import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { Product } from './Pages/product/product';
import { Contact } from './Pages/contact/contact';
import { Singleview } from './Pages/singleview/singleview';






export const routes: Routes = [
   
    {path:'',component:Home},
    {path:'product',component:Product},
    {path:'contact',component:Contact},
    {path:'singleview/:titleid',component:Singleview}
   
];
