import { IBlock } from './IBlock';
import { EducationData } from '../models/ResumeModel';

export class EducationBlock implements IBlock {
  constructor(private data: EducationData) {}

  render(): HTMLElement {
    const eduDiv = document.createElement('div');
    eduDiv.className = 'education-item';
    eduDiv.innerHTML = `
      <div class="education-header">
        <h3 class="education-institution">${this.data.institution}</h3>
        <span class="education-period">${this.data.graduation}</span>
      </div>
      <p class="education-degree">${this.data.degree} • ${this.data.field}</p>
    `;
    return eduDiv;
  }
}
