import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <>
      <RouterProvider
        router={router}
        fallbackElement={
          <div className="min-h-screen bg-background text-white flex items-center justify-center">
            <div className="text-sm uppercase tracking-[0.3em] text-primary">Loading</div>
          </div>
        }
      />
      <Toaster position="top-right" />
    </>
  );
}
