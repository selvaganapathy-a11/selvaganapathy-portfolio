
import Reveal from "@/components/Reveal";
export default function Footer() {
  return (
    <>
    <Reveal>
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-white/60 md:flex-row">
        <p>© {new Date().getFullYear()} Selvaganapathy. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="https://github.com/" target="_blank" className="hover:text-violet-400">
            GitHub
          </a>
          <a href="https://linkedin.com/" target="_blank" className="hover:text-violet-400">
            LinkedIn
          </a>
          <a href="mailto:Selvaganapathy7743@gmail.com" className="hover:text-violet-400">
            Email
          </a>
        </div>
      </div>
    </footer>
    </Reveal>
    </>
  );
}