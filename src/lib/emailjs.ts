export type BookingEmailParams = {
  bookingId?: string;
  guestName: string;
  guestEmail: string;
  whatsappNumber: string;
  guestCount: number;
  bookingDate: string;
  session: string;
  sessionTime: string;
  pickupLocation: string;
  dietaryNotes: string;
  totalAmount: string;
};

export type ContactEmailParams = {
  name: string;
  email: string;
  whatsappNumber: string;
  message: string;
};

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

function describeEmailJsFailure(status: number, responseText: string) {
  const reason = responseText.trim();
  const normalizedReason = reason.toLowerCase();

  if (
    status === 412 &&
    (normalizedReason.includes("gmail") ||
      normalizedReason.includes("insufficient authentication scopes") ||
      normalizedReason.includes("invalid grant"))
  ) {
    return `EmailJS cannot authenticate with the connected Gmail service. Reconnect that service in the EmailJS dashboard, then try again. (${reason})`;
  }

  if (status === 412) {
    return `EmailJS rejected the connected email service. Check or reconnect the service in the EmailJS dashboard, then try again.${reason ? ` (${reason})` : ""}`;
  }

  return reason || `EmailJS request failed with status ${status}.`;
}

export async function sendBookingRequest(params: BookingEmailParams) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("Email service is not configured.");
  }

  const templateParams = {
    // Matches the booking reference placeholder in the EmailJS template.
    order_id:
      params.bookingId ?? `NCC-${Date.now().toString(36).toUpperCase()}`,
    // Descriptive names for the booking template.
    guest_name: params.guestName,
    guest_email: params.guestEmail,
    whatsapp_number: params.whatsappNumber,
    guest_count: String(params.guestCount),
    booking_date: params.bookingDate,
    class_session: params.session,
    session_time: params.sessionTime,
    pickup_location: params.pickupLocation,
    dietary_notes: params.dietaryNotes,
    total_amount: params.totalAmount,
    // Common aliases make the template easier to configure in EmailJS.
    name: params.guestName,
    email: params.guestEmail,
    phone: params.whatsappNumber,
    guests: String(params.guestCount),
    date: params.bookingDate,
    time: params.sessionTime,
    session: `${params.session} (${params.sessionTime})`,
    message: params.dietaryNotes,
    reply_to: params.guestEmail,
  };

  const response = await fetch(EMAILJS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: templateParams,
    }),
  });

  if (!response.ok) {
    const responseText = (await response.text()).trim();
    throw new Error(describeEmailJsFailure(response.status, responseText));
  }
}

export async function sendContactMessage(params: ContactEmailParams) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("Contact email service is not configured.");
  }

  const templateParams = {
    name: params.name,
    email: params.email,
    whatsapp: params.whatsappNumber,
    whatsapp_number: params.whatsappNumber,
    message: params.message,
    reply_to: params.email,
  };

  const response = await fetch(EMAILJS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: templateParams,
    }),
  });

  if (!response.ok) {
    const responseText = (await response.text()).trim();
    throw new Error(describeEmailJsFailure(response.status, responseText));
  }
}
