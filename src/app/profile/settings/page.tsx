import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import SettingsForms from "../../_components/SettingsForms/SettingsForms";

export const metadata = { title: "Settings | FreshCart" };

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);

  return (
    <SettingsForms
      name={session?.user?.name ?? ""}
      email={session?.user?.email ?? ""}
      role={session?.user?.role}
    />
  );
}
