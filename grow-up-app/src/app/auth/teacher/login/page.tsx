import LoginPage from "@/components/auth/LoginPage";

export default function TeacherLoginPage() {
  return (
    <LoginPage
      role="teacher"
      roleTitle="O'qituvchi"
      roleIcon="👨‍🏫"
      roleColor="#10B981"
      loginPrefix="TCH"
      hasRegister={true}
    />
  );
}
