import Topbar from "@/components/Topbar";
import Card from "@/components/Card";
import { creatives } from "@/lib/mock-data";

function yen(n) {
  return "¥" + n.toLocaleString("ja-JP");
}

export default function CreativesPage() {
  const ranked = [...creatives].sort((a, b) => a.cpa - b.cpa);

  return (
    <>
      <Topbar title="クリエイティブ分析" subtitle="媒体・種別・サイズ別のパフォーマンス比較" />
      <main className="flex flex-1 flex-col gap-6 p-7">
        {/* 検索条件 */}
        <Card className="flex flex-wrap items-center gap-3">
          <select className="rounded-lg border border-slate-200 px-3 py-2 text-[13px] text-slate-700">
            <option>すべての案件</option>
          </select>
          <select className="rounded-lg border border-slate-200 px-3 py-2 text-[13px] text-slate-700">
            <option>すべての媒体</option>
          </select>
          <input
            className="w-56 rounded-lg border border-slate-200 px-3 py-2 text-[13px] text-slate-700"
            placeholder="クリエイティブ名で検索"
            readOnly
          />
          <p className="ml-auto text-[11px] text-slate-400">{creatives.length}件</p>
        </Card>

        {/* CPAランキング */}
        <div>
          <p className="mb-3 text-[13px] font-semibold text-slate-800">CPAランキング</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card">
            <table className="w-full text-[13px]">
              <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">#</th>
                  <th className="px-4 py-3 text-left font-medium">クリエイティブ</th>
                  <th className="px-4 py-3 text-left font-medium">案件</th>
                  <th className="px-4 py-3 text-left font-medium">媒体</th>
                  <th className="px-4 py-3 text-right font-medium">CPA</th>
                </tr>
              </thead>
              <tbody>
                {ranked.map((c, i) => (
                  <tr key={c.id} className="border-t border-slate-100 hover:bg-slate-50/60">
                    <td className="px-4 py-3 text-slate-400">{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-slate-800">{c.name}</td>
                    <td className="px-4 py-3 text-slate-500">{c.project}</td>
                    <td className="px-4 py-3 text-slate-500">{c.media}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-800">{yen(c.cpa)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 画像一覧 */}
        <div>
          <p className="mb-3 text-[13px] font-semibold text-slate-800">画像一覧</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
            {creatives.map((c) => (
              <Card key={c.id} className="overflow-hidden p-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.thumbnail}
                  alt={c.name}
                  className="aspect-square w-full object-cover"
                />
                <div className="p-3">
                  <p className="truncate text-[12px] font-medium text-slate-800">{c.name}</p>
                  <p className="mt-0.5 truncate text-[10px] text-slate-400">{c.project}</p>
                  <div className="mt-2 grid grid-cols-3 gap-1 text-[10px]">
                    <div>
                      <p className="text-slate-400">CPA</p>
                      <p className="font-medium text-slate-700">{yen(c.cpa)}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">CTR</p>
                      <p className="font-medium text-slate-700">{c.ctr}%</p>
                    </div>
                    <div>
                      <p className="text-slate-400">CVR</p>
                      <p className="font-medium text-slate-700">{c.cvr}%</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
