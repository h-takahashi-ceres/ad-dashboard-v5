import Topbar from "@/components/Topbar";
import Card from "@/components/Card";
import Badge from "@/components/Badge";
import { projects, users, mediaList, roleScope } from "@/lib/mock-data";

function yen(n) {
  return "¥" + n.toLocaleString("ja-JP");
}

export default function SettingsPage() {
  return (
    <>
      <Topbar title="権限・設定" subtitle="案件登録・権限管理・媒体連携" />
      <main className="flex flex-1 flex-col gap-8 p-7">
        {/* 案件登録フォーム */}
        <div>
          <p className="mb-3 text-[13px] font-semibold text-slate-800">新規案件登録</p>
          <Card>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="mb-1 text-[11px] text-slate-500">案件名</p>
                <input
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-[13px]"
                  placeholder="例）ABCコスメ 新規獲得キャンペーン"
                  readOnly
                />
              </div>
              <div>
                <p className="mb-1 text-[11px] text-slate-500">担当者</p>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-[13px]">
                  {users
                    .filter((u) => u.role !== "クライアント")
                    .map((u) => (
                      <option key={u.id}>{u.name}</option>
                    ))}
                </select>
              </div>
              <div>
                <p className="mb-1 text-[11px] text-slate-500">ADTR</p>
                <input
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-[13px]"
                  placeholder="ADTR-00000"
                  readOnly
                />
              </div>
              <div>
                <p className="mb-1 text-[11px] text-slate-500">許容CPA</p>
                <input
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-[13px]"
                  placeholder="4500"
                  readOnly
                />
              </div>
              <div>
                <p className="mb-1 text-[11px] text-slate-500">月間目標Cost</p>
                <input
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-[13px]"
                  placeholder="3000000"
                  readOnly
                />
              </div>
              <div>
                <p className="mb-1 text-[11px] text-slate-500">月間目標CV</p>
                <input
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-[13px]"
                  placeholder="650"
                  readOnly
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <p className="mb-1 text-[11px] text-slate-500">広告アカウント（連携媒体）</p>
                <div className="flex flex-wrap gap-2">
                  {mediaList.map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-slate-200 px-3 py-1.5 text-[11px] text-slate-500"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <button className="mt-4 rounded-lg bg-navy-900 px-4 py-2 text-[13px] font-medium text-white">
              案件を登録する
            </button>
          </Card>
        </div>

        {/* 登録済み案件一覧 */}
        <div>
          <p className="mb-3 text-[13px] font-semibold text-slate-800">登録済み案件一覧</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card">
            <table className="w-full text-[13px]">
              <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">案件名</th>
                  <th className="px-4 py-3 text-left font-medium">担当者</th>
                  <th className="px-4 py-3 text-left font-medium">媒体</th>
                  <th className="px-4 py-3 text-right font-medium">許容CPA</th>
                  <th className="px-4 py-3 text-right font-medium">月間目標Cost</th>
                  <th className="px-4 py-3 text-left font-medium">状態</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50/60">
                    <td className="max-w-[200px] truncate px-4 py-3 font-medium text-slate-800">
                      {p.name}
                    </td>
                    <td className="px-4 py-3 text-slate-500">{p.owner}</td>
                    <td className="px-4 py-3 text-slate-500">{p.media.join(" / ")}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{yen(p.targetCpa)}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{yen(p.targetCost)}</td>
                    <td className="px-4 py-3">
                      <Badge tone={p.status === "進行中" ? "success" : "neutral"}>
                        {p.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 権限管理 */}
        <div>
          <p className="mb-3 text-[13px] font-semibold text-slate-800">権限管理</p>
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {Object.keys(roleScope).map((role) => (
              <Card key={role}>
                <p className="text-[13px] font-semibold text-slate-800">{role}</p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                  {roleScope[role]}
                </p>
              </Card>
            ))}
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card">
            <table className="w-full text-[13px]">
              <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">名前</th>
                  <th className="px-4 py-3 text-left font-medium">メールアドレス</th>
                  <th className="px-4 py-3 text-left font-medium">権限</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-t border-slate-100 hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-medium text-slate-800">{u.name}</td>
                    <td className="px-4 py-3 text-slate-500">{u.email}</td>
                    <td className="px-4 py-3">
                      <Badge tone={u.role === "管理者" ? "default" : "neutral"}>{u.role}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 媒体連携 */}
        <div>
          <p className="mb-3 text-[13px] font-semibold text-slate-800">媒体連携</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mediaList.map((m) => (
              <Card key={m} className="flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-medium text-slate-800">{m}</p>
                  <p className="text-[10px] text-slate-400">API連携</p>
                </div>
                <Badge tone="success">連携中</Badge>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
