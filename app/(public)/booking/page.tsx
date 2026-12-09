"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, CheckCircle2, Clock, XCircle, AlertCircle, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { formatCurrency } from "@/lib/utils";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { BookingResultSkeleton } from "@/app/component/ui/skeleton";

export default function BookingLookupPage() {
  const [bookingCode, setBookingCode] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState<any>(null);
  const [error, setError] = useState("");

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingCode.trim() || !identifier.trim()) {
      setError("Please enter both your booking code and contact detail (email or WhatsApp).");
      return;
    }

    setLoading(true);
    setError("");
    setBooking(null);

    try {
      const res = await fetch("/api/bookings/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingCode: bookingCode.trim(),
          identifier: identifier.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Reservation not found or verification details did not match.");
      }
      setBooking(data.booking);
    } catch (err: any) {
      setError(err.message || "Failed to find reservation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-secondary-50 dark:bg-secondary-950 text-secondary-950 dark:text-white min-h-screen pb-24">
      {/* HERO */}
      <section className="relative h-[35vh] min-h-64 flex items-center justify-center text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/the-best-view-of-kawah.webp')" }}
        >
          <div className="absolute inset-0 bg-secondary-950/75"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 mt-8">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Check Your Reservation Status
          </h1>
          <p className="text-sm text-secondary-200 mt-2">
            Enter your booking code and verification details to view your reservation status securely.
          </p>
        </div>
      </section>

      {/* SEARCH BOX */}
      <div className="max-w-2xl mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white dark:bg-secondary-900 rounded-3xl p-6 sm:p-8 shadow-xl border border-secondary-200 dark:border-secondary-800">
          <form onSubmit={handleLookup} className="space-y-4">
            <div>
              <label className="block text-xs font-black text-secondary-950 dark:text-secondary-200 uppercase tracking-wider mb-1.5">
                Official Booking Code <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={bookingCode}
                onChange={(e) => setBookingCode(e.target.value.toUpperCase())}
                placeholder="e.g. IJN-20260925-B101"
                className="w-full px-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-2xl text-sm font-mono font-bold uppercase tracking-wider text-secondary-950 dark:text-white placeholder:text-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-secondary-950 dark:text-secondary-200 uppercase tracking-wider mb-1.5">
                Verification (Email or WhatsApp Number) <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. your.email@example.com or 081234567890"
                  className="grow px-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-2xl text-sm font-medium text-secondary-950 dark:text-white placeholder:text-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-primary-500 hover:bg-primary-400 text-secondary-950 font-black text-sm rounded-2xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shrink-0"
                >
                  <Search className="w-4 h-4" />
                  <span>{loading ? "Verifying..." : "Track Booking"}</span>
                </button>
              </div>
            </div>
          </form>

          {/* Quick Demo Codes */}
          <div className="mt-6 pt-4 border-t border-secondary-100 dark:border-secondary-800 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-secondary-500 dark:text-secondary-400 font-medium">Sample Demo Codes:</span>
            <button
              type="button"
              onClick={() => {
                setBookingCode("IJN-20260925-B101");
                setIdentifier("081234567801");
              }}
              className="px-2.5 py-1 rounded-lg bg-secondary-100 dark:bg-secondary-800 hover:bg-primary-100 dark:hover:bg-primary-500/20 font-mono font-bold text-secondary-800 dark:text-secondary-200 transition cursor-pointer"
            >
              IJN-20260925-B101
            </button>
            <button
              type="button"
              onClick={() => {
                setBookingCode("IJN-20260925-C202");
                setIdentifier("081234567802");
              }}
              className="px-2.5 py-1 rounded-lg bg-secondary-100 dark:bg-secondary-800 hover:bg-primary-100 dark:hover:bg-primary-500/20 font-mono font-bold text-secondary-800 dark:text-secondary-200 transition cursor-pointer"
            >
              IJN-20260925-C202
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600 dark:text-red-400" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* LOADING SKELETON */}
      {loading && <BookingResultSkeleton />}

      {/* NEW RESERVATION CTA WHEN NO SEARCH PERFORMED */}
      {!loading && !booking && (
        <div className="max-w-2xl mx-auto px-4 mt-8">
          <div className="bg-white/80 dark:bg-secondary-900/90 backdrop-blur-sm rounded-3xl p-6 border border-secondary-200 dark:border-secondary-800 text-center space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
              Don't Have a Reservation Yet?
            </span>
            <h2 className="text-lg font-black text-secondary-950 dark:text-white">
              Begin Your Adventure to the Blue Fire Today
            </h2>
            <p className="text-xs text-secondary-600 dark:text-secondary-300 max-w-md mx-auto">
              Choose from our midnight hiking adventures, private family tours, or Bali return overland packages.
            </p>
            <div className="pt-2">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-secondary-950 dark:bg-primary-500 hover:bg-primary-500 dark:hover:bg-primary-400 hover:text-secondary-950 text-white dark:text-secondary-950 font-bold text-xs transition shadow-sm"
              >
                <span>Explore Tour Packages Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* SEARCH RESULTS */}
      {booking && (
        <div className="max-w-3xl mx-auto px-4 mt-10">
          <div className="bg-white dark:bg-secondary-900 rounded-3xl p-6 sm:p-8 border border-secondary-200 dark:border-secondary-800 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-secondary-100 dark:border-secondary-800 gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-bold text-secondary-500 dark:text-secondary-400 uppercase tracking-wider block">
                    Reservation Details
                  </span>
                  {booking.bookingType === "CUSTOM" && (
                    <span className="px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 font-extrabold text-[10px] uppercase">
                      Custom Expedition
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-black text-secondary-950 dark:text-white">{booking.packageName}</h3>
                <span className="text-xs font-mono font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-500/15 px-2.5 py-1 rounded-md inline-block mt-2">
                  {booking.bookingCode}
                </span>
              </div>
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    booking.status === "CONFIRMED"
                      ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300"
                      : booking.status === "COMPLETED"
                      ? "bg-blue-100 dark:bg-[#1B363D]/60 text-blue-800 dark:text-secondary-200"
                      : booking.status === "CANCELLED"
                      ? "bg-red-100 dark:bg-red-950/60 text-red-800 dark:text-red-300"
                      : "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300"
                  }`}
                >
                  {booking.status === "CONFIRMED" && <CheckCircle2 className="w-3.5 h-3.5" />}
                  {booking.status === "PENDING" && <Clock className="w-3.5 h-3.5" />}
                  {booking.status === "CANCELLED" && <XCircle className="w-3.5 h-3.5" />}
                  Status: {booking.status}
                </span>
              </div>
            </div>

            {/* Custom Trip Details Card */}
            {booking.customDetails && (() => {
              let parsed: any = null;
              try {
                parsed = typeof booking.customDetails === "string" ? JSON.parse(booking.customDetails) : booking.customDetails;
              } catch {}
              if (!parsed) return null;

              return (
                <div className="mb-6 p-4 rounded-2xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200/80 dark:border-purple-800/70 text-xs space-y-3">
                  <span className="text-[11px] font-black uppercase tracking-wider text-purple-900 dark:text-purple-300 block">
                    Customized Itinerary & Logistics
                  </span>

                  {parsed.destinations && Array.isArray(parsed.destinations) && (
                    <div>
                      <span className="text-secondary-500 dark:text-secondary-400 text-[10px] font-bold block mb-1">
                        Destinations Included:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {parsed.destinations.map((d: any, idx: number) => (
                          <span
                            key={idx}
                            className="bg-white dark:bg-secondary-900 border border-purple-200 dark:border-purple-800 text-purple-950 dark:text-purple-200 font-bold px-2.5 py-1 rounded-lg text-xs"
                          >
                            📍 {d.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-purple-200/60 dark:border-purple-800/60">
                    <div>
                      <span className="text-secondary-500 dark:text-secondary-400 text-[10px] block">Duration:</span>
                      <span className="font-bold text-secondary-900 dark:text-white">
                        {parsed.durationName || "Not specified"}
                      </span>
                    </div>
                    <div>
                      <span className="text-secondary-500 dark:text-secondary-400 text-[10px] block">Transportation:</span>
                      <span className="font-bold text-secondary-900 dark:text-white">
                        {parsed.transportName || "Not specified"}
                      </span>
                    </div>
                    <div>
                      <span className="text-secondary-500 dark:text-secondary-400 text-[10px] block">Tour Guide:</span>
                      <span className="font-bold text-secondary-900 dark:text-white">
                        {parsed.guideName || "Not specified"}
                      </span>
                    </div>
                    {parsed.addonsList && parsed.addonsList.length > 0 && (
                      <div>
                        <span className="text-secondary-500 dark:text-secondary-400 text-[10px] block">Add-ons:</span>
                        <span className="font-bold text-secondary-900 dark:text-white">
                          {parsed.addonsList.map((a: any) => a.name).join(", ")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-6">
              <div className="p-4 rounded-2xl bg-secondary-50 dark:bg-secondary-800/70 border border-secondary-200/60 dark:border-secondary-700/60 space-y-1">
                <span className="text-secondary-500 dark:text-secondary-400 block">Customer Name:</span>
                <p className="font-bold text-secondary-950 dark:text-white text-sm">{booking.customerName}</p>
                <p className="text-secondary-600 dark:text-secondary-300">WhatsApp: {booking.whatsappNumber}</p>
              </div>

              <div className="p-4 rounded-2xl bg-secondary-50 dark:bg-secondary-800/70 border border-secondary-200/60 dark:border-secondary-700/60 space-y-1">
                <span className="text-secondary-500 dark:text-secondary-400 block">Departure Date:</span>
                <p className="font-bold text-secondary-950 dark:text-white text-sm">{booking.departureDate}</p>
                <p className="text-secondary-600 dark:text-secondary-300">Participants: {booking.numParticipants} Person(s)</p>
              </div>

              <div className="p-4 rounded-2xl bg-secondary-50 dark:bg-secondary-800/70 border border-secondary-200/60 dark:border-secondary-700/60 space-y-1">
                <span className="text-secondary-500 dark:text-secondary-400 block">Pickup Location:</span>
                <p className="font-bold text-secondary-950 dark:text-white text-sm">{booking.pickupLocation || "Banyuwangi Area"}</p>
              </div>

              {booking.bookingType === "CUSTOM" ? (
                <div className="p-4 rounded-2xl bg-secondary-50 dark:bg-secondary-800/70 border border-secondary-200/60 dark:border-secondary-700/60 space-y-1">
                  <span className="text-secondary-500 dark:text-secondary-400 block">Custom Quote:</span>
                  <p className="font-bold text-secondary-950 dark:text-white text-sm">
                    Our travel team will contact you with a personalized proposal.
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-secondary-50 dark:bg-secondary-800/70 border border-secondary-200/60 dark:border-secondary-700/60 space-y-1">
                  <span className="text-secondary-500 dark:text-secondary-400 block">Total Tour Price:</span>
                  <p className="font-black text-primary-600 dark:text-primary-400 text-base">
                    {formatCurrency(booking.finalPrice || booking.totalPrice)}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-secondary-100 dark:border-secondary-800 flex flex-col sm:flex-row gap-3 justify-end">
              <a
                href={getWhatsAppLink(
                  `Hello Mount Ijen Tour Admin! I would like to inquire about my booking with code: *${booking.bookingCode}*. Thank you.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Contact Admin About This Booking</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
