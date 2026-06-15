import { ResumeModel } from '../models/ResumeModel';

export abstract class AbstractImporter {
  /**
   * The Template Method outlining the skeleton of the algorithm.
   */
  public async import(jsonPath: string): Promise<void> {
    try {
      const rawData = await this.fetchJson(jsonPath);
      this.validate(rawData);
      const model = this.map(rawData);
      this.render(model);
    } catch (error) {
      console.error('Error in import sequence:', error);
      throw error;
    }
  }

  // Primitive steps left to concrete subclasses
  protected abstract fetchJson(jsonPath: string): Promise<any>;
  protected abstract validate(data: any): void;
  protected abstract map(data: any): ResumeModel;
  protected abstract render(model: ResumeModel): void;
}
