import { Component } from '@angular/core';
import { Topbar } from '../../../layout/topbar/topbar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-us',
  imports: [Topbar, CommonModule],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {
  hovered: number = 0
  setHoverPart(id: number) {
    this.hovered = id
  }
  clearHovered() {
    this.hovered = 0
  }
}
