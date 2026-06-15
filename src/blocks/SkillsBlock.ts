import { IBlock } from './IBlock';
import { SkillsData } from '../models/ResumeModel';

export class SkillsBlock implements IBlock {
  constructor(private data: SkillsData) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    section.className = 'resume-section skills-section';
    
    section.innerHTML = `
      <h2 class="section-title">Skills</h2>
      <div class="skills-container">
        <div class="skills-category">
          <h4 class="category-title"><i class="fas fa-code"></i> Core Technologies</h4>
          <div class="skills-grid core-skills">
            ${this.data.core.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
          </div>
        </div>
        <div class="skills-category">
          <h4 class="category-title"><i class="fas fa-tools"></i> Tools</h4>
          <div class="skills-grid tools-skills">
            ${this.data.tools.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
          </div>
        </div>
        <div class="skills-category">
          <h4 class="category-title"><i class="fas fa-language"></i> Languages</h4>
          <div class="skills-grid languages-skills">
            ${this.data.languages.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
    
    return section;
  }
}
