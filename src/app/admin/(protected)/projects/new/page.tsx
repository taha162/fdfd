import { createProject } from "@/features/admin/projects/actions";
import { ProjectForm } from "@/features/admin/projects/project-form";
import { AdminPageHeader } from "@/features/admin/ui";

export default function NewProjectPage() {
  return (
    <>
      <AdminPageHeader
        title="New project"
        description="Starts as a draft — publish when the case study is ready. Images can be added after creation."
      />
      <ProjectForm action={createProject} submitLabel="Create project" />
    </>
  );
}
