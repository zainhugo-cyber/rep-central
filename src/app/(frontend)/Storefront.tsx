'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const artworkSizes: Record<string, [number, number]> = {
  'header-clean.webp': [2508, 238],
  'hero-clean.webp': [2508, 652],
  'mobile-hero-clean.webp': [838, 652],
  'nav-logo.webp': [539, 317],
  'logo.png': [1672, 941],
  'catalog-0.webp': [1200, 1200],
  'canada-goose-angle.webp': [1200, 1200],
  'canada-goose-lining.webp': [1200, 1200],
  'canada-goose-patch.webp': [1200, 1200],
  'canada-goose-back.webp': [1200, 1200],
  'lv-damier-front.webp': [1600, 1600],
  'lv-damier-angle.webp': [1600, 1600],
  'lv-damier-hood.webp': [1600, 1600],
  'lv-damier-open.webp': [1600, 1600],
  'lv-damier-chest.webp': [1600, 1600],
  'lv-damier-back.webp': [1600, 1600],
  'moncler-front.webp': [1600, 1600],
  'moncler-open-collar.webp': [300, 300],
  'moncler-sleeve.webp': [1600, 1600],
  'moncler-full-zip.webp': [1600, 1600],
  'dior-front.webp': [1500, 1500],
  'dior-chest.webp': [1500, 1500],
  'dior-collar.webp': [1500, 1500],
  'dior-angle.webp': [1500, 1500],
  'dior-sleeve.webp': [1500, 1500],
  'dior-zipper.webp': [1500, 1500],
  'aubrac-front.webp': [1600, 1600],
  'aubrac-hood-fastened.webp': [1600, 1600],
  'aubrac-hood-detail.webp': [1600, 1600],
  'aubrac-back.webp': [1600, 1600],
  'aubrac-logo.webp': [1600, 1600],
  'ontake-front.webp': [1600, 1600],
  'ontake-chest.webp': [1600, 1600],
  'ontake-angle.webp': [1600, 1600],
  'ontake-back.webp': [1600, 1600],
  'palm-tib-front.webp': [1600, 1600],
  'palm-tib-chest.webp': [1600, 1600],
  'palm-tib-angle.webp': [1600, 1600],
  'palm-tib-badge.webp': [1600, 1600],
  'genichi-front.webp': [1600, 1600],
  'genichi-front-detail.webp': [1600, 1600],
  'genichi-hood.webp': [1600, 1600],
  'genichi-angle.webp': [1600, 1600],
  'genichi-zip.webp': [1600, 1600],
  'genichi-badge.webp': [1600, 1600],
  'kuiper-front.webp': [1400, 1400],
  'kuiper-collar.webp': [1400, 1400],
  'kuiper-angle.webp': [1400, 1400],
  'kuiper-back.webp': [1400, 1400],
  'amak-front.webp': [1600, 1600],
  'amak-hood.webp': [1600, 1600],
  'amak-lettering.webp': [1280, 1280],
  'amak-back.webp': [1600, 1600],
  'amak-badge.webp': [1280, 1280],
  'tibb-front.webp': [1600, 1600],
  'tibb-angle.webp': [1600, 1600],
  'tibb-open.webp': [1600, 1600],
  'tibb-chest.webp': [1600, 1600],
  'tibb-green-front.webp': [1600, 1600],
  'tibb-green-angle.webp': [1600, 1600],
  'tibb-green-chest.webp': [1600, 1600],
  'tibb-green-back.webp': [1600, 1600],
  'tibb-green-badge.webp': [1600, 1600],
  'tibb-green-black-front.webp': [1400, 1400],
  'tibb-green-black-back.webp': [1400, 1400],
  'tibb-green-black-angle.webp': [1400, 1400],
  'tibb-green-black-detail.webp': [1400, 1400],
  'tibb-green-black-side.webp': [1400, 1400],
  'agneaux-front.webp': [1600, 1600],
  'agneaux-hood.webp': [1600, 1600],
  'agneaux-side.webp': [1600, 1600],
  'agneaux-badge.webp': [1600, 1600],
}
const products = ['Canada Goose puffer jacket', 'Louis Vuitton blue Damier Spread windbreaker', 'Moncler black puffer jacket', 'Dior silver puffer jacket', 'Moncler Aubrac navy blue down puffer jacket', 'Moncler Ontake green men’s down puffer gilet', 'Moncler Palm Angels Tib black and red men’s puffer gilet', 'Moncler Genichi black men’s down puffer gilet — Large', 'Moncler Genius 1017 ALYX 9SM Kuiper black men’s down gilet', 'Moncler Amak red men’s gilet — Medium', 'Moncler Tibb black men’s down puffer gilet', 'Moncler Tibb green men’s down puffer gilet', 'Moncler Tibb green and black men’s down puffer gilet', 'Moncler Agneaux black and red men’s down puffer gilet']
const productCovers = ['catalog-0.webp', 'lv-damier-front.webp', 'moncler-front.webp', 'dior-front.webp', 'aubrac-front.webp', 'ontake-front.webp', 'palm-tib-front.webp', 'genichi-front.webp', 'kuiper-front.webp', 'amak-front.webp', 'tibb-front.webp', 'tibb-green-front.webp', 'tibb-green-black-front.webp', 'agneaux-front.webp']
const productCover = (index: number) => productCovers[index]
const previewPrices = [32500, 6400, 3200, 9800, 18500, 12500, 12500, 12500, 12500, 12500, 12500, 12500, 12500, 12500]
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const formatPrice = (cents: number) => money.format(cents / 100)
const paymentMethods = [
  { name: 'Credit or debit card', description: 'Preview a card payment without entering card details.', code: 'CARD' },
  { name: 'PayPal', description: 'Preview a wallet payment without signing in.', code: 'PP' },
  { name: 'Apple Pay', description: 'Preview a wallet payment without connecting a device.', code: 'PAY' },
]
const shippingOptions = [
  { name: 'Standard', timing: '3–5 business days', cost: 695 },
  { name: 'Express', timing: '1–2 business days', cost: 1495 },
]
const productLabels = [
  ['Canada Goose', 'Black Puffer Jacket'],
  ['Louis Vuitton', 'Blue Damier Spread Windbreaker'],
  ['Moncler', 'Black Puffer Jacket'],
  ['Dior', 'Silver Puffer Jacket'],
  ['Moncler', 'Aubrac Navy Blue Down Puffer Jacket'],
  ['Moncler', 'Ontake Green Down Puffer Gilet'],
  ['Moncler × Palm Angels', 'Tib Black and Red Puffer Gilet'],
  ['Moncler', 'Genichi Black Down Puffer Gilet — Large'],
  ['Moncler Genius × 1017 ALYX 9SM', 'Kuiper Black Down Gilet'],
  ['Moncler', 'Amak Red Gilet — Medium'],
  ['Moncler', 'Tibb Black Down Puffer Gilet'],
  ['Moncler', 'Tibb Green Down Puffer Gilet'],
  ['Moncler', 'Tibb Green and Black Down Puffer Gilet'],
  ['Moncler', 'Agneaux Black and Red Down Puffer Gilet'],
]
const productDetails = [
  { color: 'Black', style: 'Hooded puffer', description: 'A black puffer with broad quilted panels, a tall zip front, and a round sleeve patch that adds a small pop of color. Its substantial silhouette works best over a simple hoodie or crewneck.' },
  { color: 'Blue', style: 'Hooded windbreaker', description: 'A blue Louis Vuitton windbreaker in size Medium. The white LV Damier Spread monogram is dense across the hood and shoulders and scatters toward the hem. A full front zip and ribbed cuffs complete the jacket.' },
  { color: 'Black', style: 'Hooded puffer', description: 'A glossy black Moncler puffer with horizontal quilting, a high hood, and a zip front. A diagonal chest pocket and tonal Moncler lettering along the sleeve stand out against the shiny finish.' },
  { color: 'Silver', style: 'Stand-collar puffer', description: 'A silver Dior puffer with an allover tonal monogram, horizontal quilting, and a high stand collar. A metal front zip and dark Dior sleeve patch contrast with the light fabric.' },
  { color: 'Navy blue', style: 'Men’s hooded down puffer', description: 'The Moncler Aubrac pairs a matte navy blue quilted body with a glossy padded hood. A snap-front placket and tonal Moncler lettering across the chest finish the jacket.' },
  { color: 'Green', style: 'Men’s down puffer vest', description: 'The Moncler Ontake is an olive-green quilted gilet with a padded stand collar, a zip and snap front, and two front pockets. A Moncler patch sits on the chest, with a tonal logo across the back.' },
  { color: 'Black and red', style: 'Men’s quilted puffer vest', description: 'The Moncler × Palm Angels Tib features glossy black and red quilted panels, a padded stand collar, and two zip pockets. White Palm Angels lettering sits across from the Moncler chest badge.' },
  { color: 'Black', style: 'Men’s hooded down puffer vest', description: 'This size Large Moncler Genichi pairs glossy black quilting with a matte chest panel and two snap-flap pockets. White Moncler lettering runs across the hood, and a stitched badge sits on the chest.' },
  { color: 'Black', style: 'Men’s stand-collar down vest', description: 'The Moncler Genius × 1017 ALYX 9SM Kuiper has a glossy black finish, broad quilted panels, and a tall padded collar. Silver-tone snaps run down the front.' },
  { color: 'Red', style: 'Men’s hooded quilted vest', description: 'This size Medium Moncler Amak features red horizontal quilting, black trim, and a contrasting black hood. Oversized Moncler lettering runs alongside the front zip, with a black badge high on the back.' },
  { color: 'Black', style: 'Men’s stand-collar down vest', description: 'The Moncler Tibb has glossy black horizontal quilting, a padded stand collar, and two zip pockets. A snap placket covers the front zip, and the Moncler badge sits on the chest.' },
  { color: 'Green', style: 'Men’s stand-collar down vest', description: 'This Moncler Tibb pairs glossy green horizontal quilting with a padded stand collar, a snap-front placket, and two zip pockets. A stitched Moncler badge sits on the chest.' },
  { color: 'Green and black', style: 'Men’s stand-collar down vest', description: 'This Moncler Tibb has a glossy green forest print on black quilting, with solid black shoulder panels. A padded stand collar, snap-front placket, two zip pockets, and a gold-tone Moncler chest badge finish the vest.' },
  { color: 'Black with red trim', style: 'Men’s hooded down puffer vest', description: 'The Moncler Agneaux pairs glossy black quilting with a padded hood edged in red and detailed with black Moncler lettering. It has a zip front, two long zip pockets, and a stitched Moncler badge high on the back.' },
]
const benefits = ['fast shipping', 'secure payments', 'resell with ease', 'join the rep community']
const benefitIcons = [
  'M2 5h12v12H6 M14 9h4l4 4v4h-3 M14 17h1 M2 9h6 M1 12h4 M3 15h3 M10 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M19 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  'M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6l9-4Z M8 12l3 3 5-6',
  'M21 4v5h-5 M3 20v-5h5 M21 9A9 9 0 0 0 4 7 M3 15a9 9 0 0 0 17 2',
  'M7 22v-3a5 5 0 0 1 10 0v3H7Z M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M5 20H2v-3a4 4 0 0 1 4-4 M19 20h3v-3a4 4 0 0 0-4-4 M5 5a3 3 0 0 0 0 6 M19 5a3 3 0 0 1 0 6',
]
const navigation = ['Home', 'Shop', 'About', 'Contact'] as const
type Page = typeof navigation[number]
const route = (page: Page) => `#/${page === 'Home' ? '' : page.toLowerCase().replaceAll(' ', '-')}`
const currentPage = () => navigation.find(page => route(page) === window.location.hash) ?? 'Home'
const productCategories = ['Jackets', 'Jackets', 'Jackets', 'Jackets', 'Jackets', 'Gilets', 'Gilets', 'Gilets', 'Gilets', 'Gilets', 'Gilets', 'Gilets', 'Gilets', 'Gilets'] as const
const categories = [...new Set(productCategories)]
const collections = [
  { name: 'Jackets', description: 'Quilted outerwear for colder days.', image: 4 },
] as const
const questions = [
  ['How do I find a specific item?', 'Open Shop to search by brand or product name, or select Jackets in the category filter.'],
  ['Can I buy items in this preview?', 'You can add products to your bag and try a demo checkout. The prices and product images are illustrative, and no payment is processed.'],
]
const steps = [
  ['Buy', 'Browse jackets from the brands featured on Rep Central.'],
  ['Resell', 'Describe what you have, its condition, and what you’d ask for it.'],
  ['Repeat', 'Give a piece you no longer wear another chance to be worn.'],
]
const announcements = ['buy • resell • repeat', 'designer brands.', 'resell made easy.']
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#87c6fa]'
const primary = `rep-primary inline-flex min-h-11 items-center justify-center rounded-full bg-[#87c6fa] px-5 font-semibold text-black ${focus}`
const secondary = `rep-secondary inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 px-4 text-sm font-semibold hover:border-[#87c6fa] hover:text-[#87c6fa] ${focus}`
const field = `mt-2 block min-h-11 w-full rounded-lg border border-white/30 bg-[#111] px-3 py-2 text-white ${focus}`
const headerActions = [
  { name: 'Search', path: 'M15.75 15.75 21 21M17.5 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z' },
  { name: 'Account', path: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2Z' },
  { name: 'Bag', path: 'M5 8h14l2 11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2L5 8Zm4 2V6a3 3 0 0 1 6 0v4' },
]

function HeaderActions({ count, onOpen, className = '' }: { count: number; onOpen: (name: string) => void; className?: string }) {
  return <div className={`flex items-center ${className}`}>
    {headerActions.map(({ name, path }) => <button key={name} type="button"
      aria-label={name === 'Bag' ? `Bag, ${count} ${count === 1 ? 'item' : 'items'}` : name}
      aria-haspopup="dialog" title={name} onClick={() => onOpen(name)} data-action={name}
      className={`rep-icon relative grid size-11 shrink-0 place-items-center rounded-lg text-white hover:bg-white/10 hover:text-[#87c6fa] lg:w-[max(44px,3.72vw)] ${focus}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-7 lg:size-[clamp(28px,1.95vw,40px)]">
        <path d={path} />
      </svg>
      {name === 'Bag' && count > 0 && <span key={count} aria-hidden="true" className="rep-pop absolute top-0 right-0 grid min-h-5 min-w-5 place-items-center rounded-full bg-[#87c6fa] px-1 text-xs font-bold text-black">{count}</span>}
    </button>)}
  </div>
}

function ShopBackdrop() {
  return <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 -z-10 h-full w-full select-none">
    <defs>
      <pattern id="shop-brand-print" width="620" height="332" patternUnits="userSpaceOnUse" x="12" y="0">
        <g fill="#343434">
          <path transform="translate(223 42) rotate(-12)" d="M12 8C-8 30 0 48 19 44c8-2 16-6 27-12L112 0 34 23C18 28 8 28 12 8Z" />
          <g transform="translate(434 47) rotate(12)" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="19" letterSpacing="-.8">
            <text x="0" y="18">THE</text>
            <text x="0" y="36">NORTH</text>
            <text x="0" y="54">FACE</text>
            <path d="M65 2a52 52 0 0 1 52 52h-13A39 39 0 0 0 65 15Zm0 18a34 34 0 0 1 34 34H88a23 23 0 0 0-23-23Zm0 16a18 18 0 0 1 18 18H65Z" />
          </g>
          <g transform="translate(29 120) rotate(-13)" fontFamily="Georgia, serif" fontWeight="700" fontStyle="italic" fontSize="66">
            <text x="0" y="53">L</text>
            <text x="18" y="42">V</text>
          </g>
          <g transform="translate(312 163) rotate(10)" fontFamily="Georgia, serif" textAnchor="middle">
            <text fontSize="31" fontWeight="700" letterSpacing="2">POLO</text>
            <text y="19" fontSize="12" fontWeight="700" letterSpacing="1">RALPH LAUREN</text>
          </g>
          <g transform="translate(132 272) rotate(-10)" textAnchor="middle" fontFamily="Georgia, serif">
            <text fontSize="24" letterSpacing="1">BALENCIAGA</text>
            <path d="M-74 8H74" stroke="#343434" strokeWidth="1" />
          </g>
          <g transform="translate(465 258) rotate(-14)" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700">
            <text fontSize="30" letterSpacing="3">GUCCI</text>
          </g>
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#shop-brand-print)" />
  </svg>
}

function Artwork({ name, alt, className = '', lazy = false }: { name: string; alt: string; className?: string; lazy?: boolean }) {
  const [failed, setFailed] = useState(false)
  const size = artworkSizes[name]
  return failed || !size
    ? <div className={`grid min-h-16 place-items-center bg-[#111] text-white ${className}`}>{alt || 'Rep Central'}</div>
    : <Image className={`block w-full ${className}`} src={`/rep-art/${name}`} width={size[0]} height={size[1]} alt={alt} loading={lazy ? 'lazy' : 'eager'} onError={() => setFailed(true)} />
}

function ProductGallery({ index }: { index: number }) {
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const main = productCover(index)
  const imageClass = 'mx-auto h-48 bg-[#171717] object-contain sm:h-72'
  const photos = index === 13 ? [
    { name: main, label: 'Full front view with red hood trim' },
    { name: 'agneaux-hood.webp', label: 'Close-up of the Moncler lettering around the hood' },
    { name: 'agneaux-side.webp', label: 'Side view of the glossy quilting and zip pocket' },
    { name: 'agneaux-badge.webp', label: 'Back view of the hood and stitched Moncler badge' },
  ] : index === 12 ? [
    { name: main, label: 'Full front view of the green and black gilet' },
    { name: 'tibb-green-black-back.webp', label: 'Full back view of the quilted forest print' },
    { name: 'tibb-green-black-angle.webp', label: 'Angled front view of the snap placket and zip pockets' },
    { name: 'tibb-green-black-detail.webp', label: 'Close-up of the collar, chest badge, and pocket zipper' },
    { name: 'tibb-green-black-side.webp', label: 'Alternate angled view of the black shoulder panels' },
  ] : index === 11 ? [
    { name: main, label: 'Full front view of the green gilet' },
    { name: 'tibb-green-angle.webp', label: 'Angled view of the quilting and zip pockets' },
    { name: 'tibb-green-chest.webp', label: 'Stand collar and snap placket detail' },
    { name: 'tibb-green-back.webp', label: 'Full back view of the horizontal quilting' },
    { name: 'tibb-green-badge.webp', label: 'Close-up of the stitched Moncler badge' },
  ] : index === 10 ? [
    { name: main, label: 'Full front view with collar fastened' },
    { name: 'tibb-angle.webp', label: 'Angled view of the glossy quilting and zip pockets' },
    { name: 'tibb-open.webp', label: 'Front view with collar open and inner label visible' },
    { name: 'tibb-chest.webp', label: 'Padded collar, snap placket, and chest badge close-up' },
  ] : index === 9 ? [
    { name: main, label: 'Full front view with stand collar' },
    { name: 'amak-hood.webp', label: 'Front view with black hood up' },
    { name: 'amak-lettering.webp', label: 'Moncler lettering and front zip close-up' },
    { name: 'amak-back.webp', label: 'Full back view' },
    { name: 'amak-badge.webp', label: 'Black Moncler back badge close-up' },
  ] : index === 8 ? [
    { name: main, label: 'Full front view' },
    { name: 'kuiper-collar.webp', label: 'Padded collar and snap closure close-up' },
    { name: 'kuiper-angle.webp', label: 'Angled view of the glossy quilting' },
    { name: 'kuiper-back.webp', label: 'Full back view' },
  ] : index === 7 ? [
    { name: main, label: 'Full front view with hood up' },
    { name: 'genichi-angle.webp', label: 'Angled view of the quilting and flap pockets' },
    { name: 'genichi-front-detail.webp', label: 'Straight-on view of the hood and front pockets' },
    { name: 'genichi-hood.webp', label: 'Hood lettering and chest detail' },
    { name: 'genichi-zip.webp', label: 'Two-way zip pulls close-up' },
    { name: 'genichi-badge.webp', label: 'Embroidered Moncler chest badge close-up' },
  ] : index === 6 ? [
    { name: main, label: 'Full front view' },
    { name: 'palm-tib-chest.webp', label: 'Stand collar and chest logos' },
    { name: 'palm-tib-angle.webp', label: 'Angled view of the quilted panels and zip pockets' },
    { name: 'palm-tib-badge.webp', label: 'Moncler chest badge close-up' },
  ] : index === 5 ? [
    { name: main, label: 'Full front view' },
    { name: 'ontake-chest.webp', label: 'Stand collar and chest patch' },
    { name: 'ontake-angle.webp', label: 'Angled view of the quilting and zip' },
    { name: 'ontake-back.webp', label: 'Back view with tonal Moncler logo' },
  ] : index === 4 ? [
    { name: main, label: 'Front view with hood open' },
    { name: 'aubrac-hood-fastened.webp', label: 'Front view with hood fastened' },
    { name: 'aubrac-hood-detail.webp', label: 'Glossy hood and chest detail' },
    { name: 'aubrac-back.webp', label: 'Back view' },
    { name: 'aubrac-logo.webp', label: 'Tonal Moncler lettering close-up' },
  ] : index === 3 ? [
    { name: main, label: 'Front view' },
    { name: 'dior-angle.webp', label: 'Angled view' },
    { name: 'dior-chest.webp', label: 'Chest quilting and monogram' },
    { name: 'dior-collar.webp', label: 'Stand collar close-up' },
    { name: 'dior-sleeve.webp', label: 'Dior sleeve patch' },
    { name: 'dior-zipper.webp', label: 'Hem and zipper pull' },
  ] : index === 2 ? [
    { name: main, label: 'Front view' },
    { name: 'moncler-open-collar.webp', label: 'Open collar and inner label' },
    { name: 'moncler-sleeve.webp', label: 'Sleeve lettering and zipper detail' },
    { name: 'moncler-full-zip.webp', label: 'Fully zipped front view' },
  ] : index === 1 ? [
    { name: main, label: 'Full front view' },
    { name: 'lv-damier-open.webp', label: 'Front view with collar open' },
    { name: 'lv-damier-angle.webp', label: 'Angled monogram detail' },
    { name: 'lv-damier-hood.webp', label: 'Hood and zipper close-up' },
    { name: 'lv-damier-chest.webp', label: 'Chest pattern and pockets' },
    { name: 'lv-damier-back.webp', label: 'Back hood and monogram detail' },
  ] : [
    { name: main, label: 'Front view' },
    { name: 'canada-goose-angle.webp', label: 'Angled view' },
    { name: 'canada-goose-lining.webp', label: 'Hood and lining' },
    { name: 'canada-goose-patch.webp', label: 'Sleeve patch' },
    { name: 'canada-goose-back.webp', label: 'Back view' },
  ]
  const go = (next: number) => {
    const element = track.current
    if (!element) return
    const page = (next + photos.length) % photos.length
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollTo({ left: element.clientWidth * page, behavior: reduce ? 'instant' : 'smooth' })
  }
  const arrow = `absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-[#141414] text-xl text-white hover:text-[#87c6fa] ${focus}`
  return <figure className="min-w-0" aria-label={`${products[index]} photo gallery`}>
    <div className="relative">
      <div ref={track} tabIndex={0} aria-label="Product photos. Use left and right arrow keys."
        onScroll={event => { const el = event.currentTarget; if (el.clientWidth) setActive(Math.min(photos.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth)))) }}
        onKeyDown={event => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          go(active + (event.key === 'ArrowRight' ? 1 : -1))
        }}
        className={`flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-xl border border-white/15 [scrollbar-width:none] ${focus}`}>
        {photos.map(({ name, label }) => <div className="w-full shrink-0 snap-start" key={name}>
          <Artwork name={name} alt={label} className={imageClass} />
        </div>)}
      </div>
      <button type="button" aria-label="Previous photo" onClick={() => go(active - 1)} className={`${arrow} left-2`}>‹</button>
      <button type="button" aria-label="Next photo" onClick={() => go(active + 1)} className={`${arrow} right-2`}>›</button>
    </div>
    <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <span className="text-sm text-[#c5c5c5]" aria-live="polite">{active + 1} / {photos.length} · {photos[active].label}</span>
      <span className="flex flex-wrap gap-2">
        {photos.map(({ name, label }, i) => <button type="button" key={name} aria-label={`Show ${label.toLowerCase()}`} aria-pressed={i === active}
          onClick={() => go(i)} className={`size-11 overflow-hidden rounded-lg border-2 ${i === active ? 'border-[#87c6fa]' : 'border-white/20'} ${focus}`}>
          <Artwork name={name} alt="" className="size-full object-cover" />
        </button>)}
      </span>
    </figcaption>
  </figure>
}

function Hotspot({ label, box: [x, y, w, h], height, action, active, visible }: {
  label: string; box: number[]; height: number; action: () => void; active?: boolean; visible?: boolean
}) {
  return <button type="button" aria-label={label} aria-current={active ? 'page' : undefined} onClick={action}
    className={`absolute min-h-11 min-w-11 cursor-pointer rounded-sm ${focus} ${visible ? 'text-[clamp(14px,0.96vw,19px)] font-medium whitespace-nowrap hover:text-[#87c6fa]' : ''} ${active ? 'text-[#87c6fa] underline decoration-2 underline-offset-8' : ''}`}
    style={{ left: `${(x + w / 2) / 16.72}%`, top: `${(y + h / 2) / height * 100}%`, width: `${w / 16.72}%`, height: `${h / height * 100}%`, transform: 'translate(-50%, -50%)' }}>{visible && label}</button>
}

function ProductCard({ index, action }: { index: number; action: () => void }) {
  const [brand, title] = productLabels[index]
  return <button onClick={action} className={`rep-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#141414] text-left hover:border-[#87c6fa] ${focus}`}>
    <Artwork name={productCover(index)} alt="" className="aspect-[2/3] bg-[#171717] object-contain" />
    <span className="flex w-full flex-1 flex-col border-t border-white/10 p-3 sm:p-4">
      <span className="text-sm font-semibold text-[#87c6fa]">{brand}</span>
      <span className="mt-1 mb-3 text-base leading-snug font-bold text-white sm:text-lg">{title}</span>
      <span className="mt-auto text-sm text-[#c5c5c5] group-hover:text-white">View item <span className="rep-arrow" aria-hidden="true">→</span></span>
    </span>
  </button>
}

function QuantityControl({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  const control = `size-11 shrink-0 rounded-lg text-xl hover:bg-white/10 disabled:cursor-not-allowed disabled:text-[#878787] disabled:hover:bg-transparent ${focus}`
  return <div role="group" aria-label={label} className="inline-flex items-center rounded-xl border border-white/25">
    <button type="button" className={control} aria-label={`Decrease ${label.toLowerCase()}`} onClick={() => onChange(value - 1)} disabled={value <= 1}>−</button>
    <output aria-label={label} className="min-w-8 text-center text-sm font-semibold tabular-nums"><span key={value} className="rep-pop inline-block">{value}</span></output>
    <button type="button" className={control} aria-label={`Increase ${label.toLowerCase()}`} onClick={() => onChange(value + 1)} disabled={value >= 99}>+</button>
  </div>
}

function OrderTotals({ subtotal, delivery }: { subtotal: number; delivery?: number }) {
  return <dl className="mt-4 space-y-3 text-sm tabular-nums">
    <div className="flex justify-between gap-3"><dt className="text-[#ccc]">Items subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
    <div className="flex justify-between gap-3"><dt className="text-[#ccc]">Delivery</dt><dd>{delivery === undefined ? 'Choose at checkout' : formatPrice(delivery)}</dd></div>
    <div className="flex justify-between gap-3 border-t border-white/15 pt-3 text-lg font-bold"><dt>{delivery === undefined ? 'Estimated total' : 'Demo total'}</dt><dd>{formatPrice(subtotal + (delivery ?? 0))}</dd></div>
  </dl>
}

function Steps({ heading: Heading = 'h2' }: { heading?: 'h2' | 'h3' }) {
  return <div className="mt-8 grid gap-4 sm:grid-cols-3">
    {steps.map(([title, description], index) => <article key={title} className="rounded-2xl border border-white/15 bg-[#141414] p-5">
      <span className="text-sm font-semibold text-[#87c6fa]">0{index + 1}</span>
      <Heading className="mt-2 text-xl font-bold">{title}</Heading>
      <p className="mt-2 text-sm leading-relaxed text-[#c5c5c5]">{description}</p>
    </article>)}
  </div>
}

function PreviewForm() {
  const [draft, setDraft] = useState<{ title: string; meta: string; body: string } | null>(null)
  return <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
    <form className="grid gap-4 rounded-2xl border border-white/15 bg-[#141414] p-5 sm:p-7" onSubmit={event => {
      event.preventDefault()
      const values = new FormData(event.currentTarget)
      setDraft({
        title: String(values.get('title')),
        meta: String(values.get('topic')),
        body: String(values.get('body')),
      })
    }} onReset={() => setDraft(null)}>
      <label className="text-sm font-medium">Your name<input name="title" className={field} required maxLength={100} /></label>
      <label className="text-sm font-medium">Topic<select name="topic" className={field}><option>Shopping</option><option>General question</option></select></label>
      <label className="text-sm font-medium">Message<textarea name="body" className={field} rows={4} required maxLength={1500} /></label>
      <div className="flex flex-wrap gap-3">
        <button className={primary}>Preview message</button>
        <button type="reset" className={`min-h-11 px-3 text-sm ${focus}`}>Clear</button>
      </div>
    </form>
    <aside aria-live="polite" className="min-w-0 rounded-2xl border border-white/15 bg-[#141414] p-5 sm:p-7">
      <h2 className="text-xl font-bold">Message preview</h2>
      {draft ? <>
        <p className="mt-4 font-semibold break-words">{draft.title}</p>
        <p className="mt-1 text-sm break-words text-[#87c6fa]">{draft.meta}</p>
        <p className="mt-3 text-sm wrap-anywhere whitespace-pre-wrap text-[#ddd]">{draft.body}</p>
        <p className="mt-4 text-sm text-[#c5c5c5]">Nothing was sent.</p>
      </> : <p className="mt-3 text-sm text-[#c5c5c5]">Fill out the form to see your draft here.</p>}
    </aside>
  </div>
}

const addressFields = [
  { name: 'recipient', label: 'Full name', autoComplete: 'name', wide: true, optional: false },
  { name: 'street', label: 'Street address', autoComplete: 'address-line1', wide: true, optional: false },
  { name: 'unit', label: 'Apartment, suite, or unit (optional)', autoComplete: 'address-line2', wide: true, optional: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2', wide: false, optional: false },
  { name: 'region', label: 'State, province, or region (if applicable)', autoComplete: 'address-level1', wide: false, optional: true },
  { name: 'postal', label: 'ZIP or postal code (if applicable)', autoComplete: 'postal-code', wide: false, optional: true },
  { name: 'country', label: 'Country', autoComplete: 'country-name', wide: false, optional: false },
] as const

type ShippingAddress = Record<(typeof addressFields)[number]['name'], string>
const emptyAddress: ShippingAddress = { recipient: '', street: '', unit: '', city: '', region: '', postal: '', country: '' }

export default function Storefront() {
  const [page, setPage] = useState<Page>('Home')
  const [announcement, setAnnouncement] = useState(0)
  const [panel, setPanel] = useState('')
  const [query, setQuery] = useState('')
  const [catalogQuery, setCatalogQuery] = useState('')
  const [category, setCategory] = useState('All items')
  const [sort, setSort] = useState('Featured')
  const [selected, setSelected] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [bag, setBag] = useState(() => products.map(() => 0))
  const [removed, setRemoved] = useState<{ index: number; count: number } | null>(null)
  const [payment, setPayment] = useState(0)
  const [shipping, setShipping] = useState(0)
  const [address, setAddress] = useState(emptyAddress)
  const [receipt, setReceipt] = useState<{ amount: number; count: number; method: string; delivery: string; address: ShippingAddress } | null>(null)
  const [feedback, setFeedback] = useState('')
  const [bagPulse, setBagPulse] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const main = useRef<HTMLElement>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const panelHeading = useRef<HTMLHeadingElement>(null)
  const navigated = useRef(false)
  useEffect(() => {
    const update = () => { navigated.current = true; setPage(currentPage()) }
    if (currentPage() !== 'Home') update()
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    document.title = page === 'Home' ? 'Rep Central' : `${page} | Rep Central`
    if (navigated.current) {
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
  }, [page])
  useEffect(() => {
    if (!dialog.current?.open) return
    dialog.current.scrollTop = 0
    const target = panel === 'Search' ? searchInput.current : panelHeading.current
    target?.focus({ preventScroll: true })
  }, [panel, selected])
  const open = (name: string) => {
    setPanel(name)
    if (!dialog.current?.open) dialog.current?.showModal()
  }
  const nav = (name: Page) => {
    dialog.current?.close()
    if (name === page) {
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    } else window.location.hash = route(name)
  }
  const browse = () => nav('Shop')
  const browseCollection = (name: string) => {
    setCatalogQuery('')
    setCategory(name)
    setSort('Featured')
    browse()
  }
  const shift = (step: number) => setAnnouncement(i => (i + step + announcements.length) % announcements.length)
  const select = (i: number) => { setQuantity(1); setFeedback(''); setBagPulse(0); setSelected(i); open('Product') }
  const bagCount = bag.reduce((total, count) => total + count, 0)
  const subtotal = bag.reduce((total, count, index) => total + count * previewPrices[index], 0)
  const delivery = shippingOptions[shipping]
  const startCheckout = () => {
    if (!bagCount) return
    setShipping(0)
    setPayment(0)
    setRemoved(null)
    open('Checkout')
  }
  const placeDemoOrder = (form: HTMLFormElement) => {
    if (!bagCount) return
    const entries = new FormData(form)
    const shippingAddress = { ...emptyAddress }
    for (const { name } of addressFields) shippingAddress[name] = String(entries.get(name) ?? '').trim()
    setReceipt({ amount: subtotal + delivery.cost, count: bagCount, method: paymentMethods[payment].name, delivery: delivery.name, address: shippingAddress })
    setAddress(emptyAddress)
    setBag(products.map(() => 0))
    open('Order confirmation')
  }
  const setBagQuantity = (index: number, count: number) => setBag(items => items.map((value, i) => i === index ? count : value))
  const addToBag = () => {
    const added = Math.min(quantity, 99 - bag[selected])
    if (!added) {
      setBagPulse(0)
      setFeedback('You already have the maximum quantity of this item in your bag.')
      return
    }
    setBagQuantity(selected, bag[selected] + added)
    setBagPulse(value => value + 1)
    setFeedback(`Added ${added} to your bag. You now have ${bag[selected] + added} of this item in your bag.`)
  }
  const panelTitle = panel === 'Product' ? products[selected] : panel === 'Bag' ? 'Your bag' : panel === 'Checkout' ? 'Demo checkout' : panel === 'Order confirmation' ? 'Demo order complete' : panel
  const productDetail = productDetails[selected]
  const related = products.map((name, i) => ({ name, i }))
    .filter(({ i }) => i !== selected)
    .sort((a, b) => Number(productCategories[b.i] === productCategories[selected]) - Number(productCategories[a.i] === productCategories[selected]))
    .slice(0, 2)
  const matches = products.map((name, i) => ({ name, i })).filter(({ name, i }) =>
    name.toLowerCase().includes(catalogQuery.trim().toLowerCase()) && (category === 'All items' || category === productCategories[i]))
  if (sort === 'Name A–Z') matches.sort((a, b) => a.name.localeCompare(b.name))

  return <div className="store-motion min-h-screen bg-[#090909] text-white">
    <header>
      <div className="relative isolate hidden lg:block">
        <Artwork name="header-clean.webp" alt="" />
        <div className="absolute inset-x-[20%] top-0 grid h-[25%] place-items-center text-[clamp(14px,1vw,20px)] font-medium tracking-wider" aria-live="polite"><span key={announcement} className="rep-announcement">{announcements[announcement]}</span></div>
        <Hotspot label="Previous announcement" box={[15, 0, 45, 40]} height={159} action={() => shift(-1)} />
        <Hotspot label="Next announcement" box={[1612, 0, 45, 40]} height={159} action={() => shift(1)} />
        <nav aria-label="Main navigation">
          <button onClick={() => nav('Home')} className={`absolute top-[28.3%] left-[4.1%] grid h-[66%] w-[9.9%] place-items-center rounded-sm ${focus}`}>
            <Artwork name="nav-logo.webp" alt="Rep Central home" className="h-full min-h-0 object-contain" />
          </button>
          {navigation.map((name, i) => <Hotspot key={name} visible active={name === page} label={name} box={[[333, 436, 537, 650][i], 78, [69, 70, 77, 88][i], 48]} height={159} action={() => nav(name)} />)}
        </nav>
        <HeaderActions count={bagCount} onOpen={open} className="absolute top-[64%] right-[2.65%] -translate-y-1/2" />
      </div>
      <div className="lg:hidden">
        <div className="flex items-center justify-between border-b border-white/20 text-sm tracking-wider">
          <button className={`min-h-11 min-w-11 text-[#87c6fa] ${focus}`} aria-label="Previous announcement" onClick={() => shift(-1)}>‹</button>
          <span aria-live="polite"><span key={announcement} className="rep-announcement inline-block">{announcements[announcement]}</span></span>
          <button className={`min-h-11 min-w-11 text-[#87c6fa] ${focus}`} aria-label="Next announcement" onClick={() => shift(1)}>›</button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-2 px-4 py-2">
          <button onClick={() => nav('Home')} className={`grid aspect-[165/106] w-28 place-items-center ${focus}`}><Artwork name="nav-logo.webp" alt="Rep Central home" /></button>
          <HeaderActions count={bagCount} onOpen={open} className="gap-1" />
          <nav aria-label="Main navigation" className="flex w-full flex-wrap justify-between gap-x-2">
            {navigation.map(name => <button key={name} aria-current={name === page ? 'page' : undefined} className={`min-h-11 text-sm ${focus} ${name === page ? 'text-[#87c6fa] underline underline-offset-8' : ''}`} onClick={() => nav(name)}>{name}</button>)}
          </nav>
        </div>
      </div>
    </header>

    <main ref={main} tabIndex={-1} className={page === 'Shop' ? `relative isolate min-h-[85dvh] bg-[#101010] ${focus}` : focus}>
      {page === 'Shop' && <ShopBackdrop />}
      {page === 'Home' ? <>
      <section aria-label="Rep Central" className="relative hidden xl:block">
        <Artwork name="hero-clean.webp" alt="Rep Central" />
        <div className="absolute top-[33%] left-[5.25%] w-[26%]">
          <div aria-hidden="true" className="mb-[0.75vw] h-0.5 w-[7.3vw] bg-[#87c6fa]" />
          <h1 className="text-[2vw] leading-[1.04] font-extrabold tracking-tight">designer brands.<br />resell made <span className="text-[#87c6fa]">easy.</span></h1>
          <p className="mt-[0.45vw] text-[clamp(14px,1.12vw,23px)] leading-snug text-[#d2d2d2]">buy premium items, sell them on our platform and keep the cycle going.</p>
        </div>
        <div className="absolute inset-x-0 bottom-[1.8%] flex flex-col items-center gap-[0.55vw]">
          <p className="text-[clamp(14px,1.25vw,26px)] font-semibold tracking-[0.18em]">buy • resell • repeat</p>
          <button onClick={browse} className={`${primary} w-[11.25%] min-w-32 text-[clamp(14px,1.15vw,24px)] hover:bg-[#afdafa]`}>shop now →</button>
        </div>
      </section>
      <section aria-label="Rep Central" className="border-y border-white/15 bg-black xl:hidden">
        <div className="mx-auto max-w-[558px]">
          <div className="relative">
            <Artwork name="mobile-hero-clean.webp" alt="Rep Central" />
            <div className="relative -mt-[8%] flex flex-col items-center gap-2">
              <p className="text-sm font-semibold tracking-[0.14em]">buy • resell • repeat</p>
              <button onClick={browse} className={`${primary} text-sm`}>shop now →</button>
            </div>
          </div>
          <div className="px-5 pt-3 pb-6">
            <h1 className="text-2xl leading-tight font-bold">designer brands.<br />resell made <span className="text-[#87c6fa]">easy.</span></h1>
            <p className="mt-2 text-[#c5c5c5]">buy premium items, sell them on our platform and keep the cycle going.</p>
          </div>
        </div>
      </section>
      <ul className="grid grid-cols-2 border-y border-white/15 bg-[#0b0b0b] text-center lg:grid-cols-4 lg:px-[7.35%] lg:py-[1.4vw]">
        {benefits.map((item, i) => <li className="flex min-h-12 items-center justify-center gap-2 px-2 text-sm lg:min-h-9 lg:gap-[1.15vw] lg:border-r lg:border-white/60 lg:text-[clamp(14px,0.96vw,20px)] lg:last:border-r-0" key={item}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 lg:size-[1.75vw]"><path d={benefitIcons[i]} /></svg>{item}
        </li>)}
      </ul>
      <section aria-labelledby="popular-title" className="px-4 pt-5 pb-10 sm:px-[3.4%] sm:pt-7 sm:pb-14">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 lg:mb-[0.9vw]">
            <h2 id="popular-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">shop <span className="text-[#87c6fa]">popular</span> brands</h2>
            <button className={`min-h-11 text-sm font-medium text-[#87c6fa] hover:text-white lg:text-[clamp(14px,1vw,20px)] ${focus}`} onClick={() => browseCollection('All items')}>view all →</button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-[1.15vw]">
            {products.slice(0, 5).map((name, i) => <ProductCard key={name} index={i} action={() => select(i)} />)}
          </div>
      </section>
      <section aria-labelledby="collections-title" className="border-y border-white/10 bg-[#0e0e0e] px-4 py-10 sm:px-[3.4%] sm:py-16">
        <p className="text-sm font-semibold tracking-[0.15em] text-[#87c6fa] uppercase">Find your next piece</p>
        <h2 id="collections-title" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">shop by category</h2>
        <div className="mt-6 grid max-w-2xl gap-4">
          {collections.map(({ name, description, image }) => <button key={name} onClick={() => browseCollection(name)} className={`group grid min-h-44 grid-cols-[minmax(0,1fr)_38%] items-center overflow-hidden rounded-2xl border border-white/15 bg-[#171717] text-left hover:border-[#87c6fa] ${focus}`}>
            <span className="block p-4 lg:p-6">
              <span className="block text-xl font-bold sm:text-2xl">{name}</span>
              <span className="mt-2 block text-sm leading-relaxed text-[#c5c5c5]">{description}</span>
              <span className="mt-3 block text-sm font-semibold text-[#87c6fa] group-hover:text-white">Explore →</span>
            </span>
            <Artwork name={productCover(image)} alt="" lazy className="aspect-[4/5] max-h-52 object-contain" />
          </button>)}
        </div>
      </section>
      <section aria-labelledby="how-title" className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-20">
        <p className="text-sm font-semibold tracking-[0.15em] text-[#87c6fa] uppercase">How it works</p>
        <h2 id="how-title" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">buy. resell. repeat.</h2>
        <Steps heading="h3" />
      </section>
      <section aria-labelledby="faq-title" className="border-t border-white/10 bg-[#0e0e0e] px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="faq-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">good to know.</h2>
            <button onClick={() => nav('Contact')} className={`mt-2 min-h-11 text-sm font-semibold text-[#87c6fa] ${focus}`}>Contact Rep Central →</button>
          </div>
          <div className="divide-y divide-white/15 rounded-2xl border border-white/15 bg-[#141414] px-5">
            {questions.map(([question, answer]) => <details className="group" key={question}>
              <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-3 text-sm font-semibold marker:content-none [&::-webkit-details-marker]:hidden ${focus}`}>
                {question}<span aria-hidden="true" className="shrink-0 text-xl text-[#87c6fa] group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-[#c5c5c5]">{answer}</p>
            </details>)}
          </div>
        </div>
      </section>
      </> : <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
        <p className="text-sm font-semibold tracking-[0.2em] text-[#87c6fa] uppercase">Rep Central</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-6xl">{page}</h1>
        {page === 'Shop' && <>
          <p className="mt-3 text-[#c5c5c5]">Browse the pieces featured on Rep Central.</p>
          <div className="mt-7 grid gap-4 rounded-2xl border border-white/15 bg-[#141414] p-4 sm:grid-cols-[2fr_1fr_1fr]">
            <label className="text-sm">Search products<input className={field} type="search" placeholder="Search by brand or item" value={catalogQuery} onChange={event => setCatalogQuery(event.target.value)} /></label>
            <label className="text-sm">Category<select className={field} value={category} onChange={event => setCategory(event.target.value)}>{['All items', ...categories].map(item => <option key={item}>{item}</option>)}</select></label>
            <label className="text-sm">Sort by<select className={field} value={sort} onChange={event => setSort(event.target.value)}><option>Featured</option><option>Name A–Z</option></select></label>
          </div>
          <p className="my-4 text-sm text-[#c5c5c5]" role="status">{matches.length} {matches.length === 1 ? 'item' : 'items'}</p>
          {matches.length > 0 ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {matches.map(({ name, i }) => <ProductCard key={name} index={i} action={() => select(i)} />)}
          </div> : <div className="rounded-2xl border border-white/15 p-6">
            <p>No products match your filters.</p>
            <button className={`mt-3 min-h-11 text-[#87c6fa] ${focus}`} onClick={() => { setCatalogQuery(''); setCategory('All items'); setSort('Featured') }}>Clear filters</button>
          </div>}
        </>}
        {page === 'About' && <>
          <div className="mt-6 grid items-center gap-6 md:grid-cols-2">
            <Artwork name="logo.png" alt="Rep Central" className="rounded-2xl" />
            <div>
              <h2 className="text-2xl font-bold">Buy. Resell. Repeat.</h2>
              <p className="mt-3 max-w-lg leading-relaxed text-[#c5c5c5]">Rep Central brings shopping and reselling together. Discover pieces from familiar brands, then keep clothes in circulation by finding them a new home.</p>
              <button className={`mt-5 ${primary}`} onClick={browse}>Shop now →</button>
            </div>
          </div>
          <Steps />
        </>}
        {page === 'Contact' && <>
          <p className="mt-3 max-w-xl text-[#c5c5c5]">Have a question about Rep Central? Draft a message below. This preview doesn’t send messages.</p>
          <PreviewForm />
        </>}
        <button className={`mt-8 min-h-11 text-sm text-[#87c6fa] ${focus}`} onClick={() => nav('Home')}>← Back to home</button>
      </div>}
    </main>
    {page === 'Home' && <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-4 py-6 sm:px-[3.4%]">
      <div className="flex items-center gap-4">
        <Artwork name="nav-logo.webp" alt="Rep Central" lazy className="w-24!" />
        <p className="text-sm tracking-wide text-[#c5c5c5]">buy • resell • repeat</p>
      </div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4">
        {navigation.filter(name => name !== 'Home').map(name => <a key={name} href={route(name)} className={`inline-flex min-h-11 items-center text-sm hover:text-[#87c6fa] ${focus}`}>{name}</a>)}
        <button className={`min-h-11 text-sm font-semibold text-[#87c6fa] ${focus}`} onClick={() => nav('Home')}>Back to top ↑</button>
      </nav>
    </footer>}

    <dialog ref={dialog} onClose={() => {
      if (!dialog.current?.open) {
        setPanel('')
        setAddress(emptyAddress)
        setReceipt(null)
      }
    }} aria-labelledby="panel-title" className={`m-auto max-h-[90dvh] w-[calc(100%-2rem)] rounded-2xl border border-white/20 bg-[#141414] p-4 text-white backdrop:bg-black/75 sm:p-6 ${panel === 'Bag' || panel === 'Checkout' ? 'max-w-5xl' : panel === 'Product' ? 'max-w-3xl' : 'max-w-lg'}`}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 ref={panelHeading} id="panel-title" tabIndex={-1} className={`text-xl font-bold sm:text-2xl ${focus}`}><span key={panelTitle} className="rep-panel inline-block">{panelTitle}</span></h2>
        <button ref={closeButton} aria-label="Close" className={`min-h-11 min-w-11 shrink-0 rounded-full bg-white/10 text-xl ${focus}`} onClick={() => dialog.current?.close()}>×</button>
      </div>
      {panel === 'Search' && <>
        <label className="block text-sm">Find a product
          <input ref={searchInput} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products" className={`${field} mb-3`} />
        </label>
        <ul>{products.map((name, i) => name.toLowerCase().includes(query.trim().toLowerCase()) && <li key={name}><button className={`min-h-11 w-full border-b border-white/15 text-left ${focus}`} onClick={() => select(i)}>{name}</button></li>)}</ul>
        {!products.some(name => name.toLowerCase().includes(query.trim().toLowerCase())) && <p>No products found.</p>}
        <button className={`mt-4 ${primary}`} onClick={() => { setCatalogQuery(query); setCategory('All items'); browse() }}>View results in Shop →</button>
      </>}
      {panel === 'Product' && <>
        <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <ProductGallery key={selected} index={selected} />
          <div>
            <p className="text-sm font-semibold text-[#87c6fa]">{productLabels[selected][0]} · {productCategories[selected]}</p>
            <p className="mt-2 text-xl font-bold tabular-nums">{formatPrice(previewPrices[selected])} <span className="text-sm font-normal text-[#c5c5c5]">Sample price</span></p>
            <p className="mt-2 leading-relaxed text-[#ddd]">{productDetail.description}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-white/15 p-3 text-sm">
              <div><dt className="text-[#c5c5c5]">Color</dt><dd className="mt-1 font-semibold">{productDetail.color}</dd></div>
              <div><dt className="text-[#c5c5c5]">Style</dt><dd className="mt-1 font-semibold">{productDetail.style}</dd></div>
            </dl>
            <p className="mt-4 mb-2 text-sm font-semibold">Quantity</p>
            <div className="flex flex-wrap items-center gap-3">
              <QuantityControl label="Quantity to add" value={quantity} onChange={setQuantity} />
              <button type="button" className={`relative isolate ${primary}`} onClick={addToBag}>
                {bagPulse > 0 && <span key={bagPulse} aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <span className="absolute inset-0 overflow-hidden rounded-full"><span className="rep-bag-sweep absolute inset-0" /></span>
                  <span className="rep-bag-ring absolute inset-0 rounded-full border-2 border-[#87c6fa] motion-reduce:hidden" />
                  <span className="rep-bag-ring rep-bag-ring-echo absolute inset-0 rounded-full border border-[#d5eeff] motion-reduce:hidden" />
                  <svg viewBox="0 0 240 144" className="absolute top-1/2 left-1/2 h-36 w-60 max-w-none -translate-1/2 overflow-visible motion-reduce:hidden">
                    {Array.from({ length: 16 }, (_, i) => <g key={i} transform={`translate(120 72) rotate(${i * 22.5})`}>
                      <rect className="rep-bag-spark" x="23" y="-1.5" rx="1.5" width={i % 2 === 0 ? 13 : 6} height="3" fill={i % 3 === 0 ? '#e4f4ff' : '#87c6fa'} />
                    </g>)}
                  </svg>
                </span>}
                <span className="relative">Add to bag</span>
              </button>
            </div>
            <p role="status" className="mt-3 flex items-start gap-2 text-sm text-[#b8dbfa]">
              {bagPulse > 0 && <span key={bagPulse} aria-hidden="true" className="rep-bag-check grid size-6 shrink-0 place-items-center rounded-full bg-[#87c6fa] text-[#101820]">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="m4 10 4 4 8-8" /></svg>
              </span>}
              <span key={bagPulse} className={bagPulse > 0 ? 'rep-panel pt-0.5' : undefined}>{feedback}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {bagCount > 0 && <button className={secondary} onClick={() => open('Bag')}>View bag ({bagCount}) →</button>}
              <button className={`min-h-11 rounded-sm px-2 text-sm text-[#c5c5c5] hover:text-white ${focus}`} onClick={() => dialog.current?.close()}>Keep browsing</button>
            </div>
          </div>
        </div>
        <div className="mt-5 border-t border-white/15 pt-4">
          <h3 className="font-semibold">You might also like</h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {related.map(({ name, i }) => <button key={name} onClick={() => select(i)} className={`flex min-h-11 items-center gap-3 rounded-lg bg-white/5 px-2 py-1 text-left text-sm hover:bg-white/10 ${focus}`}>
              <Artwork name={productCover(i)} alt="" className="size-11! shrink-0 rounded-md bg-[#171717] object-contain" />
              <span className="flex-1">{name}</span><span aria-hidden="true" className="pr-1 text-[#87c6fa]">→</span>
            </button>)}
          </div>
        </div>
      </>}
      {panel === 'Bag' && <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_minmax(250px,0.6fr)]">
        <div>
          <p className="mb-3 text-sm text-[#ccc]" aria-live="polite">{bagCount ? `${bagCount} ${bagCount === 1 ? 'item' : 'items'} in your bag` : 'Your bag is empty.'}</p>
          {bagCount > 0 && <ul className="space-y-3">
            {bag.map((count, i) => count > 0 && <li key={products[i]} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-white/15 bg-[#1b1b1b] p-3">
              <button aria-label={`View ${products[i]}`} onClick={() => select(i)} className={`self-start rounded-lg ${focus}`}><Artwork name={productCover(i)} alt="" className="h-20! w-16! rounded-lg bg-[#171717] object-contain sm:h-24! sm:w-20!" /></button>
              <div>
                <div className="flex flex-wrap items-start justify-between gap-x-3">
                  <button className={`min-h-11 rounded-sm text-left font-semibold hover:text-[#87c6fa] ${focus}`} onClick={() => select(i)}>{products[i]}</button>
                  <p className="pt-2 text-sm font-bold tabular-nums">{formatPrice(previewPrices[i] * count)}</p>
                </div>
                <p className="text-sm text-[#ccc]">{productDetails[i].color} · {formatPrice(previewPrices[i])} each</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <QuantityControl label={`Quantity for ${products[i]}`} value={count} onChange={value => setBagQuantity(i, value)} />
                  <button aria-label={`Remove ${products[i]}`} className={`min-h-11 rounded-sm px-2 text-sm text-[#87c6fa] ${focus}`} onClick={() => { setRemoved({ index: i, count }); setBagQuantity(i, 0); panelHeading.current?.focus() }}>Remove</button>
                </div>
              </div>
            </li>)}
          </ul>}
          {removed && <div className="mt-3 flex flex-wrap items-center gap-x-3 rounded-lg bg-white/5 px-3 py-1 text-sm"><p role="status">{products[removed.index]} removed.</p><button className={`min-h-11 font-semibold text-[#87c6fa] ${focus}`} onClick={() => { setBagQuantity(removed.index, Math.min(99, bag[removed.index] + removed.count)); setRemoved(null); panelHeading.current?.focus() }}>Undo</button></div>}
          <button className={`mt-4 ${secondary}`} onClick={browse}>Continue shopping →</button>
        </div>
        {bagCount > 0 && <aside className="rounded-xl border border-[#87c6fa]/30 bg-[#191f24] p-4 sm:p-5">
          <h3 className="text-lg font-bold">Order summary</h3>
          <OrderTotals subtotal={subtotal} />
          <button className={`mt-5 w-full ${primary}`} onClick={startCheckout}>Continue to checkout →</button>
          <p className="mt-3 text-sm text-[#ccc]">Sample prices in USD. No real payments or orders.</p>
        </aside>}
      </div>}
      {panel === 'Checkout' && <form className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_minmax(250px,0.6fr)]" onSubmit={e => { e.preventDefault(); placeDemoOrder(e.currentTarget) }}>
        <div className="space-y-5">
          <button type="button" className={secondary} onClick={() => open('Bag')}>← Edit bag</button>
          <p className="rounded-xl bg-[#191f24] p-3 text-sm text-[#d2eafd]">Use a sample address for this demo. It won’t be sent or saved, and no payment details are needed.</p>
          <fieldset className="min-w-0">
            <legend className="mb-2 font-bold">Shipping address</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {addressFields.map(({ name, label, autoComplete, wide, optional }) => <label key={name} className={`min-w-0 text-sm font-medium ${wide ? 'sm:col-span-2' : ''}`}>
                {label}
                <input name={name} autoComplete={`shipping ${autoComplete}`} value={address[name]}
                  onChange={event => setAddress({ ...address, [name]: event.currentTarget.value })}
                  required={!optional} pattern={optional ? undefined : '.*\\S.*'} maxLength={120} className={field} />
              </label>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-bold">Delivery</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {shippingOptions.map((option, i) => <label key={option.name} className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border p-3 ${shipping === i ? 'border-[#87c6fa] bg-[#191f24]' : 'border-white/20'}`}>
                <input type="radio" name="delivery" checked={shipping === i} onChange={() => setShipping(i)} className={`mt-1 size-4 shrink-0 accent-[#87c6fa] ${focus}`} />
                <span><strong className="block text-sm">{option.name} · {formatPrice(option.cost)}</strong><span className="text-sm text-[#ccc]">{option.timing}</span></span>
              </label>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-bold">Payment method</legend>
            <div className="space-y-2">
              {paymentMethods.map((method, i) => <label key={method.name} className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border p-3 ${payment === i ? 'border-[#87c6fa] bg-[#191f24]' : 'border-white/20'}`}>
                <input type="radio" name="payment-method" checked={payment === i} onChange={() => setPayment(i)} className={`mt-1 size-4 shrink-0 accent-[#87c6fa] ${focus}`} />
                <span className="min-w-0 flex-1"><strong className="block text-sm">{method.name}</strong><span className="text-sm text-[#ccc]">{method.description}</span></span>
                <span aria-hidden="true" className="rounded border border-white/25 px-2 py-1 text-xs font-bold text-[#d2eafd]">{method.code}</span>
              </label>)}
            </div>
          </fieldset>
        </div>
        <aside className="rounded-xl border border-[#87c6fa]/30 bg-[#191f24] p-4 sm:p-5">
          <h3 className="text-lg font-bold">Review your order</h3>
          <ul className="mt-3 space-y-2 border-b border-white/15 pb-3 text-sm">
            {bag.map((count, i) => count > 0 && <li className="flex justify-between gap-3" key={products[i]}><span>{count} × {products[i]}</span><span className="shrink-0 tabular-nums">{formatPrice(count * previewPrices[i])}</span></li>)}
          </ul>
          <div aria-live="polite"><OrderTotals subtotal={subtotal} delivery={delivery.cost} /></div>
          <button type="submit" className={`mt-5 w-full ${primary}`}>Place demo order</button>
          <p className="mt-3 text-sm text-[#ccc]">Nothing will be charged or shipped.</p>
        </aside>
      </form>}
      {panel === 'Order confirmation' && receipt && <div className="rounded-xl border border-[#87c6fa]/30 bg-[#191f24] p-4 sm:p-5">
        <p className="text-sm text-[#d2eafd]">You finished the checkout preview. No payment was taken and no items will be shipped.</p>
        <dl className="mt-4 space-y-2 text-sm">
          {([['Items', receipt.count], ['Delivery', receipt.delivery], ['Payment method', receipt.method], ['Demo total', formatPrice(receipt.amount)]] as const).map(([label, value]) => <div key={label} className="flex justify-between gap-3"><dt className="text-[#ccc]">{label}</dt><dd className="text-right font-semibold">{value}</dd></div>)}
        </dl>
        <div className="mt-4 border-t border-white/15 pt-3 text-sm">
          <h3 className="font-semibold">Shipping address preview</h3>
          <address className="mt-1 wrap-anywhere text-[#ccc] not-italic">
            {[receipt.address.recipient, receipt.address.street, receipt.address.unit, [receipt.address.city, receipt.address.region, receipt.address.postal].filter(Boolean).join(', '), receipt.address.country].filter(Boolean).map((line, i) => <span className="block" key={i}>{line}</span>)}
          </address>
        </div>
        <button className={`mt-5 ${primary}`} onClick={browse}>Back to shop →</button>
      </div>}
      {panel === 'Account' && <p>Accounts aren’t connected in this storefront preview.</p>}
    </dialog>
  </div>
}
