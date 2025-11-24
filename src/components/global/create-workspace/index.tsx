"use client"

import { getUserWorkspaces } from "@/actions/workspace"
import { useQueryData } from "@/hooks/use-query-data"
import Modal from "../modal"
import { Button } from "@/components/ui/button"
import FolderPlusDuotine from "@/components/icons/folder-plus-duotone"
import WorkspaceForm from "@/components/forms/workspace-form"

export default function CreateWorkspace() {
  const { data } = useQueryData(["user-workspaces"], getUserWorkspaces)

  const { data: plan } = data as {
    status: number,
    data: {
      subscription: {
        plan: "FREE" | "PRO"
      } | null
    }
  }

  if (plan.subscription?.plan === "FREE") {
    return <></>
  }

  if (plan.subscription?.plan === "PRO") {
    return (
      <Modal
        title="Create a Workspace"
        description="Workspace helps you collaborate with team members and manage projects. You are assigned a default personal workspace when you sign up."
        trigger={
          <Button className="bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white flex items-center gap-2 py-6 px-4 rounded-xl shadow-lg shadow-[#7320DD]/20 hover:shadow-xl hover:shadow-[#7320DD]/30 transition-all duration-300 hover:scale-105">
            <FolderPlusDuotine />
            Create a Workspace
          </Button>
        }
      >
        <WorkspaceForm />
      </Modal>
    )
  }
}