import type { ProjectStatus } from "@/lib/project-form";

const look: Record<ProjectStatus, [string, string]> = {
  published: ["On the website", "bg-[#4f6b45] text-white"],
  placeholder: ["On the website, with placeholder pictures", "bg-[#8a5a24] text-white"],
  private: ["Private", "bg-white text-espresso ring-1 ring-espresso/20"],
};

export function ProjectStatusPill({ status }: { status: ProjectStatus }) {
  const [label, tone] = look[status];
  return <span className={`inline-block rounded-sm px-2 py-0.5 text-[0.75rem] font-medium ${tone}`}>{label}</span>;
}
