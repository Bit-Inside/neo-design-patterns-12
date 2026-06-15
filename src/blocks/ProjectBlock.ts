import { IBlock } from './IBlock';
import { ProjectData } from '../models/ResumeModel';

export class ProjectBlock implements IBlock {
  constructor(private data: ProjectData) {}

  render(): HTMLElement {
    const projectDiv = document.createElement('div');
    projectDiv.className = 'project-item';

    projectDiv.innerHTML = `
      <div class="project-header">
        <h4 class="project-name">${this.data.name}</h4>
        ${this.data.isRecent ? '<span class="recent-label">Recent</span>' : ''}
      </div>
      <p class="project-desc">${this.data.description}</p>
    `;

    return projectDiv;
  }
}
