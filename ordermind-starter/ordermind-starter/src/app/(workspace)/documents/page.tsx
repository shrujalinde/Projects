import { FileText } from "lucide-react";
import { SectionPlaceholder } from "@/components/ui/section-placeholder";
export default function DocumentsPage() { return <SectionPlaceholder title="Documents & AI" description="Extract structured information from purchase orders, invoices and supplier communications." icon={FileText} plannedItems={["Private document upload and access control","Gemini extraction to structured JSON","Source page and evidence references","Human review before saving extracted values"]}/>; }
