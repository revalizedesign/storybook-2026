import { expect, userEvent, waitForElementToBeRemoved, within } from 'storybook/test'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Button } from '@/components/ui/button'
import { Fa } from '@/components/Fa'
import { Label } from '@/components/ui/label'

export default {
  title: 'shadcn/Tooltip',
  component: Tooltip,
  parameters: {
    a11y: {
      test: 'error',
    },
    docs: {
      description: {
        component: `<a href="https://base-ui.com/react/components/tooltip">Tooltip - Base UI</a><br/><a href="https://ui.shadcn.com/docs/components/base/tooltip">Tooltip - shadcn/ui</a>

**When to use:** A popup that appears when an element is hovered or focused, showing a short hint for sighted users. Not the only way to reach required information because it only appears on hover or focus and isn’t announced to assistive tech.

**Rules:**
- Triggers are icons or icon buttons, not bare text (see Field hint).

Developer note: \`AppShell\` should already give you \`TooltipProvider\` so no need to add one.`,
      },
    },
  },
  argTypes: {
    delay: {
      control: { type: 'number', min: 0, step: 50 },
      description: 'Hover delay in ms before the tooltip opens. Set on `TooltipProvider`, shared by every `Tooltip` beneath it.',
      table: { defaultValue: { summary: '0' } },
    },
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'Which side of the anchor element to align the popup against. May automatically change to avoid collisions. Named `side`, not `placement`, matching the shadcn prop.',
      table: { defaultValue: { summary: 'top' } },
    },
    children: {
      control: 'text',
      description: 'Tooltip content. Keep it short (1–2 lines). Use Popover for longer text.',
    },
  },
  decorators: [(Story, { args }) => <TooltipProvider delay={args.delay}><Story /></TooltipProvider>],
}

export const Default = {
  args: { children: 'Add to library' },
  render: ({ children, side }) => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Hover</TooltipTrigger>
      <TooltipContent side={side}>{children}</TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'Hover' })

    await userEvent.hover(trigger)
    await within(document.body).findByText('Add to library')

    await userEvent.unhover(trigger)
  },
}

const SIDE_POSITIONS = [
  { className: 'left-6 top-6', side: 'right' },
  { className: '-translate-x-1/2 left-1/2 top-6', side: 'bottom' },
  { className: 'right-6 top-6', side: 'left' },
  { className: '-translate-y-1/2 right-6 top-1/2', side: 'left' },
  { className: 'bottom-6 right-6', side: 'left' },
  { className: '-translate-x-1/2 bottom-6 left-1/2', side: 'top' },
  { className: 'bottom-6 left-6', side: 'right' },
  { className: '-translate-y-1/2 left-6 top-1/2', side: 'right' },
]

export const Side = {
  argTypes: {
    side: { table: { disable: true } },
  },
  args: { children: 'Tooltip content' },
  parameters: {
    docs: { description: { story: 'Each trigger requests the side pointing inward; at the frame edges the requested side and automatic collision avoidance work together.' } },
    layout: 'fullscreen',
  },
  render: ({ children }) => (
    <div className="relative min-h-[max(10rem,50dvh)] w-full">
      {SIDE_POSITIONS.map(({ className, side }) => (
        <div className={`absolute ${className}`} key={className}>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
            <TooltipContent side={side}>{children}</TooltipContent>
          </Tooltip>
        </div>
      ))}
    </div>
  ),
}

export const WithKeyboardShortcut = {
  name: 'With keyboard shortcut',
  argTypes: {
    children: { table: { disable: true } },
  },
  render: ({ side }) => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Save</TooltipTrigger>
      <TooltipContent side={side}>
        Save changes
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>S</Kbd>
        </KbdGroup>
      </TooltipContent>
    </Tooltip>
  ),
}

export const DisabledButton = {
  name: 'Disabled button',
  parameters: { docs: { description: { story: 'Show a tooltip on a disabled button by wrapping it with a span because disabled elements fire no hover or focus events.' } } },
  args: { children: 'Complete the required fields first' },
  render: ({ children, side }) => (
    <Tooltip>
      <TooltipTrigger render={<span tabIndex={0} />}>
        <Button variant="outline" disabled>Submit</Button>
      </TooltipTrigger>
      <TooltipContent side={side}>{children}</TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: 'Submit' })
    await expect(button).toBeDisabled()

    await userEvent.tab()
    await within(document.body).findByText('Complete the required fields first')
    await expect(button).not.toHaveFocus()
  },
}

export const KeyboardSupport = {
  name: 'Keyboard support',
  parameters: { docs: { description: { story: 'The trigger opens on keyboard focus, not just hover. Tab to the trigger and the tooltip opens; Escape dismisses it while keeping focus on the trigger, so keyboard users keep their place.' } } },
  args: { children: 'Opens on focus, dismisses on Escape' },
  render: ({ children, side }) => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Tab, then Escape</TooltipTrigger>
      <TooltipContent side={side}>{children}</TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'Tab, then Escape' })

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await within(document.body).findByText('Opens on focus, dismisses on Escape')

    await userEvent.keyboard('{Escape}')
    await waitForElementToBeRemoved(() => within(document.body).queryByText('Opens on focus, dismisses on Escape'))
    await expect(trigger).toHaveFocus()
  },
}

export const LongContent = {
  name: 'Long content',
  args: { children: 'Logic items are calculated values derived from system inputs. They control workflow rules and conditions in the configuration layer and can reference any prior step’s output.' },
  render: ({ children, side }) => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Hover for detail</TooltipTrigger>
      <TooltipContent side={side}>{children}</TooltipContent>
    </Tooltip>
  ),
}

export const FieldHint = {
  name: 'Field hint',
  parameters: { docs: { description: { story: 'The icon, not the label or input, is the trigger.' } } },
  args: { children: 'Price = (Base cost × Qty) + Shipping' },
  render: ({ children, side }) => (
    <div className="flex items-center gap-1.5">
      <Label htmlFor="price-formula">Price formula</Label>
      <Tooltip>
        <TooltipTrigger render={<button type="button" aria-label="Price formula help" />}>
          <Fa name="circle-question" className="text-muted-foreground" />
        </TooltipTrigger>
        <TooltipContent side={side}>{children}</TooltipContent>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'Price formula help' })

    await userEvent.hover(trigger)
    await within(document.body).findByText('Price = (Base cost × Qty) + Shipping')
  },
}
