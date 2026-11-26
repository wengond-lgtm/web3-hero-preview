import type { Metadata } from "next";
import XparSite from "../xpar-site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore XPAR spectral instruments and environmental sensors, including the X-200 spectrometer and GX-X400 multi-parameter sensor for controlled environment agriculture."
};

export default function Page() {
  return <XparSite path="/products" />;
}
