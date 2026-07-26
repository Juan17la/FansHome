import { Outlet } from "react-router-dom";
import { Navigation } from "@/components/organisms";
import { mockUser } from "@/lib/mock-data";

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation user={mockUser} isAuthenticated={true} />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border bg-surface py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-muted">
              © 2025 FansHome. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                About
              </a>
              <a href="#" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
