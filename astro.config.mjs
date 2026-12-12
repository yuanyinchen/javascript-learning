
 // @ts-check

import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'JavaScript Learning',

      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/yuanyinchen/javascript-learning',
        },
      ],

      sidebar: [
        {
          label: 'JavaScript Language',
          items: [
            { autogenerate: { directory: 'language' } },
          ],
        },
        {
          label: 'Browser & Web APIs',
          items: [
            { autogenerate: { directory: 'browser' } },
          ],
        },
        {
          label: 'Node.js & Runtime',
          items: [
            { autogenerate: { directory: 'nodejs' } },
          ],
        },
        {
          label: 'Algorithms & Data Structures',
          items: [
            { autogenerate: { directory: 'algorithms' } },
          ],
        },
        {
          label: 'Practical JavaScript',
          items: [
            { autogenerate: { directory: 'practical' } },
          ],
        },
        {
          label: 'Testing & Tooling',
          items: [
            { autogenerate: { directory: 'tooling' } },
          ],
        },
      ],
    }),
  ],
});

