"use client"

import Image from "next/image"
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "../../ui/select"
import { usePathname, useRouter } from "next/navigation"
import { SelectGroup } from "@radix-ui/react-select"
import { Separator } from "../../ui/separator"
import { useQueryData } from "@/hooks/use-query-data"
import { getUserWorkspaces } from "@/actions/workspace"
import { NotificationProps, WorkspaceProps } from "@/types/index.type"
import Modal from "../modal"
import { Menu, PlusCircle } from "lucide-react"
import Search from "../search"
import { MENU_ITEMS } from "@/constants"
import SidebarItem from "../sidebar-item"
import { getUserNotifications } from "@/actions/user"
import WorkspacePlaceholder from "../workspace-placeholder"
import GlobalCard from "../global-card"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import InfoBar from "../info-bar"
import { useDispatch } from "react-redux"
import { WORKSPACES } from "@/redux/slices/workspaces"
import PaymentButton from "../payment-button"

type Props = {
  activeWorkspaceId: string
}

export default function Sidebar({ activeWorkspaceId }: Props) {
  // TODO: Add Upgrade button
  const router = useRouter()
  const pathName = usePathname()
  const dispatch = useDispatch()

  const { data, isFetched } = useQueryData(["user-workspaces"], getUserWorkspaces)
  const menuItems = MENU_ITEMS(activeWorkspaceId)

  const { data: notifications } = useQueryData(["user-notifications"], getUserNotifications)

  const { data: workspace } = data as WorkspaceProps;

  const { data: count } = notifications as NotificationProps

  const onChangeActiveWorkspace = (value: string) => {
    router.push(`/dashboard/${value}`)
  }

  const currentWorkspace = workspace?.workspace.find(
    (workspace) => workspace.id === activeWorkspaceId
  )

  if (isFetched && workspace) {
    dispatch(WORKSPACES({ workspaces: workspace.workspace }))
  }

  const SidebarSection = (
    <div className="bg-[#0a0a0a] border-r border-border/50 flex-none relative p-4 h-full w-[250px] flex flex-col gap-4 items-center overflow-hidden">
      <div className="bg-[#0a0a0a] p-4 flex gap-3 justify-center items-center mb-4 absolute top-0 left-0 right-0 z-[60] group cursor-pointer transition-transform hover:scale-105">
        <div className="relative">
          <Image
            src="/videmo.svg"
            alt="Logo"
            width={40}
            height={40}
            className="transition-transform group-hover:rotate-12"
          />
        </div>
        <p className="text-2xl font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] bg-clip-text text-transparent">
          Videmo
        </p>
      </div>
      <Select
        defaultValue={activeWorkspaceId}
        onValueChange={onChangeActiveWorkspace}
      >
        <SelectTrigger className="mt-16 text-foreground bg-card/50 backdrop-blur-sm border-border/50 hover:border-[#7320DD]/30 transition-colors duration-200">
          <SelectValue placeholder="Select a workspace" />
        </SelectTrigger>
        <SelectContent className="bg-card/95 backdrop-blur-xl border-border/50">
          <SelectGroup>
            <SelectLabel className="text-muted-foreground">
              Workspaces
            </SelectLabel>
            <Separator className="bg-border/50" />
            {workspace?.workspace.map((workspace) => (
              <SelectItem
                value={workspace.id}
                key={workspace.id}
                className="hover:bg-[#7320DD]/10 focus:bg-[#7320DD]/10 focus:text-[#7320DD]"
              >
                {workspace.name}
              </SelectItem>
            ))}
            {workspace?.members.length > 0 &&
              workspace?.members.map((workspace) => (
                workspace.WorkSpace && (
                  <SelectItem
                    value={workspace.WorkSpace.id}
                    key={workspace.WorkSpace.id}
                    className="hover:bg-[#7320DD]/10 focus:bg-[#7320DD]/10 focus:text-[#7320DD]"
                  >
                    {workspace.WorkSpace.name}
                  </SelectItem>
                )
              ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {currentWorkspace?.type === "PUBLIC" &&
        workspace.subscription?.plan === "PRO" && (
          <Modal
            trigger={
              <span className="text-sm cursor-pointer flex items-center justify-center bg-gradient-to-br from-[#7320DD]/10 to-[#9D5CFF]/10 hover:from-[#7320DD]/20 hover:to-[#9D5CFF]/20 border border-[#7320DD]/30 w-full rounded-lg p-2 gap-2 transition-all duration-200 group">
                <PlusCircle
                  size={15}
                  className="text-[#7320DD] group-hover:scale-110 transition-transform duration-200"
                />
                <span className="text-[#7320DD] font-semibold text-xs">
                  Invite to Workspace
                </span>
              </span>
            }
            title="Invite to Workspace"
            description="Invite users to your Workspace"
            className="text-neutral-400 bg-transparent"
          >
            <Search workspaceId={activeWorkspaceId} />
          </Modal>
        )}
      <p className="w-full text-muted-foreground font-bold mt-4 text-xs uppercase tracking-wider" >
        Menu
      </p>
      <nav className="w-full">
        <ul>
          {menuItems.map((item) => (
            <SidebarItem
              key={item.title}
              href={item.href}
              icon={item.icon}
              selected={pathName === item.href}
              title={item.title}
              notifications={
                (item.title === "Notifications" &&
                  count._count &&
                  count._count.notification) ||
                0
              }
            />
          ))}
        </ul>
      </nav>
      <Separator className="w-4/5 bg-border/50" />
      <p className="w-full text-muted-foreground font-bold mt-4 text-xs uppercase tracking-wider">
        Workspaces
      </p>
      {workspace?.workspace.length === 1 &&
        workspace?.members.length === 0 && (
          <div className="w-full mt-[-10px]">
            <p className="text-muted-foreground/50 font-medium text-sm">
              {workspace.subscription?.plan === "FREE"
                ? "Upgrade to create Workspaces"
                : "No Workspaces"
              }
            </p>
          </div>
        )
      }
      <nav className="w-full">
        <ul className="h-[450px] overflow-auto overflow-x-hidden fade-layer">
          {workspace?.workspace.length > 0 &&
            workspace.workspace.map((item) => (
              item.type !== "PERSONAL" && (
                <SidebarItem
                  key={item.id}
                  href={`/dashboard/${item.id}`}
                  selected={pathName === `/dashboard/${item.id}`}
                  title={item.name}
                  icon={
                    <WorkspacePlaceholder>
                      {item.name.charAt(0)}
                    </WorkspacePlaceholder>
                  }
                />
              )))}
          {workspace?.members.length > 0 &&
            workspace.members.map((item) => (
              <SidebarItem
                key={item.WorkSpace.id}
                href={`/dashboard/${item.WorkSpace.id}`}
                selected={pathName === `/dashboard/${item.WorkSpace.id}`}
                title={item.WorkSpace.name}
                icon={
                  <WorkspacePlaceholder>
                    {item.WorkSpace.name.charAt(0)}
                  </WorkspacePlaceholder>
                }
              />
            ))}
        </ul>
      </nav>
      <Separator className="w-4/5 bg-border/50" />
      {workspace.subscription?.plan === "FREE" && (
        <div className="w-full">
          <GlobalCard
            title="Upgrade to Pro"
            description="Unlock AI features like transcription, AI summary, and more."
            footer={<PaymentButton />}
          />
        </div>
      )}
    </div >
  )

  return (
    <div className="full">
      <InfoBar workspaceId={activeWorkspaceId} />
      <div className="md:hidden fixed my-4">
        <Sheet>
          <SheetTrigger asChild className="ml-2">
            <Button variant="ghost" className="mt-[2px]">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-fit h-full">
            {SidebarSection}
          </SheetContent>
        </Sheet>
      </div>
      <div className="md:block hidden h-full">
        {SidebarSection}
      </div>
    </div>
  )
}
