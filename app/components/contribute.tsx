import Link from "next/link";

export default function ContributionsSection() {
  return (
    <section id="contribute" className="px-6 py-12 text-center scroll-mt-20">
      <h2 className="text-7xl flex px-6 mb-0" style={{ fontFamily: '"Road Rage", sans-serif' }}>Contributions are Welcome!</h2>
      <p className="mb-8 text-2xl flex px-6" style={{ fontFamily: "'Rockwell', 'Serif', serif" }}>
        openCSE is community-driven. Want to add or improve docs? Contribute on GitHub.
      </p>
      <div className="mt-6 px-6 flex flex-col md:flex-row gap-8 w-full">
        <img src="/Contribute.png" alt="GitHub Issues" className="w-full md:w-[40%] " />
        <div className="text-left w-full md:w-[60%]">
          <h3 className="font-semibold w-full text-5xl mb-4" style={{ fontFamily: "'Rockwell', 'Serif', serif" }}>Browse and Tackle Issues</h3>
          <p className="mt-2 text-2xl w-full" style={{ fontFamily: "'Rockwell', 'Serif', serif" }}>
            Check out the available issues on our <span className="underline"><Link href="https://github.com/pushkarscripts/openCSE/issues">GitHub repository</Link></span>. Pick one to work on, or raise your own if you spot something new!
          </p>
          <ul className="list-disc md:w-[60%] ml-5 text-2xl mt-3 space-y-1" style={{ fontFamily: "'Rockwell', 'Serif', serif" }}>
            <li>Find beginner-friendly and advanced issues</li>
            <li>Discuss solutions and get feedback</li>
            <li>Help us improve by reporting bugs or suggesting features</li>
          </ul>
          <p className="mt-6 text-2xl" style={{ fontFamily: "'Rockwell', 'Serif', serif" }}>
            Every contribution, big or small, helps make openCSE better for everyone. Join us in building a great resource for CSE students!
          </p>
        </div>
      </div>

      {/* How to Contribute Steps */}
      <div className="mt-12 px-6 text-left">
        <h3 className="font-semibold text-5xl mb-8" style={{ fontFamily: "'Rockwell', 'Serif', serif" }}>
          How to Contribute
        </h3>
        <ol className="text-2xl space-y-5" style={{ fontFamily: "'Rockwell', 'Serif', serif" }}>
          <li className="flex items-start gap-4">
            <span className="flex-shrink-0 w-9 h-9 bg-[#d2b48c] text-[#1B0D00] rounded-full flex items-center justify-center font-bold text-lg">
              1
            </span>
            <span>
              <strong>Fork &amp; Clone</strong> — Fork the repository on GitHub and clone it to your local machine.
            </span>
          </li>
          <li className="flex items-start gap-4">
            <span className="flex-shrink-0 w-9 h-9 bg-[#d2b48c] text-[#1B0D00] rounded-full flex items-center justify-center font-bold text-lg">
              2
            </span>
            <span>
              <strong>Pick an Issue</strong> — Browse open issues or open a new one to discuss your idea before starting.
            </span>
          </li>
          <li className="flex items-start gap-4">
            <span className="flex-shrink-0 w-9 h-9 bg-[#d2b48c] text-[#1B0D00] rounded-full flex items-center justify-center font-bold text-lg">
              3
            </span>
            <span>
              <strong>Create a Branch</strong> — Make a dedicated branch for your change (e.g. <code className="bg-[#2b1b0e] px-2 py-0.5 rounded text-xl">feat/topic-name</code>).
            </span>
          </li>
          <li className="flex items-start gap-4">
            <span className="flex-shrink-0 w-9 h-9 bg-[#d2b48c] text-[#1B0D00] rounded-full flex items-center justify-center font-bold text-lg">
              4
            </span>
            <span>
              <strong>Open a Pull Request</strong> — Push your branch and submit a PR against <code className="bg-[#2b1b0e] px-2 py-0.5 rounded text-xl">main</code>. A maintainer will review it shortly.
            </span>
          </li>
        </ol>
        <Link
          href="https://github.com/pushkarscripts/openCSE/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-10 px-8 py-3 bg-[#d2b48c] text-[#1B0D00] font-bold text-2xl hover:opacity-90 transition"
          style={{ fontFamily: "'Rockwell', 'Serif', serif" }}
        >
          Browse Issues on GitHub →
        </Link>
      </div>
    </section>
  );
}
