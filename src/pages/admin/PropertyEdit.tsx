import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProperty, useCreateProperty, useUpdateProperty } from "@/hooks/useProperties";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, ArrowLeft, Save } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const listingTypes = ["FOR_SALE", "FOR_RENT", "LEASE", "OFF_PLAN"];
const propertyTypes = ["APARTMENT", "HOUSE", "DUPLEX", "PENTHOUSE", "LAND", "COMMERCIAL", "OFFICE", "RETAIL", "WAREHOUSE", "MIXED_USE", "OTHER"];
const statusOptions = ["DRAFT", "PUBLISHED", "ARCHIVED"];
const availabilityOptions = ["AVAILABLE", "UNDER_OFFER", "SOLD", "RENTED", "COMING_SOON"];
const priceLabels = ["FIXED", "NEGOTIABLE", "PRICE_ON_REQUEST"];
const paymentFrequencies = ["ONE_TIME", "PER_MONTH", "PER_YEAR", "PER_WEEK", "PER_DAY"];
const furnishingOptions = ["UNFURNISHED", "SEMI_FURNISHED", "FULLY_FURNISHED"];
const areaUnits = ["SQM", "SQFT", "HECTARE", "ACRE"];

const defaultAmenities = [
  "Swimming Pool", "Gym", "Parking", "Security", "Garden", "Balcony",
  "Elevator", "Air Conditioning", "Central Heating", "Storage Room"
];

