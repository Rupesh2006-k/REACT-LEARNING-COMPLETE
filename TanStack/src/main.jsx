import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router"; // ✅ Correct import
import App from "./App.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={true} />
    </QueryClientProvider>
  </BrowserRouter>,
);



