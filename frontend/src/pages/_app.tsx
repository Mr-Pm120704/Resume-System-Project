"use client";

import React from "react";
import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { store } from "@/store";
import "../style/globals.css"; // ✅ your global styles

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <Component {...pageProps} />
    </Provider>
  );
}

export default MyApp;
