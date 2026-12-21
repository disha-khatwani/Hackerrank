import { BLOG_IMAGES } from './assets';
import type { Store } from './types';

/** Store names/addresses as listed on /ae-en/find-store (public business info). Phone numbers are masked placeholders. */
export const STORES: Store[] = [
  ['zahia', 'MAGRABi - Zahia City Center', 'Zahia City Center, Shop AS81, Second Floor, Sharjah, United Arab Emirates', 'Sharjah', '23:59', 25.33, 55.47],
  ['nad-al-sheba', 'MAGRABi - Nad Al Sheba Mall', 'Nad Al Sheba Mall, Second Floor, Unit L2-23, Nad Al Sheba 3, Dubai, United Arab Emirates', 'Dubai', '22:00', 25.15, 55.33],
  ['markhanya', 'MAGRABi - CLNC Markhanya', "Hazza'a Bin Sultan St., Al Khibeesi - Al Naseriyya, Al Ain, United Arab Emirates", 'Al Ain', '22:00', 24.22, 55.75],
  ['springs', 'MAGRABi - Springs Souk Mall', 'Spring Souk Mall, Ground Floor, Shop GF11, Al Afnan St., The Springs Community, Dubai, United Arab Emirates', 'Dubai', '22:00', 25.06, 55.18],
  ['mirdif', 'MAGRABi - Mirdiff City Center', 'Mirdif City Centre, Shop D19, Ground Floor, Sheikh Mohammed Bin Zayed Road, Mirdif, Dubai, United Arab Emirates', 'Dubai', '22:00', 25.22, 55.42],
  ['marina', 'MAGRABi - Dubai Marina Mall', 'Shop 3037, Ground Floor, Dubai Marina Mall, Sheikh Zayed Road, Dubai, United Arab Emirates', 'Dubai', '23:00', 25.08, 55.14],
  ['moe', 'MAGRABi - Mall of Emirates', 'Shop D12, Ground Floor, Mall of Emirates, Interchange 4 on Sheikh Zayed Road, Al Barsha, Dubai, United Arab Emirates', 'Dubai', '23:59', 25.12, 55.2],
  ['village', 'MAGRABi - Jumeirah Village Mall', 'The Village Mall, Shop 01, First Floor, Jumeirah Beach Rd, Dubai, United Arab Emirates', 'Dubai', '22:00', 25.21, 55.26],
  ['ibn-battuta', 'MAGRABi - Ibn Battuta Mall', 'India Court, Shop 147A, Ground Floor, Ibn Battuta Mall, Sheikh Zayed Rd, Jebel Ali Village, Dubai, United Arab Emirates', 'Dubai', '22:00', 25.04, 55.12],
  ['hills', 'MAGRABi - Hills Mall', 'Dubai Hills Mall, Unit FF158, First Floor, Um Suqim Rd, Dubai, United Arab Emirates', 'Dubai', '22:00', 25.1, 55.24],
  ['festival', 'MAGRABi - Festival City Mall', 'Unit SC196, First Floor, Dubai Festival City Mall, Crescent Rd, Dubai, Festival City, United Arab Emirates', 'Dubai', '23:59', 25.22, 55.35],
  ['dubai-mall', 'MAGRABi - Dubai Mall', 'Shop GF197, Ground Floor, Dubai Mall, Financial Center Road, Downtown, Dubai, United Arab Emirates', 'Dubai', '23:59', 25.2, 55.28],
  ['arabian', 'MAGRABi - Arabian Center Mall', 'Shop 139, Ground Floor, Arabian Center, Al Khawaneej St, Al Mizhar, Dubai, United Arab Emirates', 'Dubai', '22:00', 25.24, 55.44],
].map(([id, name, address, city, closes, lat, lng], i) => ({
  id: id as string,
  name: name as string,
  address: address as string,
  city: city as string,
  phone: `+971 5X XXX ${String(1000 + i * 37).slice(0, 4)}`,
  opens: '10:00',
  closes: closes as string,
  lat: lat as number,
  lng: lng as number,
  services: i % 3 === 2 ? ['Eye Test'] : ['Eye Test', 'Click & Collect', 'Contact Lens Fitting'],
}));

export const EYE_TEST_TYPES = [
  { id: 'general', title: 'General Eye Examination', subtitle: 'General Eye Test', price: 0 },
  { id: 'contact', title: 'Contact Lens Consultation and Fitting', subtitle: 'Professional contact lens fitting and consultation service', price: 0 },
  { id: 'wellness', title: 'Eye Wellness Assessment', subtitle: 'Eye Wellness Assessment', price: 150 },
  { id: 'rta', title: 'Driving License Eye Test (RTA)', subtitle: 'RTA Eye Test for driving license', price: 140 },
];

