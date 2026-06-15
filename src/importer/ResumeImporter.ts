import { AbstractImporter } from './AbstractImporter';
import { ResumeModel } from '../models/ResumeModel';
import { BlockFactory } from '../blocks/BlockFactory';

export class ResumeImporter extends AbstractImporter {
  protected async fetchJson(jsonPath: string): Promise<any> {
    const response = await fetch(jsonPath);
    if (!response.ok) {
      throw new Error(`Failed to fetch JSON from: ${jsonPath}. Status: ${response.statusText}`);
    }
    return await response.json();
  }

  protected validate(data: any): void {
    if (!data) {
      throw new Error('Resume data is null or undefined.');
    }
    const requiredSections = ['header', 'summary', 'experience', 'education', 'skills'];
    for (const key of requiredSections) {
      if (!(key in data)) {
        throw new Error(`Validation Error: Missing mandatory section "${key}" in resume source data.`);
      }
    }
  }

  protected map(data: any): ResumeModel {
    // Transform raw JSON representation to ResumeModel structure
    return {
      header: {
        fullName: data.header.fullName || '',
        title: data.header.title || '',
        contacts: {
          email: data.header.contacts?.email || '',
          phone: data.header.contacts?.phone || '',
          location: data.header.contacts?.location || ''
        }
      },
      summary: {
        text: data.summary.text || ''
      },
      experience: Array.isArray(data.experience) ? data.experience : [],
      education: Array.isArray(data.education) ? data.education : [],
      skills: {
        core: Array.isArray(data.skills?.core) ? data.skills.core : [],
        tools: Array.isArray(data.skills?.tools) ? data.skills.tools : [],
        languages: Array.isArray(data.skills?.languages) ? data.skills.languages : []
      }
    };
  }

  protected render(model: ResumeModel): void {
    const container = document.getElementById('resume-content');
    if (!container) {
      throw new Error('Target container element "#resume-content" not found in DOM.');
    }

    // Clear loading state or previous content
    container.innerHTML = '';

    // 1. Generate Header block and append
    const headerBlock = BlockFactory.createBlock('header', model.header);
    container.appendChild(headerBlock.render());

    // Create layout container for columns
    const layoutDiv = document.createElement('div');
    layoutDiv.className = 'resume-body-layout';

    const mainCol = document.createElement('div');
    mainCol.className = 'resume-main-col';

    const sidebarCol = document.createElement('div');
    sidebarCol.className = 'resume-sidebar-col';

    // 2. Generate Summary block and append to sidebar
    const summaryBlock = BlockFactory.createBlock('summary', model.summary);
    sidebarCol.appendChild(summaryBlock.render());

    // 3. Generate Experience Composite blocks and append to main column
    if (model.experience.length > 0) {
      const expSection = document.createElement('section');
      expSection.className = 'resume-section experience-section';
      
      const title = document.createElement('h2');
      title.className = 'section-title';
      title.innerText = 'Work Experience';
      expSection.appendChild(title);

      const timeline = document.createElement('div');
      timeline.className = 'experience-timeline';

      model.experience.forEach(exp => {
        const expBlock = BlockFactory.createBlock('experience', exp);
        timeline.appendChild(expBlock.render());
      });

      expSection.appendChild(timeline);
      mainCol.appendChild(expSection);
    }

    // 4. Generate Education blocks and append to sidebar
    if (model.education.length > 0) {
      const eduSection = document.createElement('section');
      eduSection.className = 'resume-section education-section';
      
      const title = document.createElement('h2');
      title.className = 'section-title';
      title.innerText = 'Education';
      eduSection.appendChild(title);

      const list = document.createElement('div');
      list.className = 'education-list';

      model.education.forEach(edu => {
        const eduBlock = BlockFactory.createBlock('education', edu);
        list.appendChild(eduBlock.render());
      });

      eduSection.appendChild(list);
      sidebarCol.appendChild(eduSection);
    }

    // 5. Generate Skills block and append to sidebar
    if (model.skills.core.length > 0 || model.skills.tools.length > 0 || model.skills.languages.length > 0) {
      const skillsBlock = BlockFactory.createBlock('skills', model.skills);
      sidebarCol.appendChild(skillsBlock.render());
    }

    // Append columns to layout and layout to container
    layoutDiv.appendChild(mainCol);
    layoutDiv.appendChild(sidebarCol);
    container.appendChild(layoutDiv);
  }
}
