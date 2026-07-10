import LoginPage from "@/components/auth/LoginPage";

export default function ParentLoginPage() {
  return (
    <LoginPage
      role="parent"
      roleTitle="Ota-Ona"
      roleIcon="👨‍👩‍👦"
      roleColor="#F59E0B"
      loginPrefix="PAR"
      hasRegister={true}
    />
  );
}
