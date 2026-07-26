import { Outlet } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Illustration (desktop only) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/20 via-surface to-accent/10 items-center justify-center p-12">
        <div className="max-w-md text-center">
          <BookOpen className="mx-auto text-primary mb-6" size={64} />
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Where Stories Come Alive
          </h2>
          <p className="text-text-secondary">
            Join thousands of writers and readers sharing their passion for
            storytelling.
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <BookOpen className="text-primary" size={28} />
            <span className="text-lg font-bold text-text-primary">
              FansHome
            </span>
          </Link>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
