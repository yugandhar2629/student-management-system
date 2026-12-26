
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(private studentService: StudentService) {}

  get totalStudents(): number {
    return this.studentService.getStudents().length;
  }
}
