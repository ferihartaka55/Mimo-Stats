export function Footer() {
  const dataSources = [
    {
      name: "Build By ferihartaka55",
      url: "https://github.com/ferihartaka55/Mimo-Stats",
    }
  ]

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            MiMo Stats Dashboard
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] text-muted-foreground">
          {dataSources.map((source) => (
            <a
              key={source.name}
              href={source.url}
              className="hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              {source.name}
            </a>
          ))}
          | with MiMo-v2.5-pro
        </div>
      </div>
    </footer>
  )
}
