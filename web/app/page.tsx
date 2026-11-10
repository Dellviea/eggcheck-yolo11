import { Suspense } from "react";
import Tray from "./tray";

export default function Home() {
  return (
    <Suspense>
      <Tray />
    </Suspense>
  );
}
