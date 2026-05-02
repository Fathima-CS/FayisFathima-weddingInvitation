import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-countdown',
  imports: [],
  templateUrl: './countdown.html',
  styleUrl: './countdown.css',
})
export class Countdown implements AfterViewInit {
  @ViewChild('card1') card1 !:ElementRef;
  @ViewChild('card2') card2!:ElementRef;
  @ViewChild('card3') card3!:ElementRef
  @ViewChild('card4') card4!:ElementRef
  ngAfterViewInit(): void {
    const observer = new IntersectionObserver((entries)=>
    {
      entries.forEach(entry=>
      {
        if(entry.isIntersecting)
        {
          entry.target.classList.add('show');
        }
        
      }
      )
    })
  observer.observe(this.card1.nativeElement);
  observer.observe(this.card2.nativeElement);
  observer.observe(this.card3.nativeElement)
  observer.observe(this.card4.nativeElement)
  }


  days:number=0
  hours:number=0
  minutes:number=0
  seconds:number=0
  targetDate=new Date('2026-09-05T11:30:00');
  ngOnInit()
  {
     setInterval(() => {
      const now=new Date().getTime();
        const diff=this.targetDate.getTime()-now
      this.days=Math.floor(diff/(1000*60*60*24));
      this.hours=Math.floor(diff/(1000*60*60)%24);
      this.minutes=Math.floor(diff/(1000*60)%60);
      this.seconds=Math.floor(diff/(1000)%60)
     },1000);
  }

  

}
