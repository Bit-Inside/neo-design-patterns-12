import { IBlock } from '../blocks/IBlock';

export class HighlightDecorator implements IBlock {
  constructor(private decoratedBlock: IBlock) {}

  render(): HTMLElement {
    // Obtain the rendered element from the wrapped block
    const element = this.decoratedBlock.render();
    
    // Add the visual styling class without altering internal rendering logic
    element.classList.add('highlight');
    
    return element;
  }
}
