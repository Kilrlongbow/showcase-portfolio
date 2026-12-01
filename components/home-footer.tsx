import Link from "next/link";
import { CopyrightYear } from "@/components/footer";

const linkClass =
  "font-heading inline-flex min-h-11 items-center text-base decoration-steel decoration-2 underline-offset-4 hover:text-steel hover:underline lg:min-h-0";

/**
 * Slim footer for the home page, which has no room for the full footer: the
 * same navy and papaya as the site footer, the quick links and the copyright.
 * Fixed at 3rem high from lg, so the hero can reserve exactly that space.
 */
export function HomeFooter() {
  return (
    <footer className="bg-space text-papaya">
      <div className="mx-auto flex max-w-[1440px] flex-col-reverse gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:h-12 lg:py-0">
        <p className="text-xs text-papaya/70">
          © <CopyrightYear /> Eugene Chivurayise
          <span aria-hidden="true" className="mx-2 text-flag">
            /
          </span>
          Frontend developer, Fontys ICT
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            <li>
              <a href="#work" className={linkClass}>
                View work
              </a>
            </li>
            <li>
              <a href="https://github.com/Kilrlongbow" className={linkClass}>
                GitHub
              </a>
            </li>
            <li>
              <Link href="/about" className={linkClass}>
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
