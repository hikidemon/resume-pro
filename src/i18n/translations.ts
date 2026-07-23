export const ru = {
  nav: { about: 'Обо мне', skills: 'Навыки', projects: 'Проекты', contact: 'Контакты' },
  hero: {
    greeting: 'Привет, я Никита',
    subtitle: 'frontend-разработчик с опытом работы в команде',
  },
  about: {
    title: 'Обо мне',
    text: 'Начинающий frontend-разработчик с опытом работы в команде (backend + frontend). Прохожу полный цикл разработки: от UX/UI-дизайна до внедрения, тестирования и деплоя. Самостоятельно выбираю стек и архитектуру, согласовываю API-контракты. Ищу позицию Junior Frontend Developer в продуктовой команде. Готов к релокации. Английский B1.',
  },
  services: {
    title: 'Навыки',
    items: [
      { name: 'Frontend', desc: 'Vue 3 (Composition API, script setup), React, Next.js, TypeScript, Tailwind CSS, SCSS, адаптивная вёрстка, HTML5.' },
      { name: 'UI-библиотеки', desc: 'Element Plus, shadcn/ui, Radix UI, Framer Motion, GSAP, Swiper. Создание доступных и качественных интерфейсов.' },
      { name: 'Инструменты', desc: 'Pinia, Vuex, Vue Router, Vite, Git (Git Flow), ESLint, Prettier, Stylelint, Husky, Vitest.' },
      { name: 'Дизайн', desc: 'Figma (макеты, прототипирование, SVG), UI/UX-дизайн, адаптивная верстка, типографика, теория цвета.' },
      { name: 'Backend', desc: 'Node.js, Express.js, Flask (Python), SQLite, REST API, JWT, Swagger/OpenAPI.' },
    ],
  },
  projects: { title: 'Проекты' },
  contact: {
    title: 'Давайте работать вместе',
    phone: '+7 906 926-52-65',
    email: '4alldamn@gmail.com',
    github: 'github.com/hikidemon',
    telegram: '@sakuradiete',
    cv: 'Скачать CV',
  },
  btn: 'Связаться со мной',
}

export const en = {
  nav: { about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
  hero: {
    greeting: "Hi, I'm Nikita",
    subtitle: 'junior frontend developer with team experience',
  },
  about: {
    title: 'About',
    text: "Junior frontend developer with team experience (backend + frontend). I go through the full development cycle: from UX/UI design to deployment, testing and release. I independently choose the stack and architecture, coordinate API contracts. Looking for a Junior Frontend Developer position in a product team. Ready to relocate. English B1.",
  },
  services: {
    title: 'Skills',
    items: [
      { name: 'Frontend', desc: 'Vue 3 (Composition API, script setup), React, Next.js, TypeScript, Tailwind CSS, SCSS, responsive layout, HTML5.' },
      { name: 'UI Libraries', desc: 'Element Plus, shadcn/ui, Radix UI, Framer Motion, GSAP, Swiper. building accessible and high-quality interfaces.' },
      { name: 'Tools', desc: 'Pinia, Vuex, Vue Router, Vite, Git (Git Flow), ESLint, Prettier, Stylelint, Husky, Vitest.' },
      { name: 'Design', desc: 'Figma (layouts, prototyping, SVG), UI/UX design, responsive layout, typography, color theory.' },
      { name: 'Backend', desc: 'Node.js, Express.js, Flask (Python), SQLite, REST API, JWT, Swagger/OpenAPI.' },
    ],
  },
  projects: { title: 'Projects' },
  contact: {
    title: "Let's work together",
    phone: '+7 906 926-52-65',
    email: '4alldamn@gmail.com',
    github: 'github.com/hikidemon',
    telegram: '@sakuradiete',
    cv: 'Download CV',
  },
  btn: 'Contact me',
}

export type Lang = 'ru' | 'en'
export type Translations = typeof ru