import { Suspense } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookingFlowWrapper from "@/components/BookingFlowWrapper";

export const metadata = {
  title: "Get a Quote — UpFit",
  description:
    "Request a quote for your Apple CarPlay, dashcam or reverse camera installation. Mobile service across Australia.",
};

export default function BookPage() {
  return (
    <main>
      <Nav />
      <section className="px-10 py-16 min-h-screen">
        <div className="max-w-xl mx-auto mb-12 text-center">
          <h1 className="font-serif text-4xl font-normal mb-3">
            Request a quote
          </h1>
          <p className="text-upfit-muted text-base">
            Tell us about your vehicle and location. We&apos;ll confirm pricing and availability within 2 hours.
          </p>
        </div>
        <Suspense fallback={<div className="text-upfit-muted text-sm text-center">Loading...</div>}>
          <BookingFlowWrapper />
        </Suspense>
      </section>
      <Footer />
    </main>
  );
}
