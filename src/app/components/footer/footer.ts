import { Component } from '@angular/core';
import { Resume } from '../../service/resume';

@Component({
  selector: 'app-footer',
  standalone:true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  currentYear =new Date().getFullYear();
constructor(public resume:Resume){}
}
