import { NavLink, useLocation } from "react-router-dom";
import {
  Upload,
  FileText,
  Shield,
  TrendingUp,
  Settings,
  HelpCircle,
  Home,
  Users,
  Archive,
  PanelLeftClose,
  PanelRightOpen,
  Plus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import * as Tooltip from "@radix-ui/react-tooltip";

interface AppSidebarProps {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}

export const AppSidebar = ({ collapsed, setCollapsed }: AppSidebarProps) => {
  const { t } = useTranslation();
  const location = useLocation();

  const userRole = "Admin"; // Mock role
  const showAdminTools = userRole === "Admin";

  const isActivePath = (path: string) => location.pathname === path;

  const getItemClassName = (path: string) => {
    const isActive = isActivePath(path);
    return `${
      isActive
        ? "bg-primary text-primary-foreground hover:bg-primary-hover"
        : "hover:bg-accent text-foreground"
    } transition-colors`;
  };

  // Navigation items
  const navigationItems = [
    { title: t("dashboard") || "Dashboard", icon: Home, path: "/", badge: null },
    { title: t("upload") || "Upload Documents", icon: Upload, path: "/upload", badge: null },
    { title: t("documents") || "Documents Library", icon: FileText, path: "/documents", badge: null },
    {
      title: t("compliance") || "Compliance Center",
      icon: Shield,
      path: "/compliance",
      badge: null,
      badgeVariant: "warning" as const,
    },
    { title: t("reports") || "Reports", icon: TrendingUp, path: "/reports", badge: null },
  ];

  const adminItems = [
    { title: "User Management", icon: Users, path: "/admin/users" },
    { title: "System Settings", icon: Settings, path: "/admin/settings" },
    { title: "Audit Logs", icon: Archive, path: "/admin/audit" },
  ];

  const supportItems = [{ title: t("help") || "Help & Support", icon: HelpCircle, path: "/help" }];

  // Render menu items with tooltip
  const renderMenuItems = (items: any[]) => (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item.path}>
          <Tooltip.Provider delayDuration={100}>
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <NavLink
                  to={item.path}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-all ${getItemClassName(
                    item.path
                  )}`}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center justify-between w-full"
                      >
                        <span className="font-medium">{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant={item.badgeVariant || "secondary"}
                            className="text-xs px-2"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </NavLink>
              </Tooltip.Trigger>

              {/* Tooltip only when collapsed */}
              {collapsed && (
                <Tooltip.Portal>
                  <Tooltip.Content
                    side="right"
                    className="z-50 px-2 py-1 text-xs font-medium bg-popover text-popover-foreground rounded-md shadow-md"
                  >
                    {item.title}
                    <Tooltip.Arrow className="fill-popover" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              )}
            </Tooltip.Root>
          </Tooltip.Provider>
        </li>
      ))}
    </ul>
  );

  return (
    <aside
      className={`flex flex-col border-r border-border bg-gradient-card shadow-soft transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Top Content */}
      <div className="flex-1 my-4 overflow-y-auto px-2">
        {/* NAVIGATION header with collapse button */}
        <div className="flex items-center mb-2 px-3">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded-md hover:bg-accent transition flex-shrink-0"
          >
            {collapsed ? <PanelRightOpen className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
          </button>
          {!collapsed && (
            <p className="text-muted-foreground font-medium text-xs uppercase tracking-wide ml-2">
              {t("navigation") || "Navigation"}
            </p>
          )}
        </div>

        {/* Navigation items */}
        {renderMenuItems(navigationItems)}

        {/* Admin Tools */}
        {showAdminTools && (
          <div className="mt-4">
            {!collapsed && (
              <p className="text-muted-foreground font-medium text-xs uppercase tracking-wide mb-2">
                {t("administration") || "Administration"}
              </p>
            )}
            {renderMenuItems(adminItems)}
          </div>
        )}

        {/* Support */}
        <div className="mt-4">
          {!collapsed && (
            <p className="text-muted-foreground font-medium text-xs uppercase tracking-wide mb-2">
              {t("support") || "Support"}
            </p>
          )}
          {renderMenuItems(supportItems)}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-3 border-t border-border flex flex-col gap-3">
        {/* Removed Upload Document button */}
        {/* Bottom area can remain empty or have other buttons if needed */}
      </div>
    </aside>
  );
};
