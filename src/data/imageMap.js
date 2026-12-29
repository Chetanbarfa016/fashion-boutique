import heroLookbookMain from '../assets/images/hero-lookbook-main.jpg';
import heroLookbookDetail from '../assets/images/hero-lookbook-detail.jpg';
import aboutAtelier from '../assets/images/about-atelier.jpg';
import catMensEthnic from '../assets/images/cat-mens-ethnic.jpg';
import catWomensSaree from '../assets/images/cat-womens-saree.jpg';
import catKidsFestive from '../assets/images/cat-kids-festive.svg';
import catCasualsDenim from '../assets/images/cat-casuals-denim.svg';
import catBridalCouture from '../assets/images/cat-bridal-couture.svg';
import catAccessories from '../assets/images/cat-accessories.svg';

export const BUNDLED_IMAGES = {
  'hero-main': heroLookbookMain,
  'hero-detail': heroLookbookDetail,
  'about-atelier': aboutAtelier,
  'mens-ethnic': catMensEthnic,
  'womens-saree': catWomensSaree,
  'kids-festive': catKidsFestive,
  'casuals-denim': catCasualsDenim,
  'bridal-couture': catBridalCouture,
  'accessories-stoles': catAccessories,
};

export function resolveImage(imageUrl, imageKey, fallbackKey = 'hero-main') {
  if (imageUrl && String(imageUrl).trim().length > 0) {
    return String(imageUrl).trim();
  }
  return BUNDLED_IMAGES[imageKey] || BUNDLED_IMAGES[fallbackKey] || heroLookbookMain;
}
