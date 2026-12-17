import type { Metadata } from "next";
import HomePage4 from "@/components/home4/HomePage4";

// Draft of the new homepage. Hidden from search engines until it replaces the live homepage.
export const metadata: Metadata = {
  title: "24/7 Mobile Tyre Fitting Oldham & Manchester | Direct Tyre Solutions",
  description:
    "Flat tyre or blowout? We come to you 24/7 across Greater Manchester, Cheshire, Lancashire & West Yorkshire. Average arrival 30–45 minutes. Call 07955 266 077.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return <HomePage4 />;
}
