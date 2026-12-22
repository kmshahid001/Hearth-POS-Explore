// Real-world photos, hotlinked from the Unsplash CDN (free Unsplash Licence: commercial use allowed,
// no attribution required). To self-host before launch, download each one into /public/images and
// change `src` below. Each id opens at https://unsplash.com/photos/<id> via the search for its alt text.
const u = (id) => `https://images.unsplash.com/photo-${id}`

export const photos = {
  heroCounter: { id: u('1579005007697-75b2fe2c88e7'), alt: 'Baker standing behind a counter full of fresh bread and pastries' },
  bakeryDisplay: { id: u('1711672284661-bd70e38f31b2'), alt: 'Bakery display counter filled with breads and pastries' },
  restaurantFloor: { id: u('1729394405518-eaf2a0203aa7'), alt: 'Warmly lit restaurant dining room with tables set for service' },
  waiterOrder: { id: u('1753351055117-f24d8baa682e'), alt: 'Waiter taking an order from customers at a café table' },
  kitchenLine: { id: u('1769955821416-9273532bb148'), alt: 'Chef cooking on the line in a busy restaurant kitchen' },
  supermarketAisle: { id: u('1770392171407-28f7de0aa258'), alt: 'Shoppers in a brightly lit supermarket aisle' },
  checkoutScan: { id: u('1752057118708-cb96baf7ef45'), alt: 'Groceries being scanned at a supermarket checkout' },
  cardAtCounter: { id: u('1778790677564-0f9401aac4f7'), alt: 'Customer paying by card at a coffee shop counter terminal' },
  cashierCounter: { id: u('1778790508237-3c6cb00f152a'), alt: 'Customer paying a smiling cashier at a café counter' },
  shopOwner: { id: u('1753351052363-53ce102830eb'), alt: 'Smiling owner standing in her café' },
  sweetsDisplay: { id: u('1758910536889-43ce7b3199fd'), alt: 'Colourful Indian sweets displayed in a shop' },
  spiceShelf: { id: u('1757801752791-8bcd63cec878'), alt: 'Shelves stocked with spices and seasonings' },
  // small product thumbnails for the POS mock
  croissant: u('1793803961485-42ff9babcda5'),
  buns: u('1787276694528-93d3c38b2d03'),
  cakes: u('1786186995644-182e3cf1e2b4'),
  breads: u('1620830958756-46335282c574'),
  sweets: u('1758910536889-43ce7b3199fd'),
  jalebi: u('1760263215450-b13943da7e17'),
}

/** Build a sized, cropped CDN URL. */
export const img = (src, w, h) => `${src}?auto=format&fit=crop&q=70&w=${w}${h ? `&h=${h}` : ''}`

/** Responsive <img> for a photo entry. */
export function Photo({ photo, className = '', sizes = '100vw', ratio, eager = false }) {
  const widths = [480, 800, 1200, 1600]
  const h = (w) => (ratio ? Math.round(w / ratio) : undefined)
  return (
    <img
      src={img(photo.id, 1200, h(1200))}
      srcSet={widths.map((w) => `${img(photo.id, w, h(w))} ${w}w`).join(', ')}
      sizes={sizes}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
