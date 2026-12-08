import { Boxes } from "lucide-react";
import { SectionPlaceholder } from "@/components/ui/section-placeholder";
export default function MaterialsPage() { return <SectionPlaceholder title="Materials & batches" description="Track material master data, supplier batches, quantities, availability and quality status." icon={Boxes} plannedItems={["Material master and units of measure","Supplier batches and available quantities","Batch-to-order allocations","Quality checks and rejected quantities"]}/>; }
