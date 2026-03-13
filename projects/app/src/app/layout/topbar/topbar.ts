import { Component, Inject, Input, OnInit } from '@angular/core';

@Component({
  selector: 'topbar',
  imports: [],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css',
})
export class Topbar implements OnInit {

  tenantLogo!: string


  ngOnInit(): void {
    this.tenantLogo = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Mitsubishi-Corporation-Logo.svg/3840px-Mitsubishi-Corporation-Logo.svg.png";
  }
}
