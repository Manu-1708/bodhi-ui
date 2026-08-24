import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../button/button'
import { PageHeader } from './page-header'

function MicIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0M12 19v3" />
    </svg>
  )
}

const meta = {
  title: 'Components/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PageHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Speech to Text',
    icon: MicIcon,
  },
}

export const WithActions: Story = {
  args: {
    title: 'System Health',
    icon: MicIcon,
    children: (
      <>
        <Button variant="outline" size="sm">
          Refresh
        </Button>
        <Button size="sm">API Reference</Button>
      </>
    ),
  },
}

export const WithLeading: Story = {
  args: {
    title: 'Home',
    leading: (
      <button className="text-[var(--bui-muted-foreground)] md:hidden" aria-label="Toggle sidebar">
        ☰
      </button>
    ),
  },
}
