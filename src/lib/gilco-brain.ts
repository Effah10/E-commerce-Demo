import { SITE, services } from "@/lib/data";

export type GilcoAction = { label: string; href: string };

export type GilcoReply = {
  text: string;
  actions?: GilcoAction[];
};

const serviceList = services.map((s) => s.title).join(", ");

const baseKnowledge = `
Company: ${SITE.name}
Area: Tse Addo, Accra. Street: Newcastle ST. GPS: ${SITE.gps}
Phone: ${SITE.phoneDisplay}. Email: ${SITE.email}
Services: Curtains, Beddings, Electric Fittings, CCTV Cameras, Fire Systems, AC Cooling Systems, Refrigeration Systems.
`.trim();

export function getGilcoReply(raw: string): GilcoReply {
  const q = raw.toLowerCase().trim();

  if (!q) {
    return {
      text: "Ask me about our services, how to order, or where to find us. You can also tap a quick question below.",
    };
  }

  if (
    /service|offer|do you sell|what can|categories|range/.test(q)
  ) {
    return {
      text: `We cover seven areas: ${serviceList}. Browse the Services page for detail, or open the Shop to see sample listings.`,
      actions: [
        { label: "Open services", href: "/services" },
        { label: "Open shop", href: "/shop" },
      ],
    };
  }

  if (/order|buy|cart|checkout|purchase|pay|payment/.test(q)) {
    return {
      text:
        "Add items from the Shop to your cart, review everything on the Cart page, then use Demo Checkout. No real payment runs on this preview site.",
      actions: [
        { label: "Go to shop", href: "/shop" },
        { label: "View cart", href: "/cart" },
      ],
    };
  }

  if (/where|location|address|gps|find you|visit|office|accra|tse/.test(q)) {
    return {
      text: `We are on ${SITE.address}, ${SITE.city}. Digital address GPS: ${SITE.gps}. Call ${SITE.phoneDisplay} before you visit if you like.`,
      actions: [
        { label: "Contact page", href: "/contact" },
        { label: "WhatsApp", href: "https://wa.me/233246100015" },
      ],
    };
  }

  if (/contact|call|phone|email|whatsapp|reach|speak/.test(q)) {
    return {
      text: `Call ${SITE.phoneDisplay}, email ${SITE.email}, or message us on WhatsApp or Instagram. The Contact page lists everything in one place.`,
      actions: [
        { label: "Contact", href: "/contact" },
        { label: "WhatsApp", href: "https://wa.me/233246100015" },
      ],
    };
  }

  if (/cctv|camera|surveillance|security system/.test(q)) {
    return {
      text:
        "We supply and support CCTV and surveillance kits. Filter the Shop by CCTV to see sample products, or talk to us about your layout.",
      actions: [
        { label: "CCTV in shop", href: "/shop" },
        { label: "Services", href: "/services" },
      ],
    };
  }

  if (/curtain|drape|bedding|linen|electric|fitting|fire|ac\b|cooling|fridge|refrigeration/.test(q)) {
    return {
      text:
        "That fits one of our service lines. Open Services for a short description, then Shop for sample items you can add to the demo cart.",
      actions: [
        { label: "Services", href: "/services" },
        { label: "Shop", href: "/shop" },
      ],
    };
  }

  if (/price|cost|how much|gh₵|cedi/.test(q)) {
    return {
      text:
        "Sample prices are shown on each product in the Shop. Final quotes depend on scope and site visit. Use Demo Checkout only to preview the flow.",
      actions: [{ label: "Shop", href: "/shop" }],
    };
  }

  if (/hello|hi\b|hey|good morning|good afternoon/.test(q)) {
    return {
      text: `Hello. I am GILCO, here to help with ${SITE.shortName}. What would you like to know?`,
    };
  }

  if (/thank|thanks/.test(q)) {
    return {
      text: "You are welcome. If you need the shop, contact details, or services list, just ask.",
    };
  }

  return {
    text: `I am focused on ${SITE.name} services, ordering on this demo site, and how to reach us in Accra. Try asking what we offer, how to place an order, or where we are located. For deeper project talk, use Contact or WhatsApp.`,
    actions: [
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
  };
}

export { baseKnowledge };
