import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import PatientRecords from "./pages/PatientRecords";
import PatientProfile from "./pages/PatientProfile";
import VisitHistory from "./pages/VisitHistory";
import CallLogs from "./pages/CallLogs";
import Patients from "./pages/Patients";
import PatientsProfile from "./pages/PatientsProfile";
import PatientsVisitHistory from "./pages/PatientsVisitHistory";
import PatientsCallLogs from "./pages/PatientsCallLogs";
import Appointments from "./pages/Appointments";
import AppointmentsSchedule from "./pages/AppointmentsSchedule";
import AppointmentsCalendar from "./pages/AppointmentsCalendar";
import CallRecording from "./pages/CallRecording";
import AiSummaries from "./pages/AiSummaries";
import AccessControl from "./pages/AccessControl";
import Settings from "./pages/Settings";
import SettingsAccount from "./pages/SettingsAccount";
import SettingsGeneral from "./pages/SettingsGeneral";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
      <Route path="/patient-records" element={<PatientRecords />} />
      <Route path="/patient-profile" element={<PatientProfile />} />
      <Route path="/visit-history" element={<VisitHistory />} />
      <Route path="/call-logs" element={<CallLogs />} />
      <Route path="/patients" element={<Patients />} />
      <Route path="/patients/profile" element={<PatientsProfile />} />
      <Route path="/patients/visit-history" element={<PatientsVisitHistory />} />
      <Route path="/patients/call-logs" element={<PatientsCallLogs />} />
      <Route path="/appointments" element={<Appointments />} />
      <Route path="/appointments/schedule" element={<AppointmentsSchedule />} />
      <Route path="/appointments/calendar" element={<AppointmentsCalendar />} />
      <Route path="/call-recording" element={<CallRecording />} />
      <Route path="/ai-summaries" element={<AiSummaries />} />
      <Route path="/access-control" element={<AccessControl />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings/account" element={<SettingsAccount />} />
      <Route path="/settings/general" element={<SettingsGeneral />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;