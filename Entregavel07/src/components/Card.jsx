export function Card({ title, subtitle, description, footer, children }) {
  return (
    <article className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
      <div className="space-y-2">
        {subtitle && (
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {subtitle}
          </span>
        )}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white break-words">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
            {description}
          </p>
        )}
        {children}
      </div>

      {footer && (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
          {footer}
        </div>
      )}
    </article>
  );
}