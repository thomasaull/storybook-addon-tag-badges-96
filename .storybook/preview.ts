import type { Preview } from '@storybook/vue3-vite'
import { DocsPage } from './DocsPage'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    docs: {
      page: DocsPage,
    },
  },
}

export default preview
