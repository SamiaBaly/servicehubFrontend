
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Star,
  Pencil,
  Eye,
  Trash2,
} from "lucide-react";

export interface ProviderService {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  duration: string;
  image?: string;
  averageRating: number;
  totalReviews: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
  isActive: boolean;
  createdAt: string;
}

interface ProviderServiceCardProps {
  service: ProviderService;
  onEdit: (service: ProviderService) => void;
  onDelete: (service: ProviderService) => void;
}

export default function ProviderServiceCard({
  service,
  onEdit,
  onDelete,
}: ProviderServiceCardProps) {
  const getStatusClass = () => {
    switch (service.status) {
      case "APPROVED":
        return "badge-success";
      case "PENDING":
        return "badge-warning";
      case "REJECTED":
        return "badge-error";
      default:
        return "badge-ghost";
    }
  };

  const imageUrl = service.image
    ? service.image.startsWith("http")
      ? service.image
      : `${(
        process.env.NEXT_PUBLIC_API_URL ||
        "http://localhost:5001/api"
      ).replace(/\/api\/?$/, "")}${service.image}`
    : "";

  return (
    <div className="card overflow-hidden border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <figure className="relative h-52 bg-base-200">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={service.name}
            fill
            unoptimized
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-base-content/40">
            No Image Available
          </div>
        )}

        <span
          className={`badge absolute right-3 top-3 ${getStatusClass()}`}
        >
          {service.status}
        </span>
      </figure>

      <div className="card-body p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="badge badge-outline badge-primary">
            {service.category}
          </span>

          <span className="flex items-center gap-1 text-sm">
            <Star size={15} className="fill-warning text-warning" />
            {service.averageRating.toFixed(1)}
            <span className="text-base-content/50">
              ({service.totalReviews})
            </span>
          </span>
        </div>

        <h2 className="line-clamp-1 text-lg font-bold">
          {service.name}
        </h2>

        <p className="line-clamp-2 min-h-10 text-sm text-base-content/60">
          {service.description}
        </p>

        <div className="flex items-center justify-between border-t border-base-300 pt-4">
          <div>
            <p className="text-xl font-bold text-primary">
              ৳{service.price}
            </p>

            <p className="flex items-center gap-1 text-xs text-base-content/50">
              <Clock size={13} />
              {service.duration}
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href={`/services/${service._id}`}
              className="btn btn-ghost btn-sm btn-square"
              title="View service"
            >
              <Eye size={17} />
            </Link>

            <button
              type="button"
              onClick={() => onEdit(service)}
              className="btn btn-outline btn-sm btn-square"
              title="Edit service"
            >
              <Pencil size={17} />
            </button>

            <button
              type="button"
              onClick={() => onDelete(service)}
              className="btn btn-outline btn-error btn-sm btn-square"
              title="Delete service"
            >
              <Trash2 size={17} />
            </button>
          </div>
        </div>

        {!service.isActive && (
          <p className="text-xs font-medium text-error">
            This service is currently inactive.
          </p>
        )}
      </div>
    </div>
  );
}
