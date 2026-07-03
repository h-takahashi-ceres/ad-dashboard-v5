import Topbar from "@/components/Topbar";
import ProjectTabs from "./project-tabs";

export default function ProjectKpiPage() {
  return (
    <>
      <Topbar title="案件KPI進捗" subtitle="キャンペーン・広告セット・広告単位のパフォーマンス" />
      <main className="flex flex-1 flex-col gap-6 p-7">
        <ProjectTabs />
      </main>
    </>
  );
}
