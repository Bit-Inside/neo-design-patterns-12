import { IBlock } from './IBlock';
import { HeaderBlock } from './HeaderBlock';
import { SummaryBlock } from './SummaryBlock';
import { ExperienceBlock } from './ExperienceBlock';
import { ProjectBlock } from './ProjectBlock';
import { EducationBlock } from './EducationBlock';
import { SkillsBlock } from './SkillsBlock';
import { HighlightDecorator } from '../decorators/HighlightDecorator';

export class BlockFactory {
  /**
   * Factory Method to instantiate resume block objects.
   * @param type The type identifier (e.g. 'header', 'summary', 'experience', 'project', 'education', 'skills')
   * @param model The corresponding data model for the block
   */
  public static createBlock(type: string, model: any): IBlock {
    switch (type.toLowerCase()) {
      case 'header':
        return new HeaderBlock(model);
      case 'summary':
        return new SummaryBlock(model);
      case 'experience': {
        // Construct composite container with required properties
        const experienceContainer = new ExperienceBlock(
          model.company,
          model.position,
          model.start,
          model.end
        );
        if (model.projects && Array.isArray(model.projects)) {
          model.projects.forEach((proj: any) => {
            // Recursively create children using the factory
            const projectBlock = BlockFactory.createBlock('project', proj);
            experienceContainer.add(projectBlock);
          });
        }
        return experienceContainer;
      }
      case 'project': {
        const baseProject = new ProjectBlock(model);
        // Apply the Decorator pattern if recent
        if (model.isRecent) {
          return new HighlightDecorator(baseProject);
        }
        return baseProject;
      }
      case 'education':
        return new EducationBlock(model);
      case 'skills':
        return new SkillsBlock(model);
      default:
        throw new Error(`Unsupported block type: ${type}`);
    }
  }
}
