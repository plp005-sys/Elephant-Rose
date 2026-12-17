# Support Us Page - Maintenance Guide

## Adding New Products

To add a new product to the merch section:

1. Open `src/data/merch.ts`
2. Add a new object to the `merchItems` array:

```typescript
{
  id: 'unique-product-id',
  name: 'Product Name',
  story: 'One-line description of the product',
  price: '$25',
  image: '/path-to-image.jpg',
  badge: 'Optional badge text', // Optional
  bulkPricing: true, // Optional
  description: 'Full description shown in the modal', // Optional
}
```

3. Add the product image to `public/` or `src/assets/images/`
4. The product will automatically appear on the Support Us page

## Updating Navigation Order

The navigation links are defined in a single array in `src/components/Navbar.tsx`:

```typescript
const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Our Work', path: '/our-work' },
  { name: 'Support Us', path: '/support-us' },
  { name: 'Contact', path: '/contact' },
];
```

To reorder navigation:
1. Open `src/components/Navbar.tsx`
2. Reorder items in the `navLinks` array
3. This will update both desktop and mobile navigation automatically

## Adding Payment Details

To add real payment information:

1. Open `src/pages/SupportUs.tsx`
2. Find the "DONATE SECTION" (search for `id="donate"`)
3. Replace the TODO placeholders with actual:
   - EcoCash/Paynow phone numbers
   - Bank account details (name, number, branch)
   - PayPal or card payment links

## Updating FAQ

To add or modify FAQ items:

1. Open `src/components/FAQAccordion.tsx`
2. Edit the `faqData` array
3. Add/remove/modify questions and answers

## Files Modified

### Created:
- `src/pages/SupportUs.tsx` - Main Support Us page
- `src/data/merch.ts` - Product data
- `src/components/ProductCard.tsx` - Product card component
- `src/components/QuickViewModal.tsx` - Product detail modal
- `src/components/FAQAccordion.tsx` - FAQ component
- `src/components/MobileCTABar.tsx` - Mobile sticky bar

### Modified:
- `src/App.tsx` - Added /support-us route
- `src/components/Navbar.tsx` - Added Support Us link to navigation
- `src/components/Hero.tsx` - Made fundraisers card link to /support-us
- `src/pages/OurWork.tsx` - Added closing CTA linking to /support-us
- `public/sitemap.xml` - Added /support-us URL

## Verification Checklist

✅ Desktop nav shows: HOME, ABOUT US, GALLERY, OUR WORK, SUPPORT US, CONTACT
✅ Mobile nav shows the same order
✅ Support Us is highlighted when on /support-us
✅ Direct URL /support-us loads correctly (no 404)
✅ Homepage "Learn More" card links to /support-us
✅ Our Work page has closing CTA to /support-us
✅ Sitemap includes /support-us
