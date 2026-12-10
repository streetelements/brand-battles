/** Which original product illustration each industry stands on (see ProductArt.tsx). */
export type PropKind =
  | 'plane' | 'car' | 'racecar' | 'motorcycle' | 'ship' | 'rocket' | 'parcel' | 'deliverybag'
  | 'phone-grid' | 'phone-pin' | 'phone-heart' | 'phone-play' | 'phone-pay'
  | 'tv' | 'clapper' | 'laptop-chat' | 'browser' | 'desktop' | 'server' | 'controller'
  | 'burger' | 'sub' | 'bucket' | 'drumstick' | 'pizza' | 'taco' | 'coffee' | 'pint' | 'chocolate' | 'cereal' | 'beerbottle'
  | 'bag' | 'hanger' | 'jeans' | 'jacket' | 'glasses' | 'smartglasses' | 'lipstick'
  | 'guitar' | 'record' | 'newspaper' | 'football' | 'belt' | 'hotel' | 'house'
  | 'pillbottle' | 'vial' | 'ferris' | 'blocks' | 'comic' | 'helmet'
  | 'gavel' | 'diamond' | 'rumbottle' | 'yogurt' | 'office' | 'dice' | 'coin' | 'actioncam';

/** Industry name (lowercase, as written in the scenario files) to product art. */
export const INDUSTRY_PROP: Record<string, PropKind> = {
  'airlines': 'plane', 'commercial aircraft': 'plane', 'automobiles': 'car', 'luxury cars': 'car', 'motorsport': 'racecar',
  'motorcycles': 'motorcycle', 'cruise lines': 'ship', 'space launch': 'rocket', 'package delivery': 'parcel',
  'retail and e-commerce': 'parcel', 'food delivery': 'deliverybag', 'ride-hailing': 'phone-pin', 'dating apps': 'phone-heart',
  'social media': 'phone-grid', 'social video': 'phone-play', 'online marketplaces and payments': 'phone-pay', 'smartphones': 'phone-grid',
  'tv and streaming': 'tv', 'cable tv': 'tv', 'late-night tv': 'tv', 'sports media': 'tv', 'home entertainment': 'tv',
  'professional wrestling and tv': 'belt', 'film studios and media': 'clapper', 'animated films': 'clapper',
  'generative ai': 'laptop-chat', 'web browsers': 'browser', 'personal computing': 'desktop', 'mainframe computers': 'server',
  'video game consoles': 'controller', 'video games': 'controller', 'fast food': 'burger', 'sandwich chains': 'sub',
  'chicken restaurants': 'bucket', 'chicken wing restaurants': 'drumstick', 'pizza chains': 'pizza', 'mexican-inspired fast food': 'taco',
  'coffee and quick service': 'coffee', 'premium ice cream': 'pint', 'candy and chocolate': 'chocolate', 'breakfast cereal': 'cereal',
  'beer': 'beerbottle', 'department stores': 'bag', 'discount retail': 'bag', 'luxury fashion': 'bag', 'fast fashion': 'hanger',
  'jeans': 'jeans', 'outdoor apparel': 'jacket', 'eyewear': 'glasses', 'smart glasses': 'smartglasses', 'beauty': 'lipstick',
  'musical instruments': 'guitar', 'recorded music': 'record', 'newspapers': 'newspaper', 'professional sports': 'football',
  'hotels': 'hotel', 'lodging': 'house', 'pharmacy': 'pillbottle', 'vaccines': 'vial', 'theme parks': 'ferris',
  'toys': 'blocks', 'toy retail': 'blocks', 'comics and entertainment': 'comic',
  'art auctions': 'gavel', 'diamonds': 'diamond', 'spirits': 'rumbottle', 'yogurt': 'yogurt', 'real estate': 'office',
  'casino resorts': 'dice', 'crypto exchanges': 'coin', 'consumer cameras': 'actioncam',
};

/** Industries drawn by the older dedicated art in Art.tsx (can, sauce bottle, washer, sneaker). */
export const LEGACY_INDUSTRY = ['soft drinks', 'beverages', 'energy drinks', 'specialty foods', 'local services', 'athletic footwear'];
