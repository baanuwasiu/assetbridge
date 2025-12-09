export type ListingType = "FOR_SALE" | "FOR_RENT" | "LEASE" | "OFF_PLAN";
export type PropertyType = "APARTMENT" | "HOUSE" | "DUPLEX" | "PENTHOUSE" | "LAND" | "COMMERCIAL" | "OFFICE" | "RETAIL" | "WAREHOUSE" | "MIXED_USE" | "OTHER";
export type PropertyStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type AvailabilityStatus = "AVAILABLE" | "UNDER_OFFER" | "SOLD" | "RENTED" | "COMING_SOON";
export type PriceLabel = "FIXED" | "NEGOTIABLE" | "PRICE_ON_REQUEST";
export type PaymentFrequency = "ONE_TIME" | "PER_MONTH" | "PER_YEAR" | "PER_WEEK" | "PER_DAY";
export type Furnishing = "UNFURNISHED" | "SEMI_FURNISHED" | "FULLY_FURNISHED";
export type AreaUnit = "SQM" | "SQFT" | "HECTARE" | "ACRE";

export interface PropertyLocation {
  country: string;
  state: string;
  city: string;
  area?: string;
  landmark?: string;
  fullAddress?: string;
  latitude?: number;
  longitude?: number;
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  referenceCode: string;
  status: PropertyStatus;
  listingType: ListingType;
  propertyType: PropertyType;
  description?: string;
  shortDescription?: string;
  price?: number;
  priceLabel: PriceLabel;
  currency: string;
  paymentFrequency?: PaymentFrequency;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  toilets?: number;
  totalArea?: number;
  areaUnit?: AreaUnit;
  yearBuilt?: number;
  furnishing?: Furnishing;
  featured: boolean;
  priorityScore?: number;
  availabilityStatus: AvailabilityStatus;
  location: PropertyLocation;
  amenities?: string[];
  features?: string[];
  mainImage?: string;
  galleryImages?: string[];
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface Lead {
  id: string;
  propertyId?: string;
  fullName: string;
  email?: string;
  phoneNumber?: string;
  preferredContactMethod: "PHONE" | "EMAIL" | "WHATSAPP" | "ANY";
  message: string;
  leadSource: "WEBSITE_FORM" | "WHATSAPP_LINK" | "PHONE_CALL" | "MANUAL_ENTRY" | "OTHER";
  status: "NEW" | "IN_PROGRESS" | "CONTACTED" | "QUALIFIED" | "NOT_INTERESTED" | "CONVERTED";
  assignedToUserId?: string;
  tags?: string[];
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
  lastContactedAt?: string;
}
