import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Resume } from '../../service/resume';

@Component({
  selector: 'app-skills',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {

  constructor(public resume:Resume){}
}
