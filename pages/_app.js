import { ThemeProvider } from "../contexts/ThemeContext";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "../styles/global.css";

export default function App({ Component, pageProps }) {
  return <ThemeProvider><Component {...pageProps} /></ThemeProvider>;
}