export const FAQ_GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  { title: 'Ordering', items: [
    { q: 'How do I place an order?', a: 'Browse the catalogue, choose your product options and select Add to Cart. Proceed to checkout, enter delivery details and pay securely.' },
    { q: 'Can I modify my order after placing it?', a: 'Please contact Customer Service as soon as possible; orders that have not been dispatched can usually be amended.' },
  ] },
  { title: 'Return and Cancellation', items: [
    { q: 'What is your return policy?', a: 'Non-customised items can be returned within the period stated in our Returns and Refunds policy, in original condition and packaging.' },
    { q: 'Can customised eyeglasses be returned?', a: 'Customised eyeglasses (with prescription lenses) cannot be exchanged or returned.' },
  ] },
  { title: 'Prescriptions', items: [
    { q: 'How do I provide my prescription?', a: 'You can upload a photo of your prescription in the lens configurator, choose a saved prescription, or send it later.' },
  ] },
  { title: 'Shipping and Delivery', items: [
    { q: 'Is shipping free?', a: 'Yes, shipping is free on all orders. Order before 12:00 PM for same-day delivery in eligible areas.*' },
  ] },
  { title: 'Warranty', items: [{ q: 'Do products come with a warranty?', a: 'All products are 100% authentic and come with MAGRABi extended warranty.' }] },
  { title: 'Virtual Try-On', items: [{ q: 'How does Virtual Try-On work?', a: 'Select “Try Them On” on supported frames to see them on your face using your device camera.' }] },
  { title: 'How to Book an Eye Test Online ?', items: [{ q: 'How do I book?', a: 'Go to Book An Eye Test, choose the test type, store, date and time, then confirm your details.' }] },
  { title: 'What is Click & Collect?', items: [{ q: 'What is Click & Collect?', a: 'Shop online and collect your order from your preferred MAGRABi store.' }] },
  { title: 'General', items: [{ q: 'Since when has MAGRABi been operating?', a: 'MAGRABi has been trusted since 1927.' }] },
  { title: 'About Meta Smart Glasses', items: [{ q: 'Which Meta glasses do you sell?', a: 'Ray-Ban Meta and Oakley Meta AI glasses are available online and in selected stores.' }] },
  { title: 'Eye Wellness Test', items: [{ q: 'What is the Eye Wellness Assessment?', a: 'An extended assessment of your eye health performed by our optometrists.' }] },
];

export const BLOG_POSTS = [
  { slug: 'how-to-choose-sunglasses-for-your-face-shape', title: 'How to Choose Sunglasses for Your Face Shape', category: 'Style Guide', date: '2026-11-28', image: BLOG_IMAGES[0], excerpt: 'Find the frame that flatters your features with our simple face-shape guide.' },
  { slug: 'coloured-contact-lenses-guide', title: 'Your Guide to Coloured Contact Lenses', category: 'Contact Lenses', date: '2026-11-12', image: BLOG_IMAGES[1], excerpt: 'Everything you need to know before you try coloured lenses for the first time.' },
  { slug: 'blue-light-and-computer-lenses', title: 'Blue Light and Computer Lenses Explained', category: 'Eye Health', date: '2026-10-30', image: BLOG_IMAGES[2], excerpt: 'Long hours on screens? Here is how computer lenses help reduce eye strain.' },
  { slug: 'when-to-book-an-eye-test', title: 'When Should You Book an Eye Test?', category: 'Eye Health', date: '2026-10-02', image: BLOG_IMAGES[3], excerpt: 'Regular eye tests protect more than your vision. Here is how often to go.' },
];

export const STATIC_PAGES: Record<string, { title: string; body: string[] }> = {
  'our-story': { title: 'About MAGRABi', body: ['Trusted since 1927, MAGRABi is a leading eyewear retailer and eyecare specialist in the Middle East.', 'We bring together luxury designer eyewear, MAGRABi exclusive brands and professional eye care in stores across the region and online.'] },
  'privacy-policy': { title: 'Privacy Policy', body: ['This page is a placeholder in the local replica. The live policy text is not reproduced.'] },
  'terms-and-conditions': { title: 'Terms and Conditions', body: ['This page is a placeholder in the local replica. The live terms are not reproduced.'] },
  'shipping-and-delivery': { title: 'Shipping and Delivery', body: ['Free shipping on all orders.', 'Order before 12:00 PM for Same-Day Delivery* in eligible areas.', 'Shop online and collect in-store with Click & Collect.'] },
  'returns-and-refunds': { title: 'Returns and Refunds', body: ['Customised eyeglasses cannot be exchanged or returned.', 'Contact lenses are non-returnable and non-exchangeable.', 'Placeholder — see the live site for the full policy.'] },
  'payment-methods': { title: 'Payment Methods', body: ['Credit and debit cards, Apple Pay, Tabby interest-free instalments and Cash on Delivery (where available).', 'The replica never processes payments.'] },
  'customer-service': { title: 'Customer Service', body: ['Need help? Feel free to get in touch with us via WhatsApp or visit your nearest store.'] },
  'contact-us': { title: 'Contact Us', body: ['Reach our customer service team via WhatsApp, phone or e-mail. The replica contact form is simulated and sends nothing.'] },
  'static/click-and-collect': { title: 'Click and Collect', body: ['Shop online, collect in-store! Choose Click & Collect at checkout and pick your preferred store.'] },
  'guide/akoni-lens-personalization': { title: 'Your Vision, Personalized by AKONI', body: ['Personalised lens technology guide — placeholder in the local replica.'] },
  vto: { title: 'Virtual Try-On', body: ['Virtual Try-On relies on a third-party camera/3D service and is not replicated locally.'] },
};
