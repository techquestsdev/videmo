import { Appearance } from "@clerk/types";

/**
 * Shared Clerk appearance configuration
 * Based on Clerk's appearance prop documentation
 * Consistent purple gradient theme across web and desktop apps
 * https://clerk.com/docs/guides/customizing-clerk/appearance-prop/overview
 */
export const clerkAppearance: Appearance = {
  layout: {
    socialButtonsPlacement: "bottom",
    socialButtonsVariant: "blockButton",
    termsPageUrl: "/terms",
    privacyPageUrl: "/privacy",
  },
  variables: {
    // Brand colors - Purple gradient theme
    colorPrimary: "#7320DD",
    colorText: "#ffffff",
    colorBackground: "#0a0a0a",
    colorInputBackground: "#1a1a1a",
    colorInputText: "#ffffff",
    colorTextOnPrimaryBackground: "#ffffff",
    colorTextSecondary: "#a1a1a1",
    colorNeutral: "#ffffff",

    // Semantic colors
    colorDanger: "#ef4444",
    colorSuccess: "#22c55e",
    colorWarning: "#f59e0b",

    // Design tokens
    borderRadius: "0.75rem",
    fontFamily: "inherit",
    fontSize: "0.875rem",
    fontWeight: {
      normal: 400,
      medium: 500,
      bold: 700,
    },
  },
  elements: {
    // Fix cardBox height issue
    cardBox: {
      maxHeight: "80vh",
    },
    card: {
      maxHeight: "80vh",
      overflow: "auto",
    },
    // Modal content
    modalContent: {
      maxHeight: "80vh",
      overflow: "auto",
    },
    // Page scroll box
    pageScrollBox: {
      maxHeight: "fit-content",
    },
  },
};
