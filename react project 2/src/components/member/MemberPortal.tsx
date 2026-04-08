import React, { useEffect, useState } from "react";
import { useAuth } from "../../lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  QrCode, 
  CreditCard,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";
import { GymClass } from "../../types";

export const MemberPortal: React.FC = () => {
  const { user } = useAuth();
  const [classes, setClasses] = useState<GymClass[]>([]);
  const [isCheckingIn, setIsCheckingIn] = useState(false);

  useEffect(() => {
    fetch("/api/classes")
      .then(res => res.json())
      .then(data => setClasses(data));
  }, []);

  const handleCheckIn = async () => {
    setIsCheckingIn(true);
    try {
      const res = await fetch("/api/attendance/check-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user?.id })
      });
      if (res.ok) {
        toast.success("Check-in successful! Welcome to IronPulse.");
      }
    } catch (error) {
      toast.error("Check-in failed. Please try again.");
    } finally {
      setIsCheckingIn(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100">Welcome, {user?.name}!</h2>
          <p className="text-zinc-400 mt-1">Ready for today's session? Let's crush those goals.</p>
        </div>
        <Button 
          onClick={handleCheckIn} 
          disabled={isCheckingIn}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 rounded-xl shadow-lg shadow-primary/20"
        >
          <QrCode className="w-5 h-5 mr-2" />
          Quick Check-In
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Membership Status */}
        <Card className="bg-zinc-900 border-zinc-800 lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-zinc-100">Membership Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-zinc-950 rounded-xl border border-zinc-800">
              <div className="flex flex-col">
                <span className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Current Plan</span>
                <span className="text-lg font-bold text-zinc-100">
                  {user?.planId === "1" ? "Monthly Pro" : user?.planId === "2" ? "Annual Elite" : "VIP Platinum"}
                </span>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">Active</Badge>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-zinc-300">
                <Calendar className="w-5 h-5 text-primary" />
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500">Valid Until</span>
                  <span className="text-sm font-medium">{user?.expiryDate}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <CreditCard className="w-5 h-5 text-primary" />
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500">Next Billing</span>
                  <span className="text-sm font-medium">April 01, 2026</span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <div className="bg-zinc-950 p-6 rounded-2xl flex flex-col items-center gap-4 border border-zinc-800">
                <div className="bg-white p-2 rounded-lg">
                  <QrCode className="w-32 h-32 text-zinc-950" />
                </div>
                <span className="text-xs text-zinc-500 font-medium">Scan at reception for entry</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Classes */}
        <Card className="bg-zinc-900 border-zinc-800 lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold text-zinc-100">Available Classes</CardTitle>
              <CardDescription className="text-zinc-500">Book your spot for today's group sessions.</CardDescription>
            </div>
            <Button variant="outline" className="border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-100">
              View Full Schedule
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {classes.map((c) => (
                <div key={c.id} className="p-5 bg-zinc-950 rounded-2xl border border-zinc-800 hover:border-primary/50 transition-all duration-300 group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <Badge variant="secondary" className="bg-zinc-900 text-zinc-400">
                      {c.booked}/{c.capacity} Booked
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-100 mb-1">{c.name}</h3>
                  <p className="text-sm text-zinc-500 mb-4">with {c.trainer}</p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {c.day}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <MapPin className="w-3.5 h-3.5" />
                      Studio A
                    </div>
                  </div>

                  <Button className="w-full bg-zinc-900 hover:bg-primary hover:text-primary-foreground border-zinc-800 transition-all duration-300">
                    Book Session
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-zinc-100">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { type: "payment", title: "Monthly Membership Paid", date: "Mar 01, 2026", amount: "$50.00", icon: CheckCircle2, color: "text-emerald-500" },
              { type: "attendance", title: "Gym Check-in", date: "Feb 28, 2026", time: "06:45 PM", icon: MapPin, color: "text-blue-500" },
              { type: "booking", title: "Yoga Flow Session", date: "Feb 26, 2026", time: "08:00 AM", icon: Calendar, color: "text-primary" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg bg-zinc-900`}>
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-zinc-100">{item.title}</span>
                    <span className="text-xs text-zinc-500">{item.date} {item.time && `• ${item.time}`}</span>
                  </div>
                </div>
                {item.amount && <span className="font-bold text-zinc-100">{item.amount}</span>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
