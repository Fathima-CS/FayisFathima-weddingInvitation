import { Component } from '@angular/core';
import { Countdown } from '../countdown/countdown';
import { Hero } from '../hero/hero';
import { Event } from "../event/event";
import { Story } from '../story/story';

@Component({
  selector: 'app-home',
  imports: [Hero, Countdown, Event,Story],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
