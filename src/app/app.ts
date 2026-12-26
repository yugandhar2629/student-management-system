
import { Component } from '@angular/core';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  template: `
    <div class="app-layout">

      <aside class="sidebar">

        <div class="brand">
          <div class="brand-icon">S</div>
          <div>
            <h2>Studify</h2>
            <span>STUDENT PORTAL</span>
          </div>
        </div>

        <p class="menu-heading">MAIN MENU</p>

        <nav class="sidebar-nav">

          <a
            routerLink="/"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }">
            <span class="nav-icon">▦</span>
            Dashboard
          </a>

          <a
            routerLink="/add-student"
            routerLinkActive="active">
            <span class="nav-icon">＋</span>
            Add Student
          </a>

          <a
            routerLink="/students"
            routerLinkActive="active">
            <span class="nav-icon">☷</span>
            Student Directory
          </a>

        </nav>

        <div class="sidebar-footer">
          <span class="status-dot"></span>
          Management Portal
        </div>

      </aside>

      <main class="main-content">

        <header class="topbar">
          <div>
            <h3>Student Management</h3>
            <p>Manage your student information efficiently</p>
          </div>

          <div class="profile">
            <div class="profile-avatar">A</div>
            <span>Admin</span>
          </div>
        </header>

        <section class="page-content">
          <router-outlet></router-outlet>
        </section>

      </main>

    </div>
  `,
  styleUrl: './app.css'
})
export class App {}
