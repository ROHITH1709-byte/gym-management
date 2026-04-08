/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./lib/auth-context";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { LoginForm } from "./components/auth/LoginForm";
import { Analytics } from "./components/admin/Analytics";
import { MemberManagement } from "./components/admin/MemberManagement";
import { MemberPortal } from "./components/member/MemberPortal";
import { Toaster } from "sonner";
import { Loader2 } from "lucide-react";

const ProtectedRoute = ({ children, roles }: { children: React.ReactNode, roles?: string[] }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return <DashboardLayout>{children}</DashboardLayout>;
};

const DashboardHome = () => {
  const { user } = useAuth();
  
  if (user?.role === "admin") return <Analytics />;
  if (user?.role === "member") return <MemberPortal />;
  
  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-bold text-zinc-100">Welcome to IronPulse</h2>
      <p className="text-zinc-400 mt-2">Select a module from the sidebar to get started.</p>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <DashboardHome />
            </ProtectedRoute>
          } />

          <Route path="/members" element={
            <ProtectedRoute roles={["admin", "trainer"]}>
              <MemberManagement />
            </ProtectedRoute>
          } />

          <Route path="/analytics" element={
            <ProtectedRoute roles={["admin"]}>
              <Analytics />
            </ProtectedRoute>
          } />

          <Route path="/profile" element={
            <ProtectedRoute roles={["member"]}>
              <MemberPortal />
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
      <Toaster position="top-right" theme="dark" richColors />
    </AuthProvider>
  );
}

