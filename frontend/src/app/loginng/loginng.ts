import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 1. Import the module

@Component({
  selector: 'app-loginng',
  standalone: true,
  imports: [CommonModule, FormsModule], // 2. Add it here!
  templateUrl: './loginng.html',
  styleUrls: ['./loginng.css'],
})
export class Loginng {
  username: string = '';
  password: string = '';

  login() {
    console.log('Logging in with:', this.username);
  }
}