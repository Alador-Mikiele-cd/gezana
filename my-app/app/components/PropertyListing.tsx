"use client";

import { useEffect, useState } from "react";

interface Property {
  _id: string;
  title: string;
  description: string;
  images: string[];
  listingType: "sale" | "rent";
  price: number;
  propertyType: string;
  status: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  amenities: string[];
  location: {
    city: string;
    area: string;
    address: string;
  };
  owner: {
    _id: string;
    name: string;
    email: string;
  };
}

const PropertyListing = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProperty() {
      try {
        const res = await fetch("/api/property", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch properties");
        }

        const data = await res.json();
        setProperties(data);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    }

    getProperty();
  }, []);

  const formatPrice = (price: number, listingType: string) => {
    if (listingType === "rent") {
      return `$${price.toLocaleString()}`;
    }

    return `$${price.toLocaleString()}`;
  };

  if (loading) {
    return (
      <section className="bg-[#f7f7f5] px-8 py-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />

          <div className="mt-5 h-12 w-3/4 animate-pulse rounded bg-gray-200" />

          <div className="mt-3 h-5 w-96 max-w-full animate-pulse rounded bg-gray-200" />

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item}>
                <div className="aspect-[1.25/1] animate-pulse rounded-[18px] bg-gray-200" />
                <div className="mt-5 h-6 w-2/3 animate-pulse rounded bg-gray-200" />
                <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-gray-200" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#f7f7f5] px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#087f80]">
              Handpicked for you
            </p>

            <h2 className="mt-4 font-serif text-[38px] leading-[1.1] tracking-[-0.02em] text-[#292a27] sm:text-[44px] lg:text-[46px]">
              Places with a little more magic
            </h2>

            <p className="mt-4 text-[15px] text-[#8b8170] sm:text-[16px]">
              A collection of homes that stand out for all the right reasons.
            </p>
          </div>

          <button className="hidden shrink-0 items-center gap-3 pb-1 text-[14px] font-medium text-[#665f51] transition hover:text-[#087f80] md:flex">
            See all homes
            <span className="text-xl">→</span>
          </button>
        </div>

        {/* Mobile See all */}
        <button className="mt-5 flex items-center gap-3 text-[14px] font-medium text-[#665f51] md:hidden">
          See all homes
          <span className="text-xl">→</span>
        </button>

        {/* Properties */}
        {properties.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-black/5 bg-white p-10 text-center">
            <p className="text-[#777064]">No properties available.</p>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <article
                key={property._id}
                className="group cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[1.25/1] overflow-hidden rounded-[18px] bg-gray-200">
                  <img
                    src={property.images?.[0]}
                    alt={property.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-black/5" />

                  {/* Listing type */}
                  <div className="absolute left-4 top-4">
                    <span
                      className={`rounded-lg bg-white px-3 py-2 text-[12px] font-semibold uppercase tracking-wide shadow-sm ${
                        property.listingType === "rent"
                          ? "text-[#d04b36]"
                          : "text-[#4f524b]"
                      }`}
                    >
                      {property.listingType === "rent"
                        ? "For rent"
                        : "For sale"}
                    </span>
                  </div>

                  {/* Favorite */}
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#514d40] shadow-sm transition hover:scale-105 hover:bg-white"
                    aria-label="Add to favorites"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"
                      />
                    </svg>
                  </button>

                  {/* Featured */}
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#3f3f3c]/90 px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                      <span className="text-[13px]">✣</span>
                      Featured
                    </span>
                  </div>
                </div>

                {/* Property information */}
                <div className="mt-5">
                  <h3 className="text-[19px] font-medium tracking-[-0.01em] text-[#30312d]">
                    {property.title}
                  </h3>

                  {/* Location */}
                  <div className="mt-2 flex items-center gap-1.5 text-[14px] text-[#928873]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-4 w-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
                      />
                      <circle cx="12" cy="9" r="2.2" />
                    </svg>

                    <span>
                      {property.location.area},{" "}
                      {property.location.city}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-[22px] font-semibold tracking-[-0.02em] text-[#30312d]">
                      {formatPrice(property.price, property.listingType)}
                    </span>

                    {property.listingType === "rent" && (
                      <span className="text-[13px] text-[#928873]">
                        monthly
                      </span>
                    )}
                  </div>

                  {/* Details */}
                  <div className="mt-4 flex items-center gap-5 text-[14px] text-[#928873]">
                    {/* Bedrooms */}
                    <div className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="h-[17px] w-[17px]"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 18v-5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 16h18M5 10V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3M13 10V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 18v2M19 18v2"
                        />
                      </svg>

                      <span>{property.bedrooms}</span>
                    </div>

                    {/* Bathrooms */}
                    <div className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="h-[17px] w-[17px]"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 10V5a3 3 0 0 1 6 0v5"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 10h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18v2M18 18v2"
                        />
                      </svg>

                      <span>{property.bathrooms}</span>
                    </div>

                    {/* Area */}
                    <div className="flex items-center gap-2">
                      <span>{property.area} m²</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PropertyListing;