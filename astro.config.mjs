// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://dabo96.github.io',
  base: '/WebCursos',
  integrations: [
    starlight({
      title: 'WebCursos',
      description: 'Cursos de programación: motor gráfico, Android y web.',
      defaultLocale: 'root',
      locales: { root: { label: 'Español', lang: 'es' } },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/dabo96/WebCursos' },
      ],
      customCss: ['./src/styles/cursos.css'],
      lastUpdated: true,
      sidebar: [
        { label: 'Inicio', link: '/' },
        {
          label: 'Motor Gráfico I',
          items: [
            { label: 'Presentación del curso', link: '/motor-grafico/' },
            { label: 'Temario y avance', link: '/motor-grafico/temario/' },
            {
              label: 'Semana 1 · Anatomía de un motor',
              items: [
                { label: 'Introducción', link: '/motor-grafico/semana-01/' },
                { label: '1.1 Qué es un motor', link: '/motor-grafico/semana-01/01-que-es-un-motor/' },
                { label: '1.2 Las capas de un motor', link: '/motor-grafico/semana-01/02-capas/' },
                { label: '1.3 Runtime y editor', link: '/motor-grafico/semana-01/03-runtime-y-editor/' },
                { label: '1.4 Del código al ejecutable', link: '/motor-grafico/semana-01/04-codigo-a-ejecutable/' },
                { label: '1.5 Bibliotecas estáticas y dinámicas', link: '/motor-grafico/semana-01/05-bibliotecas/' },
                { label: '1.6 CMake', link: '/motor-grafico/semana-01/06-cmake/' },
                { label: '1.7 vcpkg y SDL3', link: '/motor-grafico/semana-01/07-vcpkg-sdl3/' },
                { label: '1.8 Preparar el entorno', link: '/motor-grafico/semana-01/08-entorno/' },
                { label: '1.9 Laboratorio', link: '/motor-grafico/semana-01/09-laboratorio/', badge: { text: 'Lab', variant: 'tip' } },
                { label: '1.10 Repaso', link: '/motor-grafico/semana-01/10-repaso/' },
              ],
            },
          ],
        },
        {
          label: 'Desarrollo Android I',
          items: [{ label: 'Presentación (pronto)', link: '/android/' }],
        },
        {
          label: 'Desarrollo Web I',
          items: [{ label: 'Presentación (pronto)', link: '/web/' }],
        },
      ],
    }),
  ],
});
