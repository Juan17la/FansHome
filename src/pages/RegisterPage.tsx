import { AuthForm } from "@/components/organisms";

export function RegisterPage() {
  const handleSubmit = (data: Record<string, string>) => {
    console.log("Register:", data);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-1">
        Join FansHome
      </h1>
      <p className="text-text-secondary mb-6">
        Create an account to start reading and writing stories.
      </p>
      <AuthForm mode="register" onSubmit={handleSubmit} />
    </div>
  );
}
