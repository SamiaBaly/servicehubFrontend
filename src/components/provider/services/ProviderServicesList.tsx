
import { BriefcaseBusiness } from "lucide-react";
import ProviderServiceCard, {
  ProviderService,
} from "./ProviderServiceCard";

interface ProviderServicesListProps {
  services: ProviderService[];
  onEdit: (service: ProviderService) => void;
  onDelete: (service: ProviderService) => void;
}

export default function ProviderServicesList({
  services,
  onEdit,
  onDelete,
}: ProviderServicesListProps) {
  if (services.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 px-5 py-16 text-center">
        <BriefcaseBusiness
          size={48}
          className="mx-auto text-base-content/30"
        />

        <h3 className="mt-4 text-lg font-bold">
          No Services Found
        </h3>

        <p className="mt-2 text-sm text-base-content/60">
          You have not added any services yet.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <ProviderServiceCard
          key={service._id}
          service={service}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
