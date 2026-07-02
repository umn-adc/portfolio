import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>
          Built with <span className="text-accent-2">Next.js</span> +{" "}
          <span className="text-accent-2">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}
