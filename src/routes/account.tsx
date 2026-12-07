import { createFileRoute } from "@tanstack/react-router";

import { AccountDashboard } from "@/components/ossaryn/account-dashboard";
import { StorefrontShell } from "@/components/ossaryn/storefront-shell";
import { isValidAccountTab, type AccountTabId } from "@/data/account";

type AccountSearch = {
  tab?: AccountTabId;
};

export const Route = createFileRoute("/account")({
  validateSearch: (search: Record<string, unknown>): AccountSearch => {
    if (isValidAccountTab(search.tab) && search.tab !== "overview") {
      return { tab: search.tab };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Customer Account | Ossaryn Nutrition & Wellness" },
      {
        name: "description",
        content:
          "Manage your Ossaryn concept profile, saved shipping addresses, illustrative order records, wishlist items, and account preferences.",
      },
    ],
  }),
  component: AccountRouteComponent,
});

function AccountRouteComponent() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const activeTab: AccountTabId = search.tab ?? "overview";

  const handleTabChange = (nextTab: AccountTabId) => {
    void navigate({
      search: nextTab === "overview" ? {} : { tab: nextTab },
      replace: false,
    });
  };

  return (
    <StorefrontShell>
      <AccountDashboard activeTab={activeTab} onTabChange={handleTabChange} />
    </StorefrontShell>
  );
}
