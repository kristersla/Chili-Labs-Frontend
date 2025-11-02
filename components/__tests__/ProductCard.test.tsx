
import { render, screen } from '@testing-library/react'
import ProductCard from '../ProductCard'

const product = {
  id: 1,
  title: 'Test Product',
  price: 99,
  category: 'gadgets',
  description: 'desc',
  thumbnail: 'https://dummyimage.com/600x400/000/fff'
}

describe('ProductCard', () => {
  it('renders title, price, and category', () => {
    render(<ProductCard p={product as any} />)
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('$99')).toBeInTheDocument()
    expect(screen.getByText('gadgets')).toBeInTheDocument()
  })
})
