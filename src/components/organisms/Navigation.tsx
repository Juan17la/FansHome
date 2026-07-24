import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Search, Menu, X, User, LogOut, Settings } from "lucide-react";
import { Avatar, Button } from "@/components/atoms";
import type { User as UserType } from "@/types";

interface NavigationProps {
  user?: UserType | null;
  isAuthenticated?: boolean;
  onSearch?: (query: string) => void;
}

export function Navigation({
  user,
  isAuthenticated = false,
  onSearch,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <BookOpen className="text-primary" size={28} />
            <span className="text-lg font-bold text-text-primary hidden sm:block">
              FansHome
            </span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  onSearch?.(e.target.value);
                }}
                placeholder="Search stories..."
                className="w-full bg-surface-elevated border border-border rounded-full pl-10 pr-4 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link to="/explore">
                  <Button variant="ghost" size="sm">
                    Explore
                  </Button>
                </Link>
                <Link to="/story/new">
                  <Button variant="primary" size="sm">
                    Write
                  </Button>
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 p-1 rounded-full hover:bg-surface-hover transition-colors"
                  >
                    <Avatar
                      src={user?.avatar}
                      alt={user?.nickname || "User"}
                      size="sm"
                    />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-surface-elevated border border-border rounded-xl shadow-elevated overflow-hidden">
                      <div className="p-2">
                        <Link
                          to="/profile"
                          className="flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:bg-surface-hover rounded-lg transition-colors"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <User size={16} /> Profile
                        </Link>
                        <Link
                          to="/settings"
                          className="flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:bg-surface-hover rounded-lg transition-colors"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <Settings size={16} /> Settings
                        </Link>
                        <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-error hover:bg-surface-hover rounded-lg transition-colors">
                          <LogOut size={16} /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-text-secondary hover:text-text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-surface">
          <div className="px-4 py-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input
                type="text"
                placeholder="Search stories..."
                className="w-full bg-surface-elevated border border-border rounded-full pl-10 pr-4 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary"
              />
            </div>
          </div>
          <div className="px-4 pb-4 space-y-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 px-3 py-2.5 text-text-secondary hover:bg-surface-hover rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Avatar src={user?.avatar} alt={user?.nickname || ""} size="sm" />
                  <span className="text-sm">{user?.nickname}</span>
                </Link>
                <Link
                  to="/explore"
                  className="block px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-hover rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Explore
                </Link>
                <Link
                  to="/story/new"
                  className="block px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-hover rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Write
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-hover rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-hover rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
