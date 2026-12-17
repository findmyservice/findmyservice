import { Outlet, useLocation, useOutletContext } from "react-router-dom";

import DashboardSidebar from "../shared/DashboardSidebar";
import DashboardHeader from "../shared/DashboardHeader";

function CustomerDashboardLayout() {
  const { user } = useOutletContext();
  const location = useLocation();

  const pageInfo = {
    "/customer-dashboard": {
      title: "Dashboard",
      subtitle: "Welcome back! Here's an overview of your services.",
    },
    "/customer-dashboard/requests": {
      title: "My Requests",
      subtitle: "Manage and track your service requests.",
    },
    "/customer-dashboard/bookings": {
      title: "My Bookings",
      subtitle: "View your upcoming and previous bookings.",
    },
    "/customer-dashboard/notifications": {
      title: "Notifications",
      subtitle: "Stay updated with your service activities.",
    },
    "/customer-dashboard/profile": {
      title: "My Profile",
      subtitle: "Manage your personal information.",
    },
    "/customer-dashboard/change-password": {
      title: "Change Password",
      subtitle: "Keep your account secure.",
    },
    "/customer-dashboard/settings": {
      title: "Settings",
      subtitle: "Manage your account preferences.",
    },
  };

  const currentPage =
    pageInfo[location.pathname] ||
    pageInfo["/customer-dashboard"];

  return (
    <div className="min-h-screen bg-[#FFF9F4]">

      {/* CUSTOMER SIDEBAR */}

      <DashboardSidebar
        role="customer"
        user={user}
      />

      {/* MAIN CONTENT */}

      <div className="min-h-screen lg:ml-72">

        {/* HEADER */}

        <DashboardHeader
          title={currentPage.title}
          subtitle={currentPage.subtitle}
          user={user}
          role="customer"
        />

        {/* PAGE CONTENT */}

        <main className="w-full px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1440px]">
            <Outlet context={{ user }} />
          </div>
        </main>

      </div>
    </div>
  );
}

export default function CustomerLayout() {
  return <CustomerDashboardLayout />;
}
