import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "react-query";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { TourProvider } from "./components/tour/TourProvider.jsx";
import { AuthContextProvider } from "./AuthContext.jsx";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 100000,
      cacheTime: 100000,
      retry: false
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router basename={import.meta.env.VITE_BASE_URL_ROUTE}>
      <AuthContextProvider>
        <TourProvider>
          <QueryClientProvider client={queryClient}>
            <App />
            <ToastContainer
              toastClassName={({ type }) =>
                type === "success"
                  ? "bg-black text-white rounded-lg border-2 border-green-500 shadow-xl shadow-green-500 "
                  : "bg-black text-white rounded-lg border-2 border-red-500 shadow-xl shadow-red-500"
              }
              hideProgressBar
              closeButton
              closeOnClick
              // progressClassName={'rounded-lg -top-6'}
              autoClose={4000}
              // bodyClassName={"text-white bg-black rounded-lg "}
            />
          </QueryClientProvider>
        </TourProvider>
      </AuthContextProvider>
    </Router>
  </StrictMode>
);
