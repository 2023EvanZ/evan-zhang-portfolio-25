import { research } from './siteData'

export default function Research() {
  return (
    <section
      id="research"
      className="border-t border-white/[.09] px-6 py-20 md:px-16 md:py-[110px] lg:px-24"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-10 md:grid-cols-[200px_1fr] md:gap-16">
          <div className="font-mono text-[12px] font-medium uppercase leading-[1.6] tracking-[.2em] text-accent">
            Research
          </div>

          <div className="grid gap-px bg-white/[.09]">
            {research.map((item) => {
              const content = (
                <>
                  <div className="min-w-0">
                    <div className="font-serif text-[24px] font-normal text-white transition-colors group-hover:text-accent md:text-[26px]">
                      {item.title}
                    </div>
                    <div className="mt-2 font-mono text-[11px] leading-[1.7] text-accent">
                      {item.context}
                    </div>
                    <p className="mt-[10px] max-w-[620px] text-pretty text-[15px] leading-[1.7] text-fg/[.62]">
                      {item.desc}
                    </p>
                  </div>
                  <div className="min-w-0 break-words font-mono text-[12px] leading-[2] text-accent">
                    {item.tags}
                    <br />
                    {item.status}
                  </div>
                </>
              )

              return item.url ? (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid items-start gap-6 bg-bg py-[34px] transition-colors md:grid-cols-[minmax(0,1fr)_240px] md:gap-10"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={item.id}
                  className="grid items-start gap-6 bg-bg py-[34px] md:grid-cols-[minmax(0,1fr)_240px] md:gap-10"
                >
                  {content}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
