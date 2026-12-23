import type { Metadata } from 'next'
import Storefront from './Storefront'
import './storefront-motion.css'

export const metadata: Metadata = {
  title: 'Rep Central',
  description: 'Browse streetwear and designer brands at Rep Central.',
}

export default function HomePage() {
  return <Storefront />
}
