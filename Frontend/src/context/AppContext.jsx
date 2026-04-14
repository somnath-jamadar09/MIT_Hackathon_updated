import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

<<<<<<< HEAD
export function AppProvider({ children, officerData }) {
=======
export function AppProvider({ children }) {
>>>>>>> 44956b705ff2ee409c1fd895acf849ca9452f94a
  const [notifications, setNotifications] = useState([
    { id: 1, type: "review", message: "3 loans pending human review (>12h)", urgent: true },
    { id: 2, type: "bias", message: "Quarterly bias audit due in 5 days", urgent: false },
    { id: 3, type: "model", message: "Model v2 A/B test reaching significance", urgent: false },
  ]);

<<<<<<< HEAD
  const currentOfficer = officerData || {
=======
  const [currentOfficer] = useState({
>>>>>>> 44956b705ff2ee409c1fd895acf849ca9452f94a
    id: "OFF-001",
    name: "Priya Sharma",
    role: "senior_credit_officer",
    avatar: "PS",
<<<<<<< HEAD
  };
=======
  });
>>>>>>> 44956b705ff2ee409c1fd895acf849ca9452f94a

  const dismissNotification = (id) =>
    setNotifications((n) => n.filter((x) => x.id !== id));

  return (
    <AppContext.Provider value={{ notifications, dismissNotification, currentOfficer }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
