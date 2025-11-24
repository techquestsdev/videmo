import { use, useEffect, useState } from "react";
import { useQueryData } from "./use-query-data";
import { searchUsers } from "@/actions/user";
import { searchWorkspaces, searchFolders } from "@/actions/workspace";

export function useSearch(
  key: string,
  type: "USERS" | "WORKSPACES" | "FOLDERS",
  workspaceId?: string
) {
  const [query, setQuery] = useState("");
  const [debounce, setDebounce] = useState("");
  const [onUsers, setOnUsers] = useState<
    | {
        id: string;
        subscription: {
          plan: "PRO" | "FREE";
        } | null;
        firstname: string | null;
        lastname: string | null;
        image: string | null;
        email: string | null;
      }[]
    | undefined
  >(undefined);

  const [onWorkspaces, setOnWorkspaces] = useState<
    | {
        id: string;
        name: string;
      }[]
    | undefined
  >(undefined);

  const [onFolders, setOnFolders] = useState<
    | {
        id: string;
        name: string;
      }[]
    | undefined
  >(undefined);

  const onSearchQuery = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  useEffect(() => {
    const delayInputTimeoutId = setTimeout(() => {
      setDebounce(query);
    }, 1000);

    return () => clearTimeout(delayInputTimeoutId);
  }, [query]);

  const { refetch, isFetching } = useQueryData(
    [key, debounce, type],
    async ({ queryKey }) => {
      const searchQuery = queryKey[1] as string;
      const searchType = queryKey[2] as string;

      if (searchType === "USERS") {
        const users = await searchUsers(searchQuery);
        if (users.status === 200) {
          setOnUsers(users.data);
          return users.data;
        }
      } else if (searchType === "WORKSPACES") {
        const workspaces = await searchWorkspaces(searchQuery);
        if (workspaces.status === 200) {
          setOnWorkspaces(workspaces.data);
          return workspaces.data;
        }
      } else if (searchType === "FOLDERS") {
        if (!workspaceId) {
          setOnFolders([]);
          return [];
        }
        const folders = await searchFolders(searchQuery, workspaceId);
        if (folders.status === 200) {
          setOnFolders(folders.data);
          return folders.data;
        }
      }
      return [];
    },
    false
  );

  useEffect(() => {
    if (debounce) {
      refetch();
    }
    if (!debounce) {
      setOnUsers(undefined);
      setOnWorkspaces(undefined);
      setOnFolders(undefined);
    }
  }, [debounce, type]);

  return {
    onSearchQuery,
    query,
    isFetching,
    onUsers,
    onWorkspaces,
    onFolders,
  };
}
