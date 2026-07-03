"use client";

import { useState } from "react";
import Card from "@/components/Card";
import { campaigns, adSets, ads, projects } from "@/lib/mock-data";

function yen(n) {
  return "¥" + n.toLocaleString("ja-JP");
}

const TABS = [
  { key: "campaign", label: "キャンペーン", rows: campaigns },
  { key: "adset", label: "広告セット", rows: adSets },
  { key: "ad", label: "広告", rows: ads },
];

const SUMMARY_FIELDS = ["Cost", "CPA", "CTR", "CPC", "CPM", "MCV", "MCVR", "MCPA", "CV", "CVR"];

export default function ProjectTabs() {
  const [tabKey, setTabKey] = useState(TABS[0].key);
  const project = projects[0];
  const activeTab = TABS.find((t) => t.key === tabKey);
  const topAds = tabKey === "ad" ? [...ads].sort((a, b) => a.cpa - b.cpa).slice(0, 5) : [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-700">
          {projects.map((p) => (
            <option key={p.id}>{p.name}</option>
          ))}
        </select>
        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-700">
          <option>今月</option>
          <option>先月</option>
          <option>今週</option>
          <option>任意期間</option>
        </select>
        <p className="text-[11px] text-slate-400">
          許容CPA: {yen(project.targetCpa)} ／ 月間目標Cost: {yen(project.targetCost)}
        </p>
      </div>

      <div className="inline-flex w-fit gap-1 rounded-lg bg-slate-100 p-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTabKey(t.key)}
            className={
              "rounded-md px-4 py-1.5 text-[13px] font-medium transition-colors " +
              (tabKey === t.key
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700")
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* サマリーカード */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {SUMMARY_FIELDS.map((label, i) => (
          <Card key={label}>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
              {label}
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {label.includes("R") || label === "CTR"
                ? (1.5 + i * 0.3).toFixed(1) + "%"
                : label === "Cost" || label.includes("CPA") || label === "CPC" || label === "CPM"
                ? yen(3000 + i * 400)
                : 50 + i * 8}
            </p>
          </Card>
        ))}
      </div>

      {/* 推移グラフ（シンプルな棒グラフ） */}
      <Card>
        <p className="mb-5 text-[13px] font-semibold text-slate-800">{activeTab.label}推移（Cost）</p>
        <div className="flex h-32 items-end gap-3">
          {[62, 78, 55, 90, 70, 85, 60].map((v, i) => (
            <div key={i} className="flex flex-1 items-end">
              <div className="w-full rounded-t-md bg-navy-900" style={{ height: v + "%" }} />
            </div>
          ))}
        </div>
      </Card>

      {/* 広告タブのみ: CPAランキング */}
      {tabKey === "ad" && (
        <div>
          <p className="mb-3 text-[13px] font-semibold text-slate-800">CPAランキング TOP5</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {topAds.map((ad, i) => (
              <Card key={ad.id} className="p-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-light text-[10px] font-bold text-accent-dark">
                    {i + 1}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ad.thumbnail} alt={ad.name} className="h-9 w-9 rounded-md object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-medium text-slate-800">{ad.name}</p>
                    <p className="text-[10px] text-slate-400">{ad.media}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">CPA</span>
                  <span className="font-semibold text-accent-dark">{yen(ad.cpa)}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* 一覧テーブル */}
      <div>
        <p className="mb-3 text-[13px] font-semibold text-slate-800">{activeTab.label}一覧</p>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card">
          <table className="w-full text-[13px]">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3 text-left font-medium">名前</th>
                <th className="px-4 py-3 text-left font-medium">媒体</th>
                <th className="px-4 py-3 text-right font-medium">Cost</th>
                <th className="px-4 py-3 text-right font-medium">CPA</th>
                <th className="px-4 py-3 text-right font-medium">CTR</th>
                <th className="px-4 py-3 text-right font-medium">CVR</th>
                <th className="px-4 py-3 text-right font-medium">CV</th>
              </tr>
            </thead>
            <tbody>
              {activeTab.rows.map((r) => (
                <tr key={r.id} className="border-t border-slate-100 hover:bg-slate-50/60">
                  <td className="max-w-[220px] truncate px-4 py-3 font-medium text-slate-800">{r.name}</td>
                  <td className="px-4 py-3 text-slate-500">{r.media}</td>
                  <td className="px-4 py-3 text-right text-slate-600">{yen(r.cost)}</td>
                  <td className="px-4 py-3 text-right text-slate-600">{yen(r.cpa)}</td>
                  <td className="px-4 py-3 text-right text-slate-600">{r.ctr}%</td>
                  <td className="px-4 py-3 text-right text-slate-600">{r.cvr}%</td>
                  <td className="px-4 py-3 text-right text-slate-600">{r.cv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
