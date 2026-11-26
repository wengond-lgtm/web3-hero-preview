import type { Metadata } from "next";
import XparSite from "../../xpar-site";

export const metadata: Metadata = {
  title: "X-400 Multi-Parameter Environmental Sensor",
  description:
    "GX-X400 spectral measurement and climate monitoring for greenhouses and indoor farms, with PPFD, CO₂, temperature, humidity, pressure and Modbus RTU."
};

export default function Page() {
  return <XparSite path="/products/x400" />;
}
