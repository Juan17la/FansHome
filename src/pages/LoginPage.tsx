import { AuthForm } from "@/components/organisms";

export function LoginPage() {
  const handleSubmit = (data: Record<string, string>) => {
    console.log("Login:", data);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-1">
        Welcome Back
      </h1>
      <p className="text-text-secondary mb-6">
        Sign in to continue your reading journey.
      </p>
      <AuthForm mode="login" onSubmit={handleSubmit} />
    </div>
  );
}
