import type { Metadata } from "next";
import XparSite from "../xpar-site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore XPAR spectral instruments and environmental monitors, including the X-200 spectrometer, X-300 environmental monitor and GX-X400 multi-parameter sensor."
};

export default function Page() {
  return <XparSite path="/products" />;
}
