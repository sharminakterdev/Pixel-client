import PaymentCancelledClient from "@/app/component/checkout/payment-cancelled-client";

export default async function PaymentCancelledPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;
  return <PaymentCancelledClient sessionId={sessionId} />;
}
