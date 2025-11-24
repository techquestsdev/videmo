import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useMutationData } from "@/hooks/use-mutation-data";
import { useSearch } from "@/hooks/use-search";
import { User } from "lucide-react";
import Loader from "../loader";
import { inviteMembers } from "@/actions/user";

type Props = {
  workspaceId: string
}

export default function Search({ workspaceId }: Props) {
  const { query, onSearchQuery, isFetching, onUsers } = useSearch(
    "get-users",
    "USERS"
  );

  const { mutate, isPending } = useMutationData(
    ['invite-member'],
    (data: { receiverId: string, email: string }) =>
      inviteMembers(workspaceId, data.receiverId, data.email)
  )

  return (
    <div className="flex flex-col gap-y-5">
      <Input
        onChange={onSearchQuery}
        value={query}
        className="bg-transparent border-2 border-border/50 hover:border-[#7320DD]/30 focus:border-[#7320DD]/50 outline-none transition-colors duration-200"
        placeholder="Search for user..."
        type="text"
      />
      {isFetching ? (
        <div className="flex flex-col gap-y-2">
          <Skeleton className="w-full h-8 rounded-xl" />
        </div>
      ) : (
        !onUsers ? (
          <p className="text-center text-sm text-muted-foreground">
            No Users Found
          </p>
        ) : (
          <div className="flex flex-col gap-y-2">
            {onUsers?.map((user) => (
              <div key={user.id} className="flex gap-x-3 items-center border-2 border-border/50 hover:border-[#7320DD]/30 w-full p-3 rounded-xl transition-all duration-200 bg-card/30">
                <Avatar className="ring-2 ring-[#7320DD]/20">
                  <AvatarImage src={user.image as string} />
                  <AvatarFallback className="bg-gradient-to-br from-[#7320DD]/20 to-[#9D5CFF]/20 text-[#7320DD]">
                    <User />
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start">
                  <h3 className="text-bold text-lg capitalize text-foreground">
                    {user.firstname} {user.lastname}
                  </h3>
                  <p className="lowercase text-xs bg-gradient-to-r from-[#7320DD]/10 to-[#9D5CFF]/10 text-[#7320DD] px-2 py-0.5 rounded-lg border border-[#7320DD]/20">
                    {user.subscription?.plan}
                  </p>
                </div>
                <div className="flex-1 flex justify-end items-center">
                  <Button
                    onClick={() => mutate({ receiverId: user.id, email: user.email })}
                    className="w-5/12 font-bold bg-gradient-to-r from-[#7320DD] to-[#9D5CFF] hover:from-[#7320DD]/90 hover:to-[#9D5CFF]/90 text-white shadow-lg shadow-[#7320DD]/20 hover:shadow-xl hover:shadow-[#7320DD]/30 transition-all"
                  >
                    <Loader
                      state={isPending}
                      color="#fff"
                    >
                      Invite
                    </Loader>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  )
}
