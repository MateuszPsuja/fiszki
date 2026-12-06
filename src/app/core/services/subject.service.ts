import { Injectable, signal } from '@angular/core';
import type { Subject, VocabularyWord } from '../models/subject.model';

@Injectable({ providedIn: 'root' })
export class SubjectService {
  private readonly subjects = signal<Subject[]>([]);

  constructor() {
    this.loadSubjects();
  }

  private loadSubjects(): void {
    // Import will be done dynamically to keep bundle small
    import('../data/subjects.data').then(module => {
      this.subjects.set(module.SUBJECTS);
    });
  }

  getSubjects(): Subject[] {
    return this.subjects();
  }

  getSubjectById(id: string): Subject | undefined {
    return this.subjects().find(s => s.id === id);
  }

  getWordsForSubject(subjectId: string): VocabularyWord[] {
    const subject = this.getSubjectById(subjectId);
    return subject?.words ?? [];
  }
}