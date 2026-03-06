import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Topbar } from '../../../layout/topbar/topbar';

@Component({
  selector: 'app-landing',
  imports: [Topbar, RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  constructor(
    readonly router: Router
  ) { }
}
 