# Генератор резюме (Design Patterns Final Assignment)

Цей проєкт демонструє практичне застосування п'яти класичних патернів проєктування: **Facade**, **Template Method**, **Factory Method**, **Composite** та **Decorator** на мові TypeScript за допомогою інструменту збірки Vite.

## Реалізовані патерни проєктування

1. **Facade (Фасад)**:
   * **Реалізація**: Клас `ResumePage` (`src/facade/ResumePage.ts`) надає клієнту спрощений інтерфейс через один метод `init(jsonPath)`. Він повністю приховує внутрішні процеси завантаження JSON, валідації, мапінгу та рендерингу елементів.

2. **Template Method (Шаблонний метод)**:
   * **Реалізація**: Класи `AbstractImporter` та `ResumeImporter` (`src/importer/`). Абстрактний клас визначає загальний скелет алгоритму імпорту у вигляді послідовності кроків: `fetchJson() -> validate() -> map() -> render()`. Конкретна реалізація кроків (наприклад, перевірка обов'язкових полів у `validate()` чи рендеринг у `render()`) делегована класу `ResumeImporter`.

3. **Factory Method (Фабричний метод)**:
   * **Реалізація**: Клас `BlockFactory` (`src/blocks/BlockFactory.ts`) з методом `createBlock(type, model)`. Фабрика інкапсулює створення об'єктів різних типів блоків залежно від текстового типу (`header`, `summary`, `experience`, `project`, `education`, `skills`) та повертає об'єкт, що реалізує інтерфейс `IBlock { render(): HTMLElement }`.

4. **Composite (Компонувальник)**:
   * **Реалізація**: Компонування об'єктів у деревоподібну структуру реалізовано за допомогою класів `ExperienceBlock` (контейнер/вузол) та `ProjectBlock` (листок), які реалізують спільний інтерфейс `IBlock`. Контейнер `ExperienceBlock` містить масив дочірніх проєктів та під час виклику `render()` рекурсивно рендерить і додає дочірні елементи.

5. **Decorator (Декоратор)**:
   * **Реалізація**: Клас `HighlightDecorator` (`src/decorators/HighlightDecorator.ts`) динамічно розширює функціональність будь-якого `IBlock` (зокрема проєктів з прапорцем `isRecent: true`). Він огортає оригінальний блок, викликає його метод `render()` і додає клас `.highlight` до отриманого `HTMLElement`, не змінюючи внутрішню логіку оригінального блоку.

## Як запустити проєкт та переглянути результат

1. **Встановіть залежності**:
   ```bash
   npm install
   ```

2. **Запустіть режим розробки** (сервер гарячого перезавантаження Vite):
   ```bash
   npm run dev
   ```
   Після запуску відкрийте у браузері посилання: `http://localhost:3000/`.

3. **Для збірки проєкту**:
   ```bash
   npm run build
   ```
   Згенеровані статичні файли для релізу будуть розміщені у папці `dist/`.

## Інструкція: Як додати новий блок резюме (наприклад, «Certificates»)

Щоб розширити резюме новим блоком, необхідно виконати кілька простих кроків:

1. **Створити модель даних (за потреби)**:
   У файлі `src/models/ResumeModel.ts` додати тип для нового блоку та розширити `ResumeModel`:
   ```typescript
   export interface CertificateData {
     title: string;
     issuer: string;
     year: string;
   }
   
   export interface ResumeModel {
     // ... інші поля ...
     certificates?: CertificateData[];
   }
   ```

2. **Створити клас нового блоку**:
   Створити новий файл `src/blocks/CertificatesBlock.ts`, який реалізує інтерфейс `IBlock`:
   ```typescript
   import { IBlock } from './IBlock';
   import { CertificateData } from '../models/ResumeModel';

   export class CertificatesBlock implements IBlock {
     constructor(private certificates: CertificateData[]) {}

     render(): HTMLElement {
       const section = document.createElement('section');
       section.className = 'resume-section certificates-section';
       
       const title = document.createElement('h2');
       title.className = 'section-title';
       title.innerText = 'Сертифікати';
       section.appendChild(title);

       const list = document.createElement('ul');
       list.className = 'certificates-list';
       
       this.certificates.forEach(cert => {
         const item = document.createElement('li');
         item.innerHTML = `<strong>${cert.title}</strong> — ${cert.issuer} (${cert.year})`;
         list.appendChild(item);
       });
       
       section.appendChild(list);
       return section;
     }
   }
   ```

3. **Додати нову гілку у фабрику `BlockFactory`**:
   У файлі `src/blocks/BlockFactory.ts` імпортувати `CertificatesBlock` та додати нову гілку в `switch`:
   ```typescript
   import { CertificatesBlock } from './CertificatesBlock';
   // ...
   case 'certificates':
     return new CertificatesBlock(model);
   ```

4. **Оновити рендер в імпортері**:
   У файлі `src/importer/ResumeImporter.ts` розширити метод `render()` для відображення нових даних:
   ```typescript
   if (model.certificates && model.certificates.length > 0) {
     const certBlock = BlockFactory.createBlock('certificates', model.certificates);
     container.appendChild(certBlock.render());
   }
   ```