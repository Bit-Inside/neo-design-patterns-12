import { IBlock } from './IBlock';

export class ExperienceBlock implements IBlock {
  private children: IBlock[] = [];

  constructor(
    private company: string,
    private position: string,
    private start: string,
    private end: string
  ) {}

  public add(block: IBlock): void {
    this.children.push(block);
  }

  public remove(block: IBlock): void {
    const index = this.children.indexOf(block);
    if (index > -1) {
      this.children.splice(index, 1);
    }
  }

  render(): HTMLElement {
    const groupDiv = document.createElement('div');
    groupDiv.className = 'experience-company-group';

    // Header structure for company & position details
    const headerDiv = document.createElement('div');
    headerDiv.className = 'company-header';
    
    const displayEnd = this.end === 'now' ? 'Present' : this.end;
    
    headerDiv.innerHTML = `
      <div class="company-role-info">
        <h3 class="company-name">${this.company}</h3>
        <p class="company-position">${this.position}</p>
      </div>
      <span class="work-period">${this.start} — ${displayEnd}</span>
    `;
    groupDiv.appendChild(headerDiv);

    // Container for nested projects
    const projectsDiv = document.createElement('div');
    projectsDiv.className = 'company-projects';

    // Recursively render and append child blocks (Composite pattern)
    this.children.forEach(child => {
      projectsDiv.appendChild(child.render());
    });

    groupDiv.appendChild(projectsDiv);
    return groupDiv;
  }
}
