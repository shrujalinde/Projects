import { ClipboardList } from "lucide-react";
import { SectionPlaceholder } from "@/components/ui/section-placeholder";
export default function OrdersPage() { return <SectionPlaceholder title="Customer orders" description="Create and manage orders, delivery commitments and material requirements." icon={ClipboardList} plannedItems={["Create and edit customer orders","Capture quantity, selling price and promised delivery date","Connect order lines to required materials","Track order status and change history"]}/>; }
