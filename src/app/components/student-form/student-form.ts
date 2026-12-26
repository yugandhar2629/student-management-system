import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  student: Student = {
    id: 0,
    fullName: '',
    email: '',
    course: '',
    age: 0
  };

  constructor(private studentService: StudentService) {}

  addStudent(): void {

    if (
      !this.student.fullName.trim() ||
      !this.student.email.trim() ||
      !this.student.course.trim() ||
      !Number.isInteger(this.student.age) ||
      this.student.age < 16 ||
      this.student.age > 100
    ) {
      alert('Please enter valid student details.');
      return;
    }

    this.student.id = Date.now();

    this.studentService.addStudent({ ...this.student });

    alert('Student added successfully!');

    this.student = {
      id: 0,
      fullName: '',
      email: '',
      course: '',
      age: 0
    };
  }
}