export interface DashboardNotification {
  id: string;
  kind: "sale" | "shipment" | "stock" | "setup";
  title: string;
  description: string;
  href: string;
  createdAt: string;
}
