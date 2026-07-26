import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/organisms";
import { mockChapters } from "@/lib/mock-data";

export function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        storyTitle="The Last Starfighter"
        chapters={mockChapters}
        activeChapterId="ch-1"
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
