import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// Match this interface to your database image
export interface Candidate {
  id: number;
  sender_email: string;
  sender_name: string;
  subject: string;
  received_at: string;
  filename: string;
  file_type: string;
  classification: string;
  extracted_text: string;
  char_count: number;
  processed_at: string;
}

@Injectable({ providedIn: 'root' })
export class CandidateService { // Standardize name to CandidateService
  private api = 'http://localhost:8080/api/candidates';

  constructor(private http: HttpClient) {}

  getCandidates(): Observable<Candidate[]> {
    return this.http.get<Candidate[]>(`${this.api}`);
  }

  acceptCandidate(id: number): Observable<any> {
    return this.http.put(`${this.api}/${id}/accept`, {});
  }
}