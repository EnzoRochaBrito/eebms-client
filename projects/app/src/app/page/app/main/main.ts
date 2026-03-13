import { Component } from '@angular/core';
import { StandartPage } from '../../../template/standart-page/standart-page';
import { DepartmentCard, DepartmentCardObject } from '../../../component/department-card/department-card';
import { CommonModule, DatePipe } from '@angular/common';
import { expenseStatusColor } from '../../../util/expense-status-color';

@Component({
  selector: 'app-main',
  imports: [StandartPage, DepartmentCard, DatePipe, CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  expenseStatusColor = expenseStatusColor

  welcomeTextOpen = true

  currentDate = new Date()

  departments: DepartmentCardObject[] = [
    {
      departmentId: "123123",
      departmentName: "A-12 Room Sec B",
      departmentImage: "https://indieground.net/wp-content/uploads/2023/03/Freebie-GradientTextures-Preview-04.jpg"
    },
    {
      departmentId: "123123",
      departmentName: "J-15 Room XYZ",
      departmentImage: "https://img.freepik.com/premium-photo/colorful-gradient-abstract-background-color-blur-effect-blurred-colors_409989-29727.jpg?semt=ais_rp_progressive&w=740&q=80"
    },
  ]
}
