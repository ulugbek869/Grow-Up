import LoginPage from "@/components/auth/LoginPage";

export default function AdminLoginPage() {
  return (
    <LoginPage
      role="admin"
      roleTitle="Admin"
      roleIcon="⚙️"
      roleColor="#8B5CF6"
      loginPrefix="ADMIN"
      hasRegister={false}
    />
  );
}
