import { DemoProvider } from "@/providers/demoProvider";
import { GoogleRoutesProvider } from "@/providers/googleProvider";
import { TomTomProvider } from "@/providers/tomtomProvider";

export function providers() {
  return [new DemoProvider(), new GoogleRoutesProvider(), new TomTomProvider()];
}
