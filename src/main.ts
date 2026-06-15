import './styles.css';
import { ResumePage } from './facade/ResumePage';

document.addEventListener('DOMContentLoaded', () => {
  const resumePage = new ResumePage();
  resumePage.init('/resume.json');
});
