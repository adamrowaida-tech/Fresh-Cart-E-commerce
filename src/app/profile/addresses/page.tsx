import { getAddresses } from "@/actions/account.action";
import AddressesManager from "../../_components/AddressesManager/AddressesManager";

export const metadata = { title: "My Addresses | FreshCart" };

export default async function AddressesPage() {
  const addresses = await getAddresses();

  if (!addresses) {
    return (
      <p className="my-10 text-center text-gray-500">
        Couldn&apos;t load your addresses right now. Please refresh the page.
      </p>
    );
  }

  return <AddressesManager addresses={addresses} />;
}