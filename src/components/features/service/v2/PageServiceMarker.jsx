"use client";

import { useEffect } from "react";
import { useBookingFormContext } from "@/context/BookingFormContext";

// Tells the enquiry form which service page is open, so "Make an Enquiry" opens with that service preselected.
export default function PageServiceMarker({ id }) {
  const { setPageService } = useBookingFormContext();
  useEffect(() => {
    setPageService(id ?? null);
    return () => setPageService(null);
  }, [id, setPageService]);
  return null;
}
