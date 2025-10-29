import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Resume } from '../../service/resume';

@Component({
  selector: 'app-education',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {

  constructor(public resume:Resume){}
}
