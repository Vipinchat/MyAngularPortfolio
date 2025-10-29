import { Component } from '@angular/core';
import { Resume } from '../../service/resume';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
constructor(public resume:Resume){}
}
