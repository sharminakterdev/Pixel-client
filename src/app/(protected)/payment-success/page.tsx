import PaymentSuccessClient from "@/app/component/checkout/payment-success-client";

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;
  return <PaymentSuccessClient sessionId={sessionId} />;
}
