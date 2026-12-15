import { businessInfo } from "@/config/business-info";

const ENQUIRY_SERVICE_ADDRESS = "https://api.web3forms.com/submit";

export type Enquiry = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

/**
 * Sends the enquiry to our email through Web3Forms (a free service, so we need no server).
 * Gives back true when it was sent, and false when something went wrong.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<boolean> {
  try {
    const response = await fetch(ENQUIRY_SERVICE_ADDRESS, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: businessInfo.contact.enquiryFormAccessKey,
        subject: `New enquiry from ${businessInfo.name} website`,
        from_name: businessInfo.name,
        ...enquiry,
      }),
    });

    const result = await response.json();
    return result.success === true;
  } catch {
    return false;
  }
}
