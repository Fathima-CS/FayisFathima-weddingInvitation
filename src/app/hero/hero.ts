import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {

  isplaying=false
  audioSrc:string='app/assets/music/wedding.mp3'
  playmusic(bgMusic:HTMLAudioElement)
  {
    
    if(this.isplaying)
    {
      bgMusic.pause();
    }
    else{
      bgMusic.play()
    }
    this.isplaying =!this.isplaying
  }
  
 title:string="We are getting married"
}
