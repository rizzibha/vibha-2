// ============================================================
//  UNIVERSAL BUSINESS CONFIGURATION — VIBHA SMART STONE
//  Edit this file to configure the review generator for Vibha Smart Stone
// ============================================================

export const BUSINESS_CONFIG = {
  // --- Business Identity ---
  businessName: "Vibha Smart Stone",
  businessCategory: "Tiles & Flooring Showroom", // Tiles, Flooring, Stone, Sanitaryware
  businessLogo: "/logos/vibha-logo.webp", // Path to logo (relative to index.html)

  // --- Google Review Integration ---
  // Get your Google Review URL from: https://developers.google.com/places/web-service/place-id
  // Format: https://www.google.com/maps/place/BUSINESS_NAME/@LAT,LNG,ZOOM/data=...
  // Or use the short URL format: https://g.page/BUSINESS_NAME/review
  googleReviewUrl: "https://www.google.co.in/maps/place/Vibha+Smart+Stone+(VARMORA)/@26.6146565,74.8609375,17z/data=!4m8!3m7!1s0x396bf14438b9eb65:0xe773c38189e70b6c!8m2!3d26.6146517!4d74.8635124!9m1!1b1!16s%2Fg%2F11rsrk41n1?entry=ttu&g_ep=EgoyMDI2MTEyMi4wIKXMDSoASAFQAw%3D%3D",

  // --- Theme Colours (matching Vibha Smart Stone branding) ---
  primaryColor: "#BF281A",      // Main brand colour (thread red — used for stars, buttons, accents)
  secondaryColor: "#14120f",    // Secondary colour (text, borders - ink color)
  backgroundColor: "#f5f2eb",   // Page background (paper color)
  cardBackground: "#ffffff",    // Card backgrounds
  textPrimary: "#14120f",       // Primary text (ink)
  textSecondary: "#686256",     // Secondary text (muted)
  textMuted: "#9b9587",         // Muted text

  // --- Experience Tags (Positive/Neutral) for Tiles & Flooring ---
  // These appear as selectable chips for customers to highlight what they experienced
  experienceTags: [
    "Tiles Quality",
    "Design Collection",
    "Product Variety",
    "Affordable Pricing",
    "Staff Behaviour",
    "Customer Service",
    "Showroom Experience",
    "Product Guidance",
    "Delivery Service",
    "Premium Finishing",
    "Value for Money",
    "Product Availability"
  ],

  // --- Improvement Tags (for negative reviews) ---
  // These appear when customer selects 1-2 stars, allowing them to specify what needs improvement
  improvementTags: [
    "Pricing",
    "Stock Availability",
    "Design Variety",
    "Staff Assistance",
    "Waiting Time",
    "Delivery Time",
    "Product Information",
    "Showroom Experience"
  ],

  // --- Rating Labels ---
  // Text shown under stars when selected
  ratingLabels: {
    1: "Very Disappointing",
    2: "Below Expectations",
    3: "Average",
    4: "Very Good",
    5: "Excellent"
  },

  // --- Review Generation Settings ---
  // Approximate target word count for generated reviews
  targetWordCount: { min: 25, max: 60 },

  // --- Feature Flags ---
  enableRegenerate: true,
  enableEditReview: true,
  enableToastNotifications: true,
  autoCopyToClipboard: true,
  openGoogleInNewTab: true
};

// --- Validation ---
export function validateConfig() {
  const errors = [];
  const warnings = [];

  if (!BUSINESS_CONFIG.businessName || BUSINESS_CONFIG.businessName.trim() === "") {
    errors.push("businessName is required");
  }

  if (!BUSINESS_CONFIG.googleReviewUrl || BUSINESS_CONFIG.googleReviewUrl.trim() === "") {
    warnings.push("googleReviewUrl is not configured - 'Leave a Review on Google' button will be disabled");
  } else if (!BUSINESS_CONFIG.googleReviewUrl.startsWith("http")) {
    errors.push("googleReviewUrl must be a valid URL starting with http:// or https://");
  }

  if (!BUSINESS_CONFIG.experienceTags || BUSINESS_CONFIG.experienceTags.length === 0) {
    warnings.push("No experienceTags configured - using defaults");
  }

  if (!BUSINESS_CONFIG.improvementTags || BUSINESS_CONFIG.improvementTags.length === 0) {
    warnings.push("No improvementTags configured - using defaults");
  }

  return { errors, warnings, isValid: errors.length === 0 };
}

// Export a frozen config for runtime safety
export const CONFIG = Object.freeze({ ...BUSINESS_CONFIG });