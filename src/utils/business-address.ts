import { businessInfo } from "@/config/business-info";

/** Gives the address as one line, e.g. "12-3-456, Main Road, Hyderabad, Telangana 500001". */
export function buildFullAddress(): string {
  const { street, city, state, postalCode } = businessInfo.address;
  return `${street}, ${city}, ${state} ${postalCode}`;
}
