import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";
import { Input, Button } from "@/components/atoms";

interface AuthFormProps {
  mode: "login" | "register" | "recover";
  onSubmit: (data: Record<string, string>) => void;
}

export function AuthForm({ mode, onSubmit }: AuthFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (mode === "login") {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email or Nickname"
          placeholder="Enter your email or nickname"
          icon={<Mail size={18} />}
          value={formData.email || ""}
          onChange={(e) => updateField("email", e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          icon={<Lock size={18} />}
          value={formData.password || ""}
          onChange={(e) => updateField("password", e.target.value)}
          required
        />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-border bg-surface text-primary focus:ring-primary/20"
            />
            <span className="text-sm text-text-secondary">Remember me</span>
          </label>
          <Link
            to="/recover"
            className="text-sm text-primary hover:text-primary-hover transition-colors"
          >
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full">
          Sign In
        </Button>
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-surface px-3 text-sm text-text-muted">or</span>
          </div>
        </div>
        <Button type="button" variant="secondary" className="w-full">
          Continue with Google
        </Button>
        <p className="text-center text-sm text-text-muted mt-4">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-primary hover:text-primary-hover transition-colors"
          >
            Register
          </Link>
        </p>
      </form>
    );
  }

  if (mode === "register") {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="your@email.com"
          icon={<Mail size={18} />}
          value={formData.email || ""}
          onChange={(e) => updateField("email", e.target.value)}
          required
        />
        <Input
          label="Nickname"
          placeholder="Choose a nickname"
          icon={<User size={18} />}
          helper="3-20 characters, letters, numbers, and underscores"
          value={formData.nickname || ""}
          onChange={(e) => updateField("nickname", e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="Create a password"
          icon={<Lock size={18} />}
          helper="At least 8 characters, 1 uppercase, 1 number"
          value={formData.password || ""}
          onChange={(e) => updateField("password", e.target.value)}
          required
        />
        <Input
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          icon={<Lock size={18} />}
          value={formData.confirmPassword || ""}
          onChange={(e) => updateField("confirmPassword", e.target.value)}
          required
        />
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 mt-0.5 rounded border-border bg-surface text-primary focus:ring-primary/20"
            required
          />
          <span className="text-sm text-text-secondary">
            I agree to the{" "}
            <a href="#" className="text-primary hover:text-primary-hover">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:text-primary-hover">
              Privacy Policy
            </a>
          </span>
        </label>
        <Button type="submit" className="w-full">
          Create Account
        </Button>
        <p className="text-center text-sm text-text-muted mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary hover:text-primary-hover transition-colors"
          >
            Sign In
          </Link>
        </p>
      </form>
    );
  }

  // Recover mode
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Email"
        type="email"
        placeholder="your@email.com"
        icon={<Mail size={18} />}
        value={formData.email || ""}
        onChange={(e) => updateField("email", e.target.value)}
        required
      />
      <Button type="submit" className="w-full">
        Send Recovery Code
      </Button>
      <p className="text-center text-sm text-text-muted mt-4">
        <Link
          to="/login"
          className="text-primary hover:text-primary-hover transition-colors"
        >
          Back to login
        </Link>
      </p>
    </form>
  );
}
