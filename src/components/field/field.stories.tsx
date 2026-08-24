import type { Meta, StoryObj } from '@storybook/react-vite'

import { Field } from './field'

const meta = {
  title: 'Components/Field',
  component: Field,
  tags: ['autodocs'],
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
  },
  render: (args) => (
    <div className="w-80">
      <Field {...args} />
    </div>
  ),
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithError: Story = {
  args: {
    error: 'Enter a valid email address.',
    defaultValue: 'not-an-email',
  },
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'disabled@bodhi.ai' },
}

export const Password: Story = {
  args: { label: 'Password', type: 'password', placeholder: 'Enter your password' },
}

export const NoLabel: Story = {
  args: { label: undefined, placeholder: 'Search…' },
}
