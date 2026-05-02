import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-event',
  imports: [],
  templateUrl: './event.html',
  styleUrl: './event.css',
})
export class Event implements AfterViewInit{
  @ViewChild('card1') card1 !:ElementRef;
  @ViewChild('card2') card2 !:ElementRef;
  @ViewChild('card3') card3!:ElementRef
  ngAfterViewInit(): void {
    const observer =new IntersectionObserver((entries)=>
    {
     entries.forEach(entry=>
     {
      if(entry.isIntersecting)
      {
        entry.target.classList.add('show')
      }
     }
     )
    }
    )
    observer.observe(this.card1.nativeElement);
    observer.observe(this.card2.nativeElement);
    observer.observe(this.card3.nativeElement)
  }

}
