"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { clsx } from "clsx";
import { ChevronUp, Settings, User, LogOut } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { Skeleton } from "./ui/skeleton";
import { Button } from "./ui/button";

interface UserMenuProps {
  collapsed?: boolean;
}

export default function UserMenu({ collapsed = false }: UserMenuProps) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className={clsx("flex w-full items-center px-2 py-1.5", collapsed ? "justify-center" : "gap-3")}>
        <Skeleton className="h-7 w-7 rounded-full shrink-0" />
        {!collapsed && <Skeleton className="h-4 w-28" />}
      </div>
    );
  }

  if (!session) {
    return (
      <div className={clsx("w-full px-2", collapsed && "flex justify-center")}>
        <Link href="/login">
          <Button variant="outline" size="sm" className="w-full text-xs font-sans">
            {collapsed ? "In" : "Sign In"}
          </Button>
        </Link>
      </div>
    );
  }

  // Extract initials from user name
  const nameParts = session.user.name.split(" ");
  const initials = nameParts.map((n) => n.charAt(0)).slice(0, 2).join("");

  const handleSignOut = () => {
    authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={clsx(
          "flex w-full items-center gap-2.5 rounded-lg p-2 text-left font-sans text-xs text-foreground select-none",
          "transition-all duration-150 ease-[var(--kv-ease-out)] hover:bg-muted/60",
          "cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-ring",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Round Avatar */}
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold text-xs uppercase select-none">
            {initials}
          </div>
          
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="truncate font-medium text-foreground">{session.user.name}</span>
              <span className="truncate text-[10px] text-muted-foreground/80">{session.user.email}</span>
            </div>
          )}
        </div>
        {!collapsed && (
          <ChevronUp className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-muted-foreground" />
        )}
      </DropdownMenuTrigger>

      {/* Upward opening Dropdown menu above profile trigger */}
      <DropdownMenuContent
        side="top"
        align="start"
        className="w-52 bg-card border border-border shadow-lg mb-2 p-1"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-semibold text-xs py-1.5 px-2">
            My Account
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="-mx-1 my-1" />
          
          <DropdownMenuItem
            onClick={() => router.push("/submissions")}
            className="flex cursor-pointer items-center gap-2 text-xs py-1.5 px-2 rounded-sm"
          >
            <User className="h-3.5 w-3.5 text-muted-foreground" />
            <span>Profile Details</span>
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => router.push("/settings")}
            className="flex cursor-pointer items-center gap-2 text-xs py-1.5 px-2 rounded-sm"
          >
            <Settings className="h-3.5 w-3.5 text-muted-foreground" />
            <span>Settings</span>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator className="-mx-1 my-1" />
          
          <DropdownMenuItem
            variant="destructive"
            onClick={handleSignOut}
            className="flex cursor-pointer items-center gap-2 text-xs py-1.5 px-2 rounded-sm text-destructive focus:text-destructive focus:bg-destructive/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
