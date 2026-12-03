import type { Metadata } from "next";
import XparSite from "../../xpar-site";

export const metadata: Metadata = {
  title: "X-300 Environmental Monitor",
  description:
    "X-300 environmental monitoring and industrial data acquisition for greenhouses and indoor growing, with CO₂, temperature, humidity, pressure and RS485 / Modbus RTU."
};

export default function Page() {
  return <XparSite path="/products/x300" />;
}
