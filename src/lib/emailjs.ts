export type BookingEmailParams = {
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

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

export async function sendBookingRequest(params: BookingEmailParams) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("Email service is not configured.");
  }

  const templateParams = {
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
    throw new Error(
      responseText || `EmailJS request failed with status ${response.status}.`,
    );
  }
}
