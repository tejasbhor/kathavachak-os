"use client";

import { ArrowUpRight, Edit, MoreHorizontal, Copy, Search, Trash, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { deleteClientAction } from "../actions/client";

interface Client {
  id: string;
  companyName: string;
  founderName: string;
  email?: string | null;
  packageName?: string | null;
  slug: string;
  status: "LEAD" | "INVITED" | "ONBOARDING" | "UNDER_REVIEW" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CHURNED";
  inviteToken?: string | null;
  onboardingStatus?: string | null;
  createdAt: Date;
}

interface ClientListProps {
  initialClients: Client[];
}

export default function ClientList({ initialClients }: ClientListProps) {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [search, setSearch] = useState("");
  const [, startTransition] = useTransition();
  const router = useRouter();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const filteredClients = clients.filter(
    (c) =>
      c.companyName.toLowerCase().includes(search.toLowerCase()) ||
      c.founderName.toLowerCase().includes(search.toLowerCase()) ||
      c.slug.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDeleteClient = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to archive client "${name}"?`)) return;

    startTransition(async () => {
      const res = await deleteClientAction(id);
      if (res.success) {
        setClients((prev) => prev.filter((c) => c.id !== id));
        toast.success("Client archived successfully");
      } else {
        toast.error(res.error || "Failed to archive client");
      }
    });
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      case "PAUSED":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      case "CHURNED":
        return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20";
      case "ONBOARDING":
      case "UNDER_REVIEW":
        return "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20";
      case "INVITED":
        return "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20";
      default:
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
    }
  };

  if (clients.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border border-dashed bg-card/30 py-16 text-center">
        <Users className="mb-4 h-10 w-10 animate-pulse text-muted-foreground opacity-50" />
        <h3 className="font-sans font-semibold text-foreground text-lg">
          No Client Profiles Registered
        </h3>
        <p className="mt-1 mb-6 max-w-sm font-sans text-muted-foreground text-sm">
          Register brand profiles to coordinate storytelling assets, discovery forms, and
          engagements.
        </p>
        <Link href="/clients/new">
          <Button size="sm" type="button">
            Add First Client
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Real-time search panel */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute top-2.5 left-3 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search clients..."
            value={search}
            onChange={handleSearchChange}
            className="h-9 border-border bg-background pl-9 text-xs"
          />
        </div>
      </div>

      {filteredClients.length === 0 ? (
        <div className="rounded-lg border border-border bg-card/25 py-8 text-center font-sans text-muted-foreground text-xs">
          No clients match your filter parameters.
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-muted-foreground font-semibold select-none">
                  <th className="px-4 py-3 font-medium">Company</th>
                  <th className="px-4 py-3 font-medium">Founder</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Package</th>
                  <th className="px-4 py-3 font-medium">Onboarding Link</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Created At</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredClients.map((c) => {
                  const obLink = c.inviteToken ? `${typeof window !== "undefined" ? window.location.origin : ""}/onboarding/${c.inviteToken}` : null;
                  
                  return (
                    <tr
                      key={c.id}
                      className="hover:bg-muted/30 group transition-colors duration-150"
                    >
                      <td className="px-4 py-3 font-medium text-foreground">
                        <Link
                          href={`/clients/${c.id}`}
                          className="hover:underline flex items-center gap-2"
                        >
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-accent/20 font-bold text-accent text-[10px] tracking-wide uppercase">
                            {c.companyName.charAt(0)}
                          </div>
                          <span>{c.companyName}</span>
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {c.founderName}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground truncate max-w-[150px]">
                        {c.email || "—"}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {c.packageName || "—"}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground font-mono">
                        {obLink ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-muted-foreground max-w-[120px] truncate">
                              {obLink}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigator.clipboard.writeText(obLink);
                                toast.success("Onboarding link copied!");
                              }}
                              className="p-1 rounded text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer shrink-0"
                              title="Copy onboarding link"
                            >
                              <Copy className="h-3 w-3" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-muted-foreground/60">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-full border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${getStatusStyles(
                            c.status,
                          )}`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {c.createdAt.toLocaleDateString()}
                      </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link href={`/clients/${c.id}`}>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 text-[11px] font-medium cursor-pointer"
                          >
                            Open Workspace
                          </Button>
                        </Link>

                        <DropdownMenu>
                          <DropdownMenuTrigger className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-transparent bg-transparent p-0 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                            <MoreHorizontal className="h-3.5 w-3.5" />
                            <span className="sr-only">Actions menu</span>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="border-border bg-card">
                            <DropdownMenuItem
                              onClick={() => router.push(`/clients/${c.id}/edit`)}
                              className="flex cursor-pointer items-center gap-2 text-xs"
                            >
                              <Edit className="h-3.5 w-3.5" />
                              <span>Edit Profile</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleDeleteClient(c.id, c.companyName)}
                              className="cursor-pointer text-destructive focus:text-destructive text-xs"
                            >
                              <div className="flex items-center gap-2">
                                <Trash className="h-3.5 w-3.5" />
                                <span>Archive Client</span>
                              </div>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                )})}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
