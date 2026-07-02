"use client";

import { clsx } from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavigationSection } from "@/constants/navigation";

interface NavigationProps {
  sections: NavigationSection[];
  collapsed?: boolean;
}

/**
 * Sidebar navigation renderer — config-driven from NAVIGATION_SECTIONS.
 *
 * Features:
 *   - Grouped sections with optional titles
 *   - Nested children (sub-navigation)
 *   - Active state detection via pathname matching
 *   - Collapsed mode: icon-only with native title tooltip
 *   - Badges for item counts / notifications
 *   - aria-current="page" for accessibility
 *   - Motion tokens for transitions
 */
export function Navigation({ sections, collapsed = false }: NavigationProps) {
  const pathname = usePathname();

  const isLinkActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="flex-1 space-y-5 px-3 py-4" aria-label="Main navigation">
      {sections.map((section) => (
        <div key={section.id} className="space-y-1">
          {/* Section Header */}
          {!collapsed && section.title && (
            <h3 className="px-3 pb-1 text-[10px] font-bold tracking-wider uppercase text-muted-foreground/60 select-none">
              {section.title}
            </h3>
          )}

          {/* Section Divider when collapsed (visual separator) */}
          {collapsed && section.title && (
            <div className="mx-2 border-sidebar-border border-t" aria-hidden="true" />
          )}

          {/* Section Items */}
          <div className="space-y-0.5">
            {section.items.map((item) => {
              const active = isLinkActive(item.href);
              const Icon = item.icon;

              return (
                <div key={item.id} className="space-y-0.5">
                  <Link
                    // biome-ignore lint/suspicious/noExplicitAny: dynamic typed routes mapping
                    href={(item.disabled ? "#" : item.href) as any}
                    title={collapsed ? item.label : undefined}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "group flex items-center gap-3 rounded-lg px-3 py-2",
                      "font-medium text-xs",
                      "transition-all duration-150 ease-[var(--kv-ease-out)]",
                      "cursor-pointer",
                      {
                        "bg-sidebar-accent font-semibold text-sidebar-primary":
                          active,
                        "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-foreground":
                          !active,
                        "pointer-events-none opacity-50": item.disabled,
                        "justify-center": collapsed,
                      },
                    )}
                  >
                    <Icon
                      className={clsx(
                        "h-4 w-4 shrink-0",
                        "transition-transform duration-150 ease-[var(--kv-ease-out)]",
                        "group-hover:scale-[1.03]",
                        {
                          "text-sidebar-primary": active,
                          "text-muted-foreground/75 group-hover:text-foreground":
                            !active,
                        },
                      )}
                    />
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                    {!collapsed && item.badge !== undefined && (
                      <span
                        className={clsx(
                          "ml-auto inline-block rounded-full px-1.5 py-0.5 font-semibold text-[10px]",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "border border-border bg-muted text-muted-foreground",
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>

                  {/* Nested children sub-navigation */}
                  {!collapsed &&
                    item.children &&
                    item.children.length > 0 && (
                      <div className="mt-0.5 ml-5 space-y-0.5 border-sidebar-border border-l pl-3.5">
                        {item.children.map((child) => {
                          const childActive = isLinkActive(child.href);
                          const ChildIcon = child.icon;
                          return (
                            <Link
                              key={child.id}
                              // biome-ignore lint/suspicious/noExplicitAny: dynamic typed routes mapping
                              href={
                                (child.disabled ? "#" : child.href) as any
                              }
                              aria-current={
                                childActive ? "page" : undefined
                              }
                              className={clsx(
                                "group flex items-center gap-2 rounded-md px-2 py-1",
                                "font-medium text-[11px]",
                                "transition-colors duration-150 ease-[var(--kv-ease-out)]",
                                "cursor-pointer",
                                {
                                  "font-semibold text-sidebar-primary":
                                    childActive,
                                  "text-muted-foreground hover:text-foreground":
                                    !childActive,
                                  "pointer-events-none opacity-50":
                                    child.disabled,
                                },
                              )}
                            >
                              <ChildIcon className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate">{child.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
