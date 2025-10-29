import { Component } from '@angular/core';
import { Resume } from '../../service/resume';
import { RouterLink } from '@angular/router';
import { Projects } from '../projects/projects';
import { Contact } from '../contact/contact';
@Component({
  selector: 'app-home',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
constructor(public resume:Resume){}

titles: string[] = ['Java Developer', 'Software Developer', 'Backend Engineer', 'Full Stack Developer'];
currentTitleIndex = 0;
currentTitle = this.titles[this.currentTitleIndex];

ngOnInit() {
  setInterval(() => {
    this.currentTitleIndex = (this.currentTitleIndex + 1) % this.titles.length;
    this.currentTitle = this.titles[this.currentTitleIndex];
  }, 3000); // changes every 2 seconds
}


initials(){
  return this.resume.data.name.split(' ').map(n => n[0]).slice(0,2).join('').toUpperCase();
}
}
