export interface VerifiedTestimonial {
  id: string;
  customerName: string;
  tripRoute: string;
  quote: string;
  dateLabel: string;
}

/**
 * Administrator-managed verified customer reviews.
 * Keep empty until real customer testimonials are collected and approved—
 * TC Travels never displays fabricated reviews or star ratings.
 */
export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [];

