export const WHATSAPP_NUMBER = '919611996910';
export const PHONE_DISPLAY = '096119 96910';
export const PHONE_HREF = 'tel:+919611996910';
export const INSTAGRAM_HANDLE = '@nail_pub_and_extension_';
export const INSTAGRAM_URL =
  'https://www.instagram.com/nail_pub_and_extension_?cnvx=ZnVicGEzZzF2dnds';
export const STUDIO_ADDRESS =
  'Manoj park, Sulla road, Vardhaman residence, Hubballi, Karnataka 580023';

/**
 * Opens WhatsApp chat with a pre-filled message for Nail pub and Extensions.
 * @param {string} message
 */
export function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function bookServiceWhatsApp(serviceName, price) {
  const priceText = price ? ` (Starting ₹${price})` : '';
  openWhatsApp(
    `Hi Nail pub and Extensions! I'd like to book ${serviceName}${priceText}. Please share available slots.`
  );
}

export function buyProductWhatsApp(productName, price) {
  openWhatsApp(
    `Hi Nail pub and Extensions! I want to order ${productName} - ₹${price}. Is it in stock?`
  );
}

export function claimFirstVisitOfferWhatsApp() {
  openWhatsApp(
    `Hi Nail pub and Extensions! I'm a new client and want to claim the ₹300 OFF first-visit nail extension offer.`
  );
}
