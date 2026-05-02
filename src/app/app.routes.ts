import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Countdown } from './countdown/countdown';
import { Couple } from './couple/couple';
import { Event } from './event/event';
import { Footer } from './footer/footer';
import { Gallery } from './gallery/gallery';
import { Story } from './story/story';
import { LanguageToggle } from './language-toggle/language-toggle';
import { Hero } from './hero/hero';
import { Pnf } from './pnf/pnf';
export const routes: Routes = [
    {
        path:'',component:Home,
        title:"Home"
    },
    
    {
        path:'hero',component:Hero,
        title:"hero"
    },
    {
        path:'countdown',
        component:Countdown,title:"countdown"
    },
    {
        path:'couple',
        component:Couple,
        title:"couple"
    },
    {
        path:'event',
        component:Event,
        title:"event"
    },
    {
        path:'footer',
        component:Footer,
        title:"footer"
    },
    {
        path:"gallery",
        component:Gallery,
        title:"gallery"
    },
    {
        path:'story',
        component:Story,
        title:"story"
    },
    {
        path:'location',component:Location,
        title:"location"
    },
    {
        path:"language-toggle",
        component:LanguageToggle,title:"toggle"
    },
    {
        path:"**",
        component:Pnf
    },

];
