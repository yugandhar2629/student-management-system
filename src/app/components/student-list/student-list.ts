
import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];
  searchText: string = '';

  selectedStudent: Student | null = null;

  editForm: Student = {
    id: 0,
    fullName: '',
    email: '',
    course: '',
    age: 0
  };

  constructor(private studentService: StudentService) {}

  // Load students when component starts
  ngOnInit(): void {
    this.students = this.studentService.getStudents();
  }

  // Search students using StudentService
  get filteredStudents(): Student[] {
    return this.studentService.searchStudents(this.searchText);
  }

  // Load existing student details into edit form
  editStudent(student: Student): void {
    this.selectedStudent = student;
    this.editForm = { ...student };
  }

  // Save updated student details
  saveEdit(): void {

    if (
      !this.editForm.fullName.trim() ||
      !/^[A-Za-z ]{3,50}$/.test(this.editForm.fullName.trim()) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.editForm.email.trim()) ||
      this.editForm.course.trim().length < 2 ||
      this.editForm.course.trim().length > 50 ||
      !Number.isInteger(this.editForm.age) ||
      this.editForm.age < 16 ||
      this.editForm.age > 100
    ) {
      alert('Please enter valid student details.');
      return;
    }

    this.studentService.updateStudent({
      ...this.editForm,
      fullName: this.editForm.fullName.trim(),
      email: this.editForm.email.trim(),
      course: this.editForm.course.trim()
    });

    this.students = this.studentService.getStudents();
    this.selectedStudent = null;

    alert('Student updated successfully!');
  }

  // Cancel editing
  cancelEdit(): void {
    this.selectedStudent = null;
  }

  // Delete student
  deleteStudent(id: number): void {
    const confirmDelete = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(id);
      this.students = this.studentService.getStudents();
      alert('Student deleted successfully!');
    }
  }
}
