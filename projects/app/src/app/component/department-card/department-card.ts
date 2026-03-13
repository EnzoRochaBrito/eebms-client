import { Component, Input } from '@angular/core';

@Component({
  selector: 'department-card',
  imports: [],
  templateUrl: './department-card.html',
  styleUrl: './department-card.css',
})
export class DepartmentCard {
@Input() departmentCardObject!: DepartmentCardObject;
}

export type DepartmentCardObject = {
  departmentId: string
  departmentName: string
  departmentImage?: string
}