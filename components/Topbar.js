export default function Topbar({ title, subtitle }) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-7">
      <div>
        <h1 className="text-[15px] font-semibold text-slate-900">{title}</h1>
        {subtitle && <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-xs font-semibold text-white">
          田
        </div>
        <div className="hidden text-xs leading-tight sm:block">
          <p className="font-medium text-slate-800">田中 太郎</p>
          <p className="text-slate-400">管理者</p>
        </div>
      </div>
    </header>
  );
}
