import { AuthForm } from "@/components/organisms";

export function RecoverPage() {
  const handleSubmit = (data: Record<string, string>) => {
    console.log("Recover:", data);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-1">
        Reset Password
      </h1>
      <p className="text-text-secondary mb-6">
        Enter your email to receive a recovery code.
      </p>
      <AuthForm mode="recover" onSubmit={handleSubmit} />
    </div>
  );
}
