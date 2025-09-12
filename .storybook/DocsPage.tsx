import React from 'react'
import { Title } from '@storybook/addon-docs/blocks'

// Using this causes the error `Uncaught ReferenceError: import__STORYBOOK_MODULE_CLIENT_LOGGER__ is not defined`
import { MDXBadges } from 'storybook-addon-tag-badges'

export const DocsPage: React.FC = () => {
  return (
    <>
      <Title />
      <MDXBadges />
    </>
  )
}
