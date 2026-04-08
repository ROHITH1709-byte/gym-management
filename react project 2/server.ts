import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database
  const db = {
    users: [
      { id: "1", email: "admin@gym.com", password: "password", role: "admin", name: "Admin User" },
      { id: "2", email: "trainer@gym.com", password: "password", role: "trainer", name: "Trainer Joe" },
      { id: "3", email: "member@gym.com", password: "password", role: "member", name: "Member Jane", planId: "1", status: "active", expiryDate: "2026-12-31" },
    ],
    plans: [
      { id: "1", name: "Monthly", price: 50, duration: "1 month", features: ["Gym Access", "Locker"] },
      { id: "2", name: "Annual", price: 500, duration: "1 year", features: ["Gym Access", "Locker", "1 PT Session/mo"] },
      { id: "3", name: "VIP", price: 1000, duration: "1 year", features: ["Gym Access", "Locker", "Unlimited Classes", "4 PT Sessions/mo"] },
    ],
    classes: [
      { id: "1", name: "Yoga Flow", trainer: "Trainer Joe", time: "08:00 AM", day: "Monday", capacity: 20, booked: 5 },
      { id: "2", name: "HIIT Blast", trainer: "Trainer Joe", time: "05:00 PM", day: "Wednesday", capacity: 15, booked: 10 },
    ],
    attendance: [],
    transactions: [
      { id: "t1", userId: "3", amount: 50, date: "2026-03-01", status: "success", planName: "Monthly" },
    ]
  };

  // API Routes
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = db.users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, token: "mock-jwt-token" });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  app.get("/api/members", (req, res) => {
    res.json(db.users.filter(u => u.role === "member"));
  });

  app.get("/api/plans", (req, res) => {
    res.json(db.plans);
  });

  app.get("/api/classes", (req, res) => {
    res.json(db.classes);
  });

  app.get("/api/stats", (req, res) => {
    const activeMembers = db.users.filter(u => u.role === "member" && u.status === "active").length;
    const expiredMembers = db.users.filter(u => u.role === "member" && u.status === "expired").length;
    const totalRevenue = db.transactions.reduce((acc, t) => acc + t.amount, 0);
    
    res.json({
      totalMembers: db.users.filter(u => u.role === "member").length,
      activeMembers,
      expiredMembers,
      totalRevenue,
      monthlyRevenue: [
        { name: "Jan", value: 4000 },
        { name: "Feb", value: 4500 },
        { name: "Mar", value: totalRevenue },
      ]
    });
  });

  app.post("/api/attendance/check-in", (req, res) => {
    const { userId } = req.body;
    const user = db.users.find(u => u.id === userId);
    if (user) {
      const entry = { userId, timestamp: new Date().toISOString() };
      db.attendance.push(entry);
      res.json({ success: true, entry });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
