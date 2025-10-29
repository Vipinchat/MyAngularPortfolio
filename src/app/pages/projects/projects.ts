import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Resume } from '../../service/resume';

@Component({
  selector: 'app-projects',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
constructor(public resume:Resume){}
}
