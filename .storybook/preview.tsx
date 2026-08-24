import type { Decorator, Preview } from '@storybook/react-vite'
import { useEffect } from 'react'

import '../src/styles.css'

const WithTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme ?? 'dark'

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="min-h-screen bg-[var(--bui-canvas)] p-8">
      <Story />
    </div>
  )
}

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
    // No stories use play functions — hide the empty "Interactions" tab.
    interactions: { disable: true },
  },
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'dark',
  },
  decorators: [WithTheme],
}

export default preview