export default function PropertyEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isNew = id === "new";

  const { data: property, isLoading } = useProperty(isNew ? "" : id!);
  const createProperty = useCreateProperty();
  const updateProperty = useUpdateProperty();

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    reference_code: "",
    status: "DRAFT",
    listing_type: "FOR_SALE",
    property_type: "APARTMENT",
    description: "",
    short_description: "",
    price: "",
    price_label: "FIXED",
    currency: "USD",
    payment_frequency: "",
    bedrooms: "",
    bathrooms: "",
    parking_spaces: "",
    toilets: "",
    total_area: "",
    area_unit: "SQM",
    year_built: "",
    furnishing: "",
    featured: false,
    priority_score: 0,
    availability_status: "AVAILABLE",
    main_image: "",
    amenities: [] as string[],
    features: [] as string[],
    location: {
      country: "",
      state: "",
      city: "",
      area: "",
      fullAddress: ""
    }
  });

  useEffect(() => {
    if (property) {
      setFormData({
        title: property.title || "",
        slug: property.slug || "",
        reference_code: property.reference_code || "",
        status: property.status || "DRAFT",
        listing_type: property.listing_type || "FOR_SALE",
        property_type: property.property_type || "APARTMENT",
        description: property.description || "",
        short_description: property.short_description || "",
        price: property.price?.toString() || "",
        price_label: property.price_label || "FIXED",
        currency: property.currency || "USD",
        payment_frequency: property.payment_frequency || "",
        bedrooms: property.bedrooms?.toString() || "",
        bathrooms: property.bathrooms?.toString() || "",
        parking_spaces: property.parking_spaces?.toString() || "",
        toilets: property.toilets?.toString() || "",
        total_area: property.total_area?.toString() || "",
        area_unit: property.area_unit || "SQM",
        year_built: property.year_built?.toString() || "",
        furnishing: property.furnishing || "",
        featured: property.featured || false,
        priority_score: property.priority_score || 0,
        availability_status: property.availability_status || "AVAILABLE",
        main_image: property.main_image || "",
        amenities: property.amenities || [],
        features: property.features || [],
        location: (property.location as typeof formData.location) || {
          country: "",
          state: "",
          city: "",
          area: "",
          fullAddress: ""
        }
      });
    }
  }, [property]);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const generateReferenceCode = () => {
    const prefix = formData.property_type.slice(0, 3).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}-${random}`;
  };

  const handleTitleChange = (title: string) => {
    setFormData(prev => ({
      ...prev,
      title,
      slug: generateSlug(title),
      reference_code: prev.reference_code || generateReferenceCode()
    }));
  };

  const handleAmenityToggle = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const propertyData = {
      title: formData.title,
      slug: formData.slug || generateSlug(formData.title),
      reference_code: formData.reference_code || generateReferenceCode(),
      status: formData.status,
      listing_type: formData.listing_type,
      property_type: formData.property_type,
      description: formData.description || null,
      short_description: formData.short_description || null,
      price: formData.price ? parseFloat(formData.price) : null,
      price_label: formData.price_label,
      currency: formData.currency,
      payment_frequency: formData.payment_frequency || null,
      bedrooms: formData.bedrooms ? parseInt(formData.bedrooms) : null,
      bathrooms: formData.bathrooms ? parseInt(formData.bathrooms) : null,
      parking_spaces: formData.parking_spaces ? parseInt(formData.parking_spaces) : null,
      toilets: formData.toilets ? parseInt(formData.toilets) : null,
      total_area: formData.total_area ? parseFloat(formData.total_area) : null,
      area_unit: formData.area_unit,
      year_built: formData.year_built ? parseInt(formData.year_built) : null,
      furnishing: formData.furnishing || null,
      featured: formData.featured,
      priority_score: formData.priority_score,
      availability_status: formData.availability_status,
      main_image: formData.main_image || null,
      gallery_images: [],
      amenities: formData.amenities,
      features: formData.features,
      location: formData.location,
      published_at: formData.status === "PUBLISHED" ? new Date().toISOString() : null,
      created_by: user?.id
    };

    if (isNew) {
      createProperty.mutate(propertyData, {
        onSuccess: () => navigate("/admin/properties")
      });
    } else {
      updateProperty.mutate({ id: id!, ...propertyData }, {
        onSuccess: () => navigate("/admin/properties")
      });
    }
  };

  if (!isNew && isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const isSaving = createProperty.isPending || updateProperty.isPending;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/admin/properties")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-display font-semibold text-foreground">
              {isNew ? "Add Property" : "Edit Property"}
            </h1>
            <p className="text-muted-foreground">
              {isNew ? "Create a new property listing" : `Editing: ${formData.title}`}
            </p>
          </div>
        </div>
        <Button variant="gold" onClick={handleSubmit} disabled={isSaving}>
          {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          <Save className="mr-2 h-4 w-4" />
          {isNew ? "Create Property" : "Save Changes"}
        </Button>
      </div>

      <form onSubmit={handleSubmit}>
        <Tabs defaultValue="basic" className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="location">Location</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="amenities">Amenities</TabsTrigger>
            <TabsTrigger value="media">Media</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Essential details about the property</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="title">Property Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      placeholder="Luxury Penthouse in Downtown"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reference_code">Reference Code</Label>
                    <Input
                      id="reference_code"
                      value={formData.reference_code}
                      onChange={(e) => setFormData(prev => ({ ...prev, reference_code: e.target.value }))}
                      placeholder="Auto-generated"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label>Listing Type *</Label>
                    <Select
                      value={formData.listing_type}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, listing_type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {listingTypes.map(type => (
                          <SelectItem key={type} value={type}>
                            {type.replace("_", " ")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Property Type *</Label>
                    <Select
                      value={formData.property_type}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, property_type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {propertyTypes.map(type => (
                          <SelectItem key={type} value={type}>
                            {type.replace("_", " ")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map(status => (
                          <SelectItem key={status} value={status}>{status}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="short_description">Short Description</Label>
                  <Textarea
                    id="short_description"
                    value={formData.short_description}
                    onChange={(e) => setFormData(prev => ({ ...prev, short_description: e.target.value }))}
                    placeholder="Brief overview of the property..."
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Full Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Detailed property description..."
                    rows={5}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div>
                    <Label htmlFor="featured">Featured Property</Label>
                    <p className="text-sm text-muted-foreground">Display this property prominently on the homepage</p>
                  </div>
                  <Switch
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="location" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Location</CardTitle>
                <CardDescription>Property location details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Country</Label>
                    <Input
                      value={formData.location.country}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        location: { ...prev.location, country: e.target.value }
                      }))}
                      placeholder="Nigeria"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>State</Label>
                    <Input
                      value={formData.location.state}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        location: { ...prev.location, state: e.target.value }
                      }))}
                      placeholder="Lagos"
                    />
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input
                      value={formData.location.city}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        location: { ...prev.location, city: e.target.value }
                      }))}
                      placeholder="Lagos"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Area/District</Label>
                    <Input
                      value={formData.location.area}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        location: { ...prev.location, area: e.target.value }
                      }))}
                      placeholder="Victoria Island"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Full Address</Label>
                  <Textarea
                    value={formData.location.fullAddress}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      location: { ...prev.location, fullAddress: e.target.value }
                    }))}
                    placeholder="Complete street address..."
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="details" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Property Details</CardTitle>
                <CardDescription>Specifications and features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="space-y-2">
                    <Label>Bedrooms</Label>
                    <Input
                      type="number"
                      value={formData.bedrooms}
                      onChange={(e) => setFormData(prev => ({ ...prev, bedrooms: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Bathrooms</Label>
                    <Input
                      type="number"
                      value={formData.bathrooms}
                      onChange={(e) => setFormData(prev => ({ ...prev, bathrooms: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Parking Spaces</Label>
                    <Input
                      type="number"
                      value={formData.parking_spaces}
                      onChange={(e) => setFormData(prev => ({ ...prev, parking_spaces: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Toilets</Label>
                    <Input
                      type="number"
                      value={formData.toilets}
                      onChange={(e) => setFormData(prev => ({ ...prev, toilets: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label>Total Area</Label>
                    <Input
                      type="number"
                      value={formData.total_area}
                      onChange={(e) => setFormData(prev => ({ ...prev, total_area: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Area Unit</Label>
                    <Select
                      value={formData.area_unit}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, area_unit: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {areaUnits.map(unit => (
                          <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Year Built</Label>
                    <Input
                      type="number"
                      value={formData.year_built}
                      onChange={(e) => setFormData(prev => ({ ...prev, year_built: e.target.value }))}
                      placeholder="2024"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Furnishing</Label>
                    <Select
                      value={formData.furnishing}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, furnishing: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select furnishing" />
                      </SelectTrigger>
                      <SelectContent>
                        {furnishingOptions.map(option => (
                          <SelectItem key={option} value={option}>
                            {option.replace("_", " ")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Availability Status</Label>
                    <Select
                      value={formData.availability_status}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, availability_status: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {availabilityOptions.map(option => (
                          <SelectItem key={option} value={option}>
                            {option.replace("_", " ")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pricing" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Pricing</CardTitle>
                <CardDescription>Property price and payment details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label>Price</Label>
                    <Input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Currency</Label>
                    <Select
                      value={formData.currency}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, currency: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="NGN">NGN (₦)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Price Label</Label>
                    <Select
                      value={formData.price_label}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, price_label: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {priceLabels.map(label => (
                          <SelectItem key={label} value={label}>
                            {label.replace("_", " ")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {(formData.listing_type === "FOR_RENT" || formData.listing_type === "LEASE") && (
                  <div className="space-y-2">
                    <Label>Payment Frequency</Label>
                    <Select
                      value={formData.payment_frequency}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, payment_frequency: value }))}
                    >
                      <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        {paymentFrequencies.map(freq => (
                          <SelectItem key={freq} value={freq}>
                            {freq.replace("_", " ")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="amenities" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
                <CardDescription>Select available amenities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {defaultAmenities.map((amenity) => (
                    <label
                      key={amenity}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        formData.amenities.includes(amenity)
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.amenities.includes(amenity)}
                        onChange={() => handleAmenityToggle(amenity)}
                        className="sr-only"
                      />
                      <div className={`h-4 w-4 rounded border flex items-center justify-center ${
                        formData.amenities.includes(amenity)
                          ? "border-primary bg-primary"
                          : "border-muted-foreground"
                      }`}>
                        {formData.amenities.includes(amenity) && (
                          <svg className="h-3 w-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm">{amenity}</span>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="media" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Media</CardTitle>
                <CardDescription>Property images and media</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="main_image">Main Image URL</Label>
                  <Input
                    id="main_image"
                    value={formData.main_image}
                    onChange={(e) => setFormData(prev => ({ ...prev, main_image: e.target.value }))}
                    placeholder="https://example.com/image.jpg"
                  />
                  <p className="text-sm text-muted-foreground">
                    Enter the URL of the main property image. File upload coming soon.
                  </p>
                </div>
                {formData.main_image && (
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground mb-2">Preview:</p>
                    <img
                      src={formData.main_image}
                      alt="Property preview"
                      className="max-w-md rounded-lg border border-border"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </form>
    </div>
  );
}
