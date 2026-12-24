import { ThemeProvider } from "./lib/theme";
import { SiteNav } from "./components/site-nav";
import { Hero } from "./components/hero";
import { StatsStrip } from "./components/stats-strip";
import { CdnSection } from "./components/cdn-section";
import { InstallSection } from "./components/install-section";
import { StandardSection } from "./components/standard-section";
import { ExtensionsSection } from "./components/extensions-section";
import { LibrariesSection } from "./components/libraries-section";
import { ContributeSection } from "./components/contribute-section";
import { SiteFooter } from "./components/site-footer";

export default function App() {
  return (
    <ThemeProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-card focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-lg"
      >
        跳到主要内容
      </a>
      <SiteNav />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <StatsStrip />
        <CdnSection />
        <InstallSection />
        <StandardSection />
        <ExtensionsSection />
        <LibrariesSection />
        <ContributeSection />
      </main>
      <SiteFooter />
    </ThemeProvider>
  );
}
