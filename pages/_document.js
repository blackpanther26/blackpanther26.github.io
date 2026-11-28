import { Html, Head, Main, NextScript } from "next/document";
import { initializeTheme } from "../contexts/ThemeContext";

export default function Document() {
  return (
    <Html lang="en">
      <Head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></Head>
      <body><Main /><NextScript /></body>
    </Html>
  );
}
