import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Rate Limit Visualizer – Real-Time Dashboard",
  description: "Visual dashboard for API rate limit monitoring across multiple services. Real-time charts, alerts, and historical data for SaaS developers and DevOps teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="94ef1f02-3572-4962-aef6-122ebfd452a4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
