import VideoRecorderIcon from "@/components/icons/video-recorder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserButton } from "@clerk/nextjs";
import { Search, Loader2, Users, FolderOpen, Folder } from "lucide-react";
import UploadVideo from "../upload-video";
import { clerkAppearance } from "@/lib/clerk-appearance";
import { useSearch } from "@/hooks/use-search";
import { useState } from "react";
import Link from "next/link";

type Props = {
  workspaceId?: string
}

type SearchType = "USERS" | "WORKSPACES" | "FOLDERS";

export default function InfoBar({ workspaceId }: Props) {
  const [searchType, setSearchType] = useState<SearchType>("USERS");
  const { onSearchQuery, query, isFetching, onUsers, onWorkspaces, onFolders } = useSearch("search-all", searchType, workspaceId);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const searchTypes: Array<{ label: string; value: SearchType; icon: typeof Users }> = [
    { label: "Users", value: "USERS", icon: Users },
    { label: "Workspaces", value: "WORKSPACES", icon: FolderOpen },
    { label: "Folders", value: "FOLDERS", icon: Folder },
  ];

  return (
    <header className="pl-20 md:pl-[265px] fixed p-4 w-full flex items-center justify-between gap-4 bg-background/80 backdrop-blur-xl border-b border-border/50 z-50">
      <div className="relative w-full max-w-lg">
        <div className="flex gap-4 justify-center items-center border-2 border-border/50 hover:border-[#7320DD]/30 rounded-full px-4 transition-colors duration-200 bg-card/50 backdrop-blur-sm">
          {isFetching ? (
            <Loader2 size={20} className="text-[#7320DD] animate-spin" />
          ) : (
            <Search size={20} className="text-muted-foreground" />
          )}
          <Input
            className="bg-transparent border-none !placeholder-muted-foreground text-foreground"
            placeholder={`Search for ${searchType === "USERS" ? "people" : searchType.toLowerCase()}...`}
            onChange={onSearchQuery}
            value={query}
            onFocus={() => setIsSearchOpen(true)}
            onBlur={() => setTimeout(() => setIsSearchOpen(false), 200)}
          />
        </div>

        {/* Search Type Selector - Always Visible */}
        {isSearchOpen && (
          <div className="absolute top-full mt-2 w-full bg-card/95 backdrop-blur-sm border border-border/50 rounded-lg shadow-lg z-50 animate-in fade-in slide-in-from-top-2 duration-200" onMouseDown={(e) => e.preventDefault()}>
            {/* Search Type Tabs */}
            <div className="flex gap-1 p-2 border-b border-border/30">
              {searchTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.value}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setSearchType(type.value);
                    }}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border whitespace-nowrap ${searchType === type.value
                      ? "bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border-[#7320DD]/30 text-[#7320DD]"
                      : "border-transparent text-muted-foreground hover:bg-card/50"
                      }`}
                  >
                    <Icon size={14} className="flex-shrink-0" />
                    <span>{type.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Results Section */}
            {query && (
              <>
                {isFetching ? (
                  <div className="flex items-center justify-center p-4">
                    <Loader2 className="w-4 h-4 animate-spin text-[#7320DD]" />
                  </div>
                ) : searchType === "USERS" && onUsers && onUsers.length > 0 ? (
                  <div className="p-2 max-h-72 overflow-y-auto">
                    <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Users
                    </div>
                    {onUsers.map((user) => (
                      <Link
                        key={user.id}
                        href={`/profile/${user.id}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                        }}
                      >
                        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gradient-to-r hover:from-[#7320DD]/10 hover:to-[#9D5CFF]/10 cursor-pointer transition-colors duration-150">
                          <div className="relative w-8 h-8">
                            {user.image ? (
                              <img
                                src={user.image}
                                alt={`${user.firstname} ${user.lastname}`}
                                className="w-8 h-8 rounded-full object-cover"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30 flex items-center justify-center text-xs font-semibold">
                                {user.firstname?.[0]}{user.lastname?.[0]}
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">
                              {user.firstname} {user.lastname}
                            </div>
                            <div className="text-xs text-muted-foreground truncate">
                              {user.email}
                            </div>
                          </div>
                          {user.subscription?.plan === "PRO" && (
                            <div className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30 text-xs font-semibold text-[#7320DD]">
                              PRO
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : searchType === "WORKSPACES" && onWorkspaces && onWorkspaces.length > 0 ? (
                  <div className="p-2 max-h-72 overflow-y-auto">
                    <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Workspaces
                    </div>
                    {onWorkspaces.map((workspace) => (
                      <Link
                        key={workspace.id}
                        href={`/dashboard/${workspace.id}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                        }}
                      >
                        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gradient-to-r hover:from-[#7320DD]/10 hover:to-[#9D5CFF]/10 cursor-pointer transition-colors duration-150">
                          <div className="w-8 h-8 rounded bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 border border-[#7320DD]/30 flex items-center justify-center text-xs font-semibold">
                            {workspace.name[0]}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{workspace.name}</div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : searchType === "FOLDERS" && onFolders && onFolders.length > 0 ? (
                  <div className="p-2 max-h-72 overflow-y-auto">
                    <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Folders
                    </div>
                    {onFolders.map((folder) => (
                      <Link
                        key={folder.id}
                        href={`/dashboard/${workspaceId}/folder/${folder.id}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                        }}
                      >
                        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gradient-to-r hover:from-[#7320DD]/10 hover:to-[#9D5CFF]/10 cursor-pointer transition-colors duration-150">
                          <Folder size={18} className="text-[#7320DD]" />
                          <div className="flex-1">
                            <div className="text-sm font-medium">{folder.name}</div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground text-center">
                      No {searchType.toLowerCase()} found for "{query}"
                    </p>
                  </div>
                )}
              </>
            )}

            {/* No Query Message */}
            {!query && (
              <div className="p-4">
                <p className="text-sm text-muted-foreground text-center">
                  Start typing to search for {searchType.toLowerCase()}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        {workspaceId && <UploadVideo workspaceId={workspaceId} />}
        <Link href="/record">
          <Button className="bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white flex items-center gap-2 transition-all duration-200 hover:shadow-lg hover:shadow-[#7320DD]/30 hover:scale-105">
            <VideoRecorderIcon />
            <span>Record</span>
          </Button>
        </Link>
        <UserButton appearance={clerkAppearance} />
      </div>
    </header>
  )
}