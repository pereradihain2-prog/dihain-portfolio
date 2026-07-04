import { footer } from "@/content/site";
import Container from "@/components/ui/Container";
import LazyLottie from "@/components/ui/LazyLottie";

/** Footer — copyright, back-to-top, and the tiny car drive-by. */
export default function Footer() {
  const copyright = footer.copyrightTemplate.replace(
    "{year}",
    String(new Date().getFullYear())
  );

  return (
    <footer className="border-t border-line bg-carbon">
      <Container>
        {/* Lottie #2 of 3: the car drives across once when the footer enters view */}
        <LazyLottie src="/lottie/car.json" restFrame="last" className="w-full pt-6" />
        <div className="flex flex-col items-center justify-between gap-4 pb-10 pt-4 sm:flex-row">
          <p className="text-sm text-titanium">{copyright}</p>
          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-paper transition-colors duration-300 ease-engine hover:text-racing-hi"
          >
            {footer.backToTopLabel} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
