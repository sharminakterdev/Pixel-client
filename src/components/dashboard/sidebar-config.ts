
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
  Settings,
  UserRound,
  CreditCard,
  Download,
  MessageSquare,
  PlusCircle,
  ClipboardList,
  Star,
  UserCircle,
  UserCheck,
  Tags,
} from "lucide-react";

export type DashboardRole = "admin" | "seller" | "buyer";

export function isDashboardRole(role: unknown): role is DashboardRole {
  return role === "admin" || role === "seller" || role === "buyer";
}

export const sidebarConfig = {
  admin: {
  title: "Admin Panel",
  items: [
    { title: "Overview", url: "/dashboard/admin", icon: LayoutDashboard },
    { title: "Users", url: "/dashboard/admin/users", icon: Users },
    { title: "Seller Applications", url: "/dashboard/admin/sellers", icon: UserCheck },
    { title: "Products", url: "/dashboard/admin/products", icon: Package },
    { title: "Categories", url: "/dashboard/admin/categories", icon: Tags },
    { title: "Orders", url: "/dashboard/admin/orders", icon: ShoppingBag },
    { title: "Payments", url: "/dashboard/admin/payments", icon: CreditCard },
    { title: "Reviews", url: "/dashboard/admin/reviews", icon: Star },
  ],
},

  seller: {
    title: "Seller Panel",
    items: [
      { title: "Overview", url: "/dashboard/seller", icon: LayoutDashboard },
      { title: "My Products", url: "/dashboard/seller/products", icon: Package },
      { title: "Add Product", url: "/dashboard/seller/products/add", icon: PlusCircle },
      { title: "Orders", url: "/dashboard/seller/orders", icon: ClipboardList },
      { title: "Sales", url: "/dashboard/seller/sales", icon: ShoppingBag },
      { title: "Earnings", url: "/dashboard/seller/earnings", icon: CreditCard },
      { title: "Reviews", url: "/dashboard/seller/reviews", icon: Star },
      { title: "Seller Profile", url: "/dashboard/seller/profile", icon: UserCircle },
     
    ],
  },

  buyer: {
    title: "Buyer Panel",
    items: [
      { title: "Overview", url: "/dashboard/buyer", icon: LayoutDashboard },
      { title: "My Purchases", url: "/dashboard/buyer/purchases", icon: ShoppingBag },
      { title: "My Reviews", url: "/dashboard/buyer/reviews", icon: MessageSquare },
      { title: "Profile", url: "/dashboard/buyer/profile", icon: UserRound },
    
    ],
  },
};

