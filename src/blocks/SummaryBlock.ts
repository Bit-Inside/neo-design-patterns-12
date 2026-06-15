import { IBlock } from './IBlock';
import { SummaryData } from '../models/ResumeModel';

export class SummaryBlock implements IBlock {
  constructor(private data: SummaryData) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    section.className = 'resume-section summary-section';
    section.innerHTML = `
      <h2 class="section-title">Professional Summary</h2>
      <p class="summary-text">${this.data.text}</p>
    `;
    return section;
  }
}
