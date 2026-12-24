import {
  AI_NATIVE_STACK,
  ARTICLES_AND_VIDEOS,
  BOOKS,
  DESIGN_PROTOTYPING_TOOLS,
  OTHER_TOOLS,
  type BookItem,
} from "@/lib/resources";

function BookCover({ book }: { book: BookItem }) {
  return (
    <div
      title={`${book.title} — ${book.author}`}
      className="relative aspect-[2/3] w-full rounded-[4px] overflow-hidden shadow-[0_10px_18px_-4px_rgba(0,0,0,0.55)]"
      style={{ backgroundColor: book.fallbackBg }}
    >
      {book.coverImage ? (
        <img
          src={book.coverImage}
          alt={`${book.title} by ${book.author}`}
          loading="lazy"
          decoding="async"
          className="size-full object-cover block"
        />
      ) : (
        <div
          className="size-full p-[10px] flex flex-col justify-between"
          style={{ color: book.fallbackInk }}
        >
          <span className="font-editorial text-[12px] leading-[1.2] font-medium line-clamp-4">
            {book.title}
          </span>
          <span className="font-geist text-[9px] uppercase tracking-[0.06em] opacity-80">
            {book.author}
          </span>
        </div>
      )}

      {/* Subtle realistic book-spine highlight along left edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[8px] bg-gradient-to-r from-black/25 via-white/15 to-transparent"
      />
    </div>
  );
}

export default function ResourcesClient() {
  const shelfRows: BookItem[][] = [];
  for (let i = 0; i < BOOKS.length; i += 5) {
    shelfRows.push(BOOKS.slice(i, i + 5));
  }

  return (
    <div className="flex flex-col gap-[84px]">
      {/* 1. Design & Prototyping — Rachel How Resource Cards */}
      <section className="flex flex-col gap-[24px]">
        <div className="flex flex-col gap-[4px]">
          <h2 className="font-editorial text-[30px] sm:text-[34px] leading-[1.18] text-[#0f172a] font-medium">
            Design &amp; Prototyping
          </h2>
          <p className="text-[15px] text-[#78716c]">
            The core canvases where systems, flows, and interfaces take shape.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[20px]">
          {DESIGN_PROTOTYPING_TOOLS.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              title={tool.note}
              className="group relative rounded-[20px] bg-[#f2f0ec] pt-[24px] pl-[24px] h-[340px] flex flex-col justify-between overflow-hidden transition-all duration-300 hover:bg-[#ece9e3]"
            >
              <h3 className="font-editorial text-[24px] leading-[1.2] text-[#0f172a] font-normal pr-[24px] z-10">
                {tool.name}
              </h3>

              {/* Bottom-right flush UI preview with Rachel How smooth scale on hover */}
              <div className="relative mt-[28px] ml-[12px] flex-1 rounded-tl-[14px] overflow-hidden bg-white shadow-[0_-6px_24px_-8px_rgba(15,23,42,0.14)]">
                <img
                  src={tool.previewImage}
                  alt={`${tool.name} interface preview`}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-left-top block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 2. AI-Native Stack — Rachel How "Favourite tools" macOS Dock */}
      <section className="flex flex-col gap-[20px]">
        <h2 className="font-editorial text-[30px] sm:text-[34px] leading-[1.18] text-[#0f172a] font-medium">
          AI-Native Stack
        </h2>

        <div className="inline-flex flex-wrap items-center gap-[12px] p-[12px] rounded-[24px] bg-[#ebe7df]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] w-fit">
          {AI_NATIVE_STACK.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              title={tool.name}
              aria-label={tool.name}
              className={`relative size-[56px] sm:size-[60px] rounded-[15px] overflow-hidden shadow-[0_6px_16px_-6px_rgba(15,23,42,0.28)] transition-transform duration-200 ease-out hover:scale-[1.1] hover:-translate-y-[4px] flex items-center justify-center ${
                tool.svgType ? "bg-[#0b0b0c] text-white" : "bg-white"
              }`}
            >
              {tool.svgType === "vercel" ? (
                <svg
                  width="26"
                  height="24"
                  viewBox="0 0 76 65"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
                </svg>
              ) : tool.svgType === "codex" ? (
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
                </svg>
              ) : tool.crop && tool.icon ? (
                <img
                  src={tool.icon}
                  alt={tool.name}
                  loading="lazy"
                  decoding="async"
                  className={`absolute max-w-none ${tool.crop}`}
                />
              ) : tool.icon ? (
                <img
                  src={tool.icon}
                  alt={tool.name}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover block"
                />
              ) : null}
            </a>
          ))}
        </div>
      </section>

      {/* 3. Other Tools — Uniform 2-Column Visual Grid */}
      <section className="flex flex-col gap-[24px]">
        <h2 className="font-editorial text-[30px] sm:text-[34px] leading-[1.18] text-[#0f172a] font-medium">
          Other Tools{" "}
          <span className="text-[#a8a29e] font-normal">
            I keep coming back to.
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
          {OTHER_TOOLS.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tool.name}
              style={{ backgroundColor: tool.darkBg ?? "#111827" }}
              className="group relative block h-[290px] rounded-[20px] overflow-hidden shadow-[0_14px_34px_-22px_rgba(15,23,42,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f172a] focus-visible:ring-offset-2"
            >
              {tool.previewImage ? (
                <>
                  <img
                    src={tool.previewImage}
                    alt={`${tool.name} preview`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover object-top block"
                  />
                  {/* Progressive bottom blur layer on hover (Rachel How style) */}
                  <img
                    src={tool.previewImage}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(transparent 52%, black 88%, black 100%)",
                      maskImage:
                        "linear-gradient(transparent 52%, black 88%, black 100%)",
                    }}
                    className="pointer-events-none absolute inset-0 size-full object-cover object-top block blur-[8px] scale-[1.06] opacity-0 transition-opacity duration-[350ms] group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                  />
                </>
              ) : (
                <div className="absolute inset-0 p-[28px] flex flex-col justify-between bg-gradient-to-br from-[#18181b] via-[#111113] to-[#27272a]">
                  <div className="flex items-center justify-between text-white/40 font-geist text-[11px] uppercase tracking-[0.12em]">
                    <span>W. Awards</span>
                    <span>Site of the Day</span>
                  </div>
                  <div className="font-editorial text-[52px] leading-none text-white/90 tracking-[-0.03em]">
                    W.
                  </div>
                  <div className="h-[24px]" />
                </div>
              )}

              {/* Dark gradient scrim fading in on hover */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.28) 54%, rgba(0,0,0,0.62) 100%)",
                }}
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[350ms] group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
              />

              {/* Headline only (fades in on hover) */}
              <div className="pointer-events-none absolute bottom-[22px] left-[22px] right-[68px] z-10 opacity-0 transition-opacity duration-[350ms] group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
                <h3 className="font-editorial text-[23px] leading-[1.2] text-white font-normal tracking-normal">
                  {tool.name}
                </h3>
              </div>

              {/* Frosted circular arrow button (fades in on hover) */}
              <span
                aria-hidden="true"
                className="absolute bottom-[18px] right-[18px] z-20 size-[36px] rounded-full bg-[#1c1c1e]/45 border border-white/30 backdrop-blur-[18px] backdrop-saturate-[1.2] shadow-[0_1px_2px_rgba(0,0,0,0.12)] text-white grid place-items-center opacity-0 transition-all duration-[350ms] group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 hover:bg-[#1c1c1e]/60 hover:border-white/45"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.5 10.5L10.5 3.5M10.5 3.5H4.75M10.5 3.5V9.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 4. Bookshelf — Pure Evan Elubah Wooden Bookshelf */}
      <section className="flex flex-col gap-[22px]">
        <h2 className="font-editorial text-[30px] sm:text-[34px] leading-[1.18] text-[#0f172a] font-medium">
          Bookshelf
        </h2>

        <div
          className="w-full rounded-[22px] overflow-hidden border border-[#5c3d24]/60 shadow-[0_24px_56px_-26px_rgba(45,28,14,0.55),inset_0_2px_0_rgba(255,235,205,0.18)]"
          style={{
            background:
              "repeating-linear-gradient(180deg, #8a623f 0px, #855d3b 3px, #7d5636 6px, #875f3d 10px)",
          }}
        >
          {/* Top Wooden Crown Molding */}
          <div
            aria-hidden="true"
            className="h-[18px] w-full border-b border-black/35"
            style={{
              background:
                "linear-gradient(180deg, #9d734d 0%, #7c5636 55%, #5b3c22 100%)",
            }}
          />

          {/* Shelf Rows */}
          <div className="flex flex-col">
            {shelfRows.map((row, rowIdx) => (
              <div key={rowIdx} className="flex flex-col">
                <div
                  className="px-[20px] sm:px-[36px] pt-[28px] pb-[6px] grid grid-cols-3 sm:grid-cols-5 gap-x-[16px] sm:gap-x-[24px] gap-y-[20px] items-end"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(28,16,7,0.34) 0%, rgba(28,16,7,0.06) 28%, rgba(28,16,7,0.18) 100%)",
                  }}
                >
                  {row.map((book) => (
                    <BookCover key={book.id} book={book} />
                  ))}
                </div>

                {/* 3D Wooden Shelf Plank Ledge */}
                <div
                  aria-hidden="true"
                  className="h-[18px] w-full border-t border-[#c49a6c]/45 border-b border-black/45 shadow-[0_8px_14px_-2px_rgba(20,10,3,0.45)]"
                  style={{
                    background:
                      "linear-gradient(180deg, #b08559 0%, #8c623d 55%, #654325 100%)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Articles & Videos Worth Watching — Clean Stacked Divided List */}
      <section className="flex flex-col gap-[22px]">
        <div className="flex flex-col gap-[4px]">
          <h2 className="font-editorial text-[30px] sm:text-[34px] leading-[1.18] text-[#0f172a] font-medium">
            Articles &amp; Videos Worth Watching
          </h2>
          <p className="text-[15px] text-[#78716c]">
            Reads and talks that sharpen product thinking, craft, and usability.
          </p>
        </div>

        <div className="flex flex-col divide-y divide-[#e7e5e4] border-t border-b border-[#e7e5e4]">
          {ARTICLES_AND_VIDEOS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-[20px] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#f0ede7]/45 -mx-[12px] px-[12px] rounded-[12px] transition-colors duration-200"
            >
              <div className="flex flex-col gap-[5px] min-w-0">
                <h3 className="text-[16px] font-semibold text-[#0f172a] leading-[1.35] group-hover:underline underline-offset-4 decoration-[#a8a29e]">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#57534e]">
                  {item.summary}
                </p>
              </div>

              <span className="inline-flex items-center gap-[5px] font-geist text-[13px] font-medium text-[#57534e] group-hover:text-[#0f172a] transition-colors shrink-0">
                <span>{item.actionLabel}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-[3px]"
                >
                  →
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
