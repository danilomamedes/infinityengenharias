import { Suspense, lazy } from "react";

const LandingPage = lazy(() => import("@/features/landing/routes/landing.routes"));

export function App() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-paper" />}>
      <LandingPage />
    </Suspense>
  );
}

export default App;
