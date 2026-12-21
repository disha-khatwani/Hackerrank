/**
 * All remote asset URLs live here so they can be swapped for local / licensed files in one place.
 * The replica hot-links the public CDNs observed on magrabi.com (see MAGRABI_WEBSITE_REFERENCE.md §6).
 */
export const PRODUCT_CDN = 'https://mcdn.magrabi.com/image/upload';
export const SANITY = 'https://cdn.sanity.io/images/miyrzh5r/magrabi-prod';

export const productImage = (sku: string, n = 0, w = 768) =>
  `${PRODUCT_CDN}/c_limit,w_${w}/f_webp/q_auto/v1/p/prod/i/${sku}/product_image/en_US/magrabi_ecommerce/${sku}_${n}.jpg`;

/** Re-size any mcdn URL that already contains a `c_limit,w_<n>` transform. */
export const resize = (url: string, w: number) => url.replace(/c_limit,w_\d+/, `c_limit,w_${w}`);

export const cdn = (path: string, w = 768) => `${PRODUCT_CDN}/c_limit,w_${w}/f_webp/q_auto/v1/${path}`;

export const sanity = (file: string, params = 'q=90&auto=format') => `${SANITY}/${file}?${params}`;

export const LOGO = `${SANITY}/39805c90283f0ad6f91bffebc3b3d4088fca0f0b-312x65.svg`;

export const HERO_SLIDES = [
  {
    image: sanity('cbd1e01ab3d1395c4ad9b16388778c33fa75b9ac-2880x1360.jpg', 'w=1440&q=90&auto=format'),
    mobile: sanity('cbd1e01ab3d1395c4ad9b16388778c33fa75b9ac-2880x1360.jpg', 'w=800&h=930&fit=crop&q=90&auto=format'),
    href: '/c/end-of-year-sale',
    pill: null as null | { title: string; href: string; thumbs: string[] },
  },
  {
    image: sanity('b64513d93e3f58825b89a5de3cbe300a0356b7fa-2880x1360.jpg', 'w=1440&q=90&auto=format'),
    mobile: sanity('b64513d93e3f58825b89a5de3cbe300a0356b7fa-2880x1360.jpg', 'w=800&h=930&fit=crop&q=90&auto=format'),
    href: '/brands/dolce-gabbana',
    pill: { title: 'DG Butterfly Sunglasses', href: '/p/317993002', thumbs: [productImage('317993002', 0, 256), productImage('317403004', 0, 256)] },
  },
  {
    image: sanity('928aec42f2f4d0944eef6fc0db6c82c02e2f97c7-2880x1360.jpg', 'w=1440&q=90&auto=format'),
    mobile: sanity('928aec42f2f4d0944eef6fc0db6c82c02e2f97c7-2880x1360.jpg', 'w=800&h=930&fit=crop&q=90&auto=format'),
    href: '/brands/montblanc',
    pill: {
      title: 'Meisterstuck Rimless Rectangle Sunglasses',
      href: '/brands/montblanc',
      thumbs: [`${PRODUCT_CDN}/c_limit,w_256/f_webp/q_auto/v1/p/prod/i/316785002/product_image/en_US/magrabi_ecommerce/316785002_0.png`],
    },
  },
];

export const PROMO_BANNERS = {
  miuMiu: { image: sanity('ecd3b61fcc94054fee02302b4cd68dbb462cb5fb-2688x1320.jpg', 'h=660&w=1344&q=95&auto=format'), mobile: sanity('24d9d4e6d3b596f5ddcadde3f0c9ac65c94a307a-1029x1206.jpg', 'h=686&w=686&q=95&auto=format'), href: '/brands/miu-miu' },
  tomFordSun: { image: sanity('bb29559b99d13ac3224ccbcc59c2da20bf64643f-1980x1980.jpg', 'h=660&w=660&q=95&auto=format'), mobile: sanity('e48ecbfbeb22aa1ba692f734031203f78643090f-825x995.jpg', 'h=686&w=686&q=95&auto=format'), href: '/brands/tom-ford', label: 'Shop Sunglasses' },
  tomFordEye: { image: sanity('2089848832bae9d03a0aa24bec39268e4bf2c9bd-1980x1980.jpg', 'h=660&w=660&q=95&auto=format'), mobile: sanity('7929d393fffe9452a30455dd33ae97c4724e439d-825x995.jpg', 'h=686&w=686&q=95&auto=format'), href: '/brands/tom-ford', label: 'Shop Eyeglasses' },
  kidsGrid: { image: sanity('84cf26b9ca969c3b25435e63fa7265e99b6e0a7d-1440x1440.jpg', 'h=720&w=720&q=95&auto=format'), href: '/brands/ray-ban-junior' },
  stores: { image: sanity('85e81e0363f4db6ea2d64613e62fd6f32cbe95ce-1340x1340.jpg', 'h=660&w=1440&q=95&auto=format') },
  localeModal: sanity('dccf8ab16dd46fcdc0b1d2541f2995388ac32211-1500x2048.jpg', 'h=800&w=600&fit=crop&q=90&auto=format'),
};

export const BLOG_IMAGES = [
  sanity('03f5b8ff00336cd69792f4d65e371ca2391032f8-1920x1348.jpg', 'h=674&w=960&q=90&auto=format'),
  sanity('a3f30cb2946ad7e31d03298539e538177588477e-1920x1348.png', 'h=674&w=960&q=90&auto=format'),
  sanity('c7e32fa2e70f5f81152955b3b650583969c72ed9-1920x1348.png', 'h=674&w=960&q=90&auto=format'),
  sanity('011737903fc5175e7eeac0198d9d887d8ae3c7a7-1440x1011.png', 'h=674&w=960&q=90&auto=format'),
];

export const USP_ICONS = [
  `${SANITY}/b7f39363adc283d89bece95ab9014ad18895fff3-64x64.svg`,
  `${SANITY}/3b3482fc217aca3874a95726fa5768865868f940-32x32.svg`,
  `${SANITY}/4492ea9812527feb4d070e6c3c0dcd8aa8f040bd-32x32.svg`,
  `${SANITY}/107905ae59e03552cacc7a8e854026492932d2ca-64x64.svg`,
];

const brandLogo = (p: string) => `${PRODUCT_CDN}/c_limit,w_256/f_webp/q_auto/v1/b/prod/i/${p}`;
export const BRAND_LOGOS: Record<string, string> = {
  'ray-ban': brandLogo('tempImage17877354948290888006_9f2700e9_thumbnail_4096.png'),
  'dolce-gabbana': brandLogo('tempImage2286253459294427767_58953367_thumbnail_4096.png'),
  burberry: brandLogo('tempImage13546852871187753388_a22c4ed3_thumbnail_4096.png'),
  'giorgio-armani': brandLogo('tempImage4962323107652938247_8c24ccc6_thumbnail_4096.png'),
  'emporio-armani': brandLogo('tempImage10755736777040377225_feb2ebc8_thumbnail_4096.png'),
  gucci: brandLogo('tempImage9622232361994468240_808a313e_thumbnail_4096.png'),
  'david-beckham': brandLogo('tempImage15110300973450862977_6ed6b8b8_thumbnail_4096.png'),
  lensme: brandLogo('tempImage2633417415462074558_bb679d04_thumbnail_4096.png'),
};
