import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Required for *ngFor
import { CandidateService, Candidate } from '../service/condid/CandidatService';
import { FormsModule } from '@angular/forms'; // 1. Import this!

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  candidates: Candidate[] = [];

  // Use the corrected class name 'CandidateService'
  constructor(private service: CandidateService) {}

  ngOnInit() {
    this.loadCandidates();
  }

  loadCandidates() {
    this.service.getCandidates().subscribe({
      next: (data) => this.candidates = data,
      error: (err) => console.error('Failed to load candidates', err)
    });
  }

  accept(id: number) {
    this.service.acceptCandidate(id).subscribe(() => {
      this.loadCandidates();
    });
  }
}