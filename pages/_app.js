import { WagmiProvider } from "@wagmi";
import { RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { config } from "./lib/wagmi"

import "@rainbow-me/rainbowkit/styles.css";
import "../styles/globals.css";

const queryClient = new QueryClient();

function MyApp({ Component, pageProps }) {
  return(
    <>
      <head>
        <title>GaMarketplace</title>
        <meta 
          name = "description"
          content = "Marketplace for UGM students"
        />
        <link rel="icon" href="./public/logo.png" />
      </head>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider>
            <Component {...pageProps} />
            <Toaster 
              position="top-right" 
              toastOptions={{ 
                duration: 3000 ,
                style:{
                  background: "#363636",
                  color: "#fff",
                },
                success:{
                  duration: 5000,
                  theme:{
                    primary: "green",
                    secondary: "#fff",
                  },
                },
              }}
            />
          </RainbowKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </>
  );
}

export default MyApp;
