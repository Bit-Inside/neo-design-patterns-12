import { ResumeImporter } from '../importer/ResumeImporter';

export class ResumePage {
  private importer: ResumeImporter;

  constructor() {
    this.importer = new ResumeImporter();
  }

  /**
   * Initializes the resume rendering process.
   * Hides the complexity of fetching, validating, mapping, and rendering.
   * @param jsonPath Location of the resume JSON source file.
   */
  public async init(jsonPath: string): Promise<void> {
    try {
      await this.importer.import(jsonPath);
    } catch (error) {
      console.error('Error during ResumePage initialization:', error);
      const container = document.getElementById('resume-content');
      if (container) {
        container.innerHTML = `
          <div class="resume-error-card">
            <div class="error-icon"><i class="fas fa-exclamation-triangle"></i></div>
            <h3>Load Error</h3>
            <p>${(error as Error).message}</p>
          </div>
        `;
      }
    }
  }
}
