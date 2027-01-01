export function Footer() {
  return (
    <footer className="max-w-4xl mx-auto w-full mt-16 pb-8 px-4 text-xs text-zinc-400 text-center">
      <p className="mb-4">
        made by{" "}
        <a
          href="https://durishettyvignesh.github.io/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-200 underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white/70 transition-colors"
        >
          Vignesh Durishetty
        </a>
      </p>
      <nav aria-label="Social media links" className="flex items-center justify-center gap-3">
        <a
          href="https://www.instagram.com/vigneshdurishetty/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="inline-flex size-9 items-center justify-center rounded-full text-white transition-transform hover:-translate-y-0.5"
          style={{ background: "linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)" }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/vigneshdurishetty"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="inline-flex size-9 items-center justify-center rounded-full bg-[#0A66C2] text-white transition-transform hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.46v6.28zM5.31 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.09 20.45H3.54V9h3.55v11.45z" />
          </svg>
        </a>
        <a
          href="https://in.pinterest.com/vigneshdurishetty/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pinterest"
          className="inline-flex size-9 items-center justify-center rounded-full bg-[#E60023] text-white transition-transform hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
            <path d="M12.4 2C6.7 2 4 5.8 4 9c0 2.1.8 4 2.5 4.7.3.1.5 0 .6-.3l.2-1c.1-.3 0-.4-.2-.7-.4-.5-.7-1.2-.7-2.1 0-2.7 2-5.1 5.2-5.1 2.8 0 4.4 1.7 4.4 4 0 3-1.3 5.5-3.3 5.5-1.1 0-1.9-.9-1.6-2 .3-1.3 1-2.8 1-3.8 0-.9-.5-1.6-1.5-1.6-1.2 0-2.1 1.2-2.1 2.8 0 1 .3 1.7.3 1.7L7.3 16c-.4 1.8-.1 4.1-.1 4.3 0 .1.2.2.3.1.1-.1 1.9-2.3 2.5-4.4l.7-2.6c.4.8 1.5 1.5 2.7 1.5 3.5 0 5.9-3.2 5.9-7.5C19.3 4.3 16.5 2 12.4 2z" />
          </svg>
        </a>
        <a
          href="https://github.com/durishettyvignesh"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="inline-flex size-9 items-center justify-center rounded-full bg-[#181717] text-white transition-transform hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
            <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.7-.3-5.5-1.3-5.5-6A4.7 4.7 0 0 1 5 8.7c-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1a4.7 4.7 0 0 1 1.3 3.3c0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.1c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
          </svg>
        </a>
        <a
          href="https://vigneshdurishetty.medium.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Medium"
          className="inline-flex size-9 items-center justify-center rounded-full bg-black text-white transition-transform hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
            <path d="M4 5.5h5.2l3.1 9.1 3.3-9.1H21v.8h-.8c-.6 0-.8.4-.8 1v9.4c0 .6.2 1 .8 1H21v.8h-7.1v-.8h.8c.6 0 .8-.4.8-1V8.1l-4 10.4h-.7L6.2 8.1v8.2c0 .9.3 1.4 1.2 1.4h.9v.8H2.9v-.8h.9c.9 0 1.2-.5 1.2-1.4V7.6c0-.7-.3-1.2-1.2-1.3H3V5.5h1z" />
          </svg>
        </a>
      </nav>
    </footer>
  );
}
