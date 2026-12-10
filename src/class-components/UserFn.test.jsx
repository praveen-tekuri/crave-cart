import { fireEvent, render, screen } from '@testing-library/react'
import UserFn from './UserFn'

describe('UserFn', () => {
  it('renders the user details and increments both counters', () => {
    render(<UserFn name="Ada" location="London" />)

    expect(screen.getByText('Name: Ada')).toBeInTheDocument()
    expect(screen.getByText('Location: London')).toBeInTheDocument()
    expect(screen.getByText('Count1: 0')).toBeInTheDocument()
    expect(screen.getByText('Count2: 0')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Increment' }))

    expect(screen.getByText('Count1: 1')).toBeInTheDocument()
    expect(screen.getByText('Count2: 1')).toBeInTheDocument()
  })
})
