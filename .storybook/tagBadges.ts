import { defaultConfig, type TagBadgeParameters } from 'storybook-addon-tag-badges'

const config: TagBadgeParameters = [
  ...defaultConfig,
  {
    tags: 'frog',
    badge: {
      text: 'Frog 🐸',
      style: {
        backgroundColor: '#001c13',
        color: '#e0eb0b',
      },
      tooltip: 'This component can catch flies!',
    },
  },
]

export default config
