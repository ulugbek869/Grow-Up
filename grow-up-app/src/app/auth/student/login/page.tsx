import LoginPage from "@/components/auth/LoginPage";

export default function StudentLoginPage() {
  return (
    <LoginPage
      role="student"
      roleTitle="O'quvchi"
      roleIcon="📚"
      roleColor="#3B82F6"
      loginPrefix="STU"
      hasRegister={true}
    />
  );
}
