import type { Preview } from '@storybook/vue3-vite'
import tagBadges from './tagBadges'

declare global {
  interface Window {
    tagBadges: typeof tagBadges
  }
}

window.tagBadges = tagBadges

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
