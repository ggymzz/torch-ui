import { createSignal } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, screen, within } from '@solidjs/testing-library'
import {
	FilterBuilder,
	filterGroupToExpression,
	newGroup,
	newRule,
	type FilterField,
	type FilterGroup,
} from '../../components/forms'
import { renderUI } from '../../test/test-utils'

const FIELDS: FilterField[] = [
	{ id: 'name', label: 'Name', type: 'text' },
	{ id: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }] },
]

const OPERATORS = [{ value: 'equals', label: 'Equals' }]

function createRule(id: string): FilterGroup {
	return {
		type: 'group',
		id: `group-${id}`,
		logic: 'and',
		items: [{ type: 'rule', id: `rule-${id}`, fieldId: 'name', operator: 'equals', value: id }],
	}
}

describe('FilterBuilder', () => {
	it('exports constructors and generates filter expressions', () => {
		const rule = newRule(FIELDS, () => OPERATORS)
		const group = newGroup('or')
		group.items.push(rule, createRule('guest').items[0])

		expect(filterGroupToExpression(group, FIELDS)).toBe('Name equals … OR Name equals "guest"')
		expect(FilterBuilder).toBeTypeOf('function')
	})

	it('transfers an item between groups in the same instance', () => {
		const nested = createRule('nested')
		const initial = createRule('root')
		initial.items.push(nested)
		const [value, setValue] = createSignal(initial)
		const onValueChange = vi.fn((next: FilterGroup) => setValue(next))

		renderUI(() => (
			<FilterBuilder
				fields={FIELDS}
				getOperators={() => OPERATORS}
				value={value()}
				onValueChange={onValueChange}
			/>
		))

		fireEvent.pointerDown(screen.getAllByLabelText('Drag to reorder')[0], { button: 0 })
		fireEvent.pointerMove(document, { clientX: 200, clientY: 200 })
		fireEvent.pointerUp(screen.getByText('Drop into this group'))

		expect(onValueChange).toHaveBeenCalledOnce()
		const next = onValueChange.mock.calls[0][0]
		expect(next.items.map((item) => item.id)).toEqual(['group-nested'])
		expect((next.items[0] as FilterGroup).items.map((item) => item.id)).toEqual(['rule-nested', 'rule-root'])
	})

	it('ignores non-primary buttons and clears cross-drag on pointer cancellation', () => {
		const initial = createRule('root')
		initial.items.push(createRule('nested'))
		const [value, setValue] = createSignal(initial)
		const onValueChange = vi.fn((next: FilterGroup) => setValue(next))

		renderUI(() => (
			<FilterBuilder
				fields={FIELDS}
				getOperators={() => OPERATORS}
				value={value()}
				onValueChange={onValueChange}
			/>
		))

		const handle = screen.getAllByLabelText('Drag to reorder')[0]
		fireEvent.pointerDown(handle, { button: 2 })
		expect(screen.queryByText('Drop into this group')).not.toBeInTheDocument()
		fireEvent.pointerUp(document)

		fireEvent.pointerDown(handle, { button: 0 })
		expect(screen.getByText('Drop into this group')).toBeInTheDocument()
		fireEvent.pointerCancel(document)

		expect(screen.queryByText('Drop into this group')).not.toBeInTheDocument()
		expect(onValueChange).not.toHaveBeenCalled()
		expect(value()).toBe(initial)
	})

	it('isolates cross-group drag state between builder instances', () => {
		const initialFirst = createRule('first')
		initialFirst.items.push(createRule('nested'))
		const initialSecond = createRule('second')
		initialSecond.items.push(createRule('other-nested'))
		const [firstValue, setFirstValue] = createSignal(initialFirst)
		const [secondValue, setSecondValue] = createSignal(initialSecond)
		const onFirstChange = vi.fn((next: FilterGroup) => setFirstValue(next))
		const onSecondChange = vi.fn((next: FilterGroup) => setSecondValue(next))

		renderUI(() => (
			<div>
				<section data-testid="first-builder">
					<FilterBuilder
						fields={FIELDS}
						getOperators={() => OPERATORS}
						value={firstValue()}
						onValueChange={onFirstChange}
					/>
				</section>
				<section data-testid="second-builder">
					<FilterBuilder
						fields={FIELDS}
						getOperators={() => OPERATORS}
						value={secondValue()}
						onValueChange={onSecondChange}
					/>
				</section>
			</div>
		))

		const first = within(screen.getByTestId('first-builder'))
		const second = within(screen.getByTestId('second-builder'))

		fireEvent.pointerDown(first.getAllByLabelText('Drag to reorder')[0], { button: 0 })

		expect(first.getByText('Drop into this group')).toBeInTheDocument()
		expect(second.queryByText('Drop into this group')).not.toBeInTheDocument()

		fireEvent.pointerUp(document)

		expect(first.queryByText('Drop into this group')).not.toBeInTheDocument()
		expect(onFirstChange).not.toHaveBeenCalled()
		expect(onSecondChange).not.toHaveBeenCalled()
		expect(firstValue().items).toHaveLength(2)
		expect(secondValue().items).toHaveLength(2)
	})
})
