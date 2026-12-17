import { Outlet, useLocation, useOutletContext } from "react-router-dom";

import DashboardSidebar from "../shared/DashboardSidebar";
import DashboardHeader from "../shared/DashboardHeader";

function ProviderLayout() {
  const { user } = useOutletContext();
  const location = useLocation();

  const pageInfo = {
    "/provider-dashboard": {
      title: "Provider Dashboard",
      subtitle: "Overview of your service business",
    },
    "/provider-dashboard/requests": {
      title: "Service Requests",
      subtitle: "Manage incoming service requests",
    },
    "/provider-dashboard/jobs": {
      title: "My Jobs",
      subtitle: "Track your accepted and completed jobs",
    },
    "/provider-dashboard/schedule": {
      title: "My Schedule",
      subtitle: "Manage your upcoming service appointments",
    },
    "/provider-dashboard/reviews": {
      title: "My Reviews",
      subtitle: "View customer feedback",
    },
    "/provider-dashboard/notifications": {
      title: "Notifications",
      subtitle: "Stay updated with your account activity",
    },
    "/provider-dashboard/profile": {
      title: "My Profile",
      subtitle: "Manage your provider information",
    },
    "/provider-dashboard/change-password": {
      title: "Change Password",
      subtitle: "Keep your account secure",
    },
    "/provider-dashboard/settings": {
      title: "Settings",
      subtitle: "Manage your preferences",
    },
    "/provider-dashboard/services": {
      title: "My Services",
      subtitle: "Manage the services you provide",
    },
    "/provider-dashboard/edit-profile": {
      title: "Edit Profile",
      subtitle: "Update your personal information",
    },
  };

  const currentPage =
    pageInfo[location.pathname] || {
      title: "Provider Dashboard",
      subtitle: "Manage your service provider account",
    };

  return (
    <div className="min-h-screen bg-[#FFF9F4]">

      {/* Sidebar */}
      <DashboardSidebar role="provider" user={user} />

      {/* Main Content */}
      <div className="lg:ml-72 min-h-screen">

        {/* Header */}
        <DashboardHeader
          user={user}
          role="provider"
          title={currentPage.title}
          subtitle={currentPage.subtitle}
        />

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet context={{ user }} />
        </main>

      </div>
    </div>
  );
}

export default ProviderLayout;