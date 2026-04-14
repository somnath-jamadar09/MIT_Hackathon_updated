import { useState } from "react";
import { AppProvider } from "./context/AppContext";

// Auth
import Login from "./pages/Login";

// Server/Bank side
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import LoanApplication from "./pages/LoanApplication";
import OfficerReview from "./pages/OfficerReview";
import ModelMonitoring from "./pages/ModelMonitoring";
import ABTesting from "./pages/ABTesting";

// User/Borrower side
import UserLayout from "./components/layout/UserLayout";
import UserDashboard from "./pages/user/UserDashboard";
import UserApplyLoan from "./pages/user/UserApplyLoan";
import UserLoanStatus from "./pages/user/UserLoanStatus";
import UserRepayment from "./pages/user/UserRepayment";

import "./assets/styles/globals.css";

export default function App() {
  // auth: null = logged out, { portal, user } = logged in
  const [auth, setAuth] = useState(null);
  const [serverPage, setServerPage] = useState("dashboard");
  const [userPage, setUserPage] = useState("user-dashboard");

  const handleLogin = ({ portal, user }) => {
    setAuth({ portal, user });
    // reset pages on fresh login
    setServerPage("dashboard");
    setUserPage("user-dashboard");
  };

  const handleLogout = () => setAuth(null);

  // Not logged in — show login screen
  if (!auth) {
    return <Login onLogin={handleLogin} />;
  }

  const { portal, user } = auth;

  // Build officer object for AppContext from logged-in bank user
  const officerData = portal === "bank" ? {
    id: "OFF-001",
    name: user.name,
    role: user.role,
    avatar: user.avatar,
  } : null;

  const renderServerPage = () => {
    switch (serverPage) {
      case "dashboard":   return <Dashboard />;
      case "application": return <LoanApplication />;
      case "officer":     return <OfficerReview />;
      case "monitoring":  return <ModelMonitoring />;
      case "abtesting":   return <ABTesting />;
      default:            return <Dashboard />;
    }
  };

  const renderUserPage = () => {
    switch (userPage) {
      case "user-dashboard": return <UserDashboard />;
      case "user-apply":     return <UserApplyLoan />;
      case "user-status":    return <UserLoanStatus />;
      case "user-repayment": return <UserRepayment />;
      default:               return <UserDashboard />;
    }
  };

  return (
    <AppProvider officerData={officerData}>
      {portal === "bank" ? (
        <Layout
          activePage={serverPage}
          setActivePage={setServerPage}
          onLogout={handleLogout}
        >
          {renderServerPage()}
        </Layout>
      ) : (
        <UserLayout
          activePage={userPage}
          setActivePage={setUserPage}
          onLogout={handleLogout}
          user={user}
        >
          {renderUserPage()}
        </UserLayout>
      )}
    </AppProvider>
  );
}

