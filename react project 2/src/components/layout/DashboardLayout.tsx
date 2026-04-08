import React from "react";
import { useAuth } from "../../lib/auth-context";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  CreditCard, 
  LogOut, 
  Menu, 
  X, 
  Dumbbell,
  BarChart3,
  QrCode
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "../../lib/utils";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard, roles: ["admin", "trainer", "member"] },
    { name: "Members", path: "/members", icon: Users, roles: ["admin", "trainer"] },
    { name: "Classes", path: "/classes", icon: Calendar, roles: ["admin", "trainer", "member"] },
    { name: "Financials", path: "/financials", icon: CreditCard, roles: ["admin"] },
    { name: "Analytics", path: "/analytics", icon: BarChart3, roles: ["admin"] },
    { name: "My Profile", path: "/profile", icon: Users, roles: ["member"] },
    { name: "Entry QR", path: "/qr", icon: QrCode, roles: ["member"] },
  ];

  const filteredNavItems = navItems.filter(item => user && item.roles.includes(user.role));

  const NavContent = () => (
    <div className="flex flex-col h-full bg-zinc-950 text-zinc-100 border-r border-zinc-800">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary p-2 rounded-lg">
          <Dumbbell className="w-6 h-6 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">IRONPULSE</h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 mt-4">
        {filteredNavItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
              location.pathname === item.path 
                ? "bg-primary text-primary-foreground" 
                : "hover:bg-zinc-900 text-zinc-400 hover:text-zinc-100"
            )}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <item.icon className={cn(
              "w-5 h-5",
              location.pathname === item.path ? "text-primary-foreground" : "text-zinc-500 group-hover:text-zinc-100"
            )} />
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="flex items-center gap-3 px-4 py-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-primary">
            {user?.name.charAt(0)}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate">{user?.name}</span>
            <span className="text-xs text-zinc-500 capitalize">{user?.role}</span>
          </div>
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-zinc-400 hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 flex-shrink-0">
        <NavContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-6 h-6 text-primary" />
            <span className="font-bold tracking-tight">IRONPULSE</span>
          </div>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64 bg-zinc-950 border-zinc-800">
              <NavContent />
            </SheetContent>
          </Sheet>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
