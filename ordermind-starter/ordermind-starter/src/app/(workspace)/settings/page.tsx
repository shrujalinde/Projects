import { Settings } from "lucide-react";
import { SectionPlaceholder } from "@/components/ui/section-placeholder";
export default function SettingsPage() { return <SectionPlaceholder title="Workspace settings" description="Manage organisation details, members, roles and integrations." icon={Settings} plannedItems={["Organisation profile and members","Role-based permissions","Integration status and environment settings","Audit and data-retention settings"]}/>; }
