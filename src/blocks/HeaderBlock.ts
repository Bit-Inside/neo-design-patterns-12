import { IBlock } from './IBlock';
import { HeaderData } from '../models/ResumeModel';

export class HeaderBlock implements IBlock {
  constructor(private data: HeaderData) {}

  render(): HTMLElement {
    const header = document.createElement('header');
    header.className = 'resume-header';

    header.innerHTML = `
      <div class="header-main">
        <h1 class="header-name">${this.data.fullName}</h1>
        <p class="header-title">${this.data.title}</p>
      </div>
      <div class="header-contact">
        <a href="mailto:${this.data.contacts.email}" class="contact-link"><i class="fas fa-envelope"></i> ${this.data.contacts.email}</a>
        <a href="tel:${this.data.contacts.phone.replace(/\s+/g, '')}" class="contact-link"><i class="fas fa-phone"></i> ${this.data.contacts.phone}</a>
        <span class="contact-link"><i class="fas fa-map-marker-alt"></i> ${this.data.contacts.location}</span>
      </div>
    `;
    return header;
  }
}
