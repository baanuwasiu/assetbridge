&nbsp;

## Plan: Fix Admin Fonts, Center Sidebar Icons, Add Media Upload

### 1. Fix inconsistent serif font in admin pages

**Root cause**: The global CSS rule in `index.css` applies `font-display` (Playfair Display serif) to ALL heading elements (`h1-h6`). Since `CardTitle` renders as `<h3>`, every card title in the admin portal gets the serif font — even though page headings explicitly use `font-admin`.

**Fix**: Override the global heading font for the admin layout. Add a CSS rule scoping `.font-admin` parent to use the admin font for all headings inside it. In `AdminLayout.tsx`, the wrapper already has `font-admin` class, so adding this rule will cascade to all admin headings:

```css
.font-admin h1, .font-admin h2, .font-admin h3, 
.font-admin h4, .font-admin h5, .font-admin h6 {
  font-family: "DM Sans", system-ui, sans-serif;
}
```

This keeps the public-facing pages using Playfair Display for headings while the admin portal uses DM Sans consistently.

### 2. Center sidebar icons when collapsed

The sidebar menu items use `flex items-center gap-3 px-3` which left-aligns icons. When collapsed, the icons need centering.

**Fix**: In `AdminSidebar.tsx`, adjust the nav link classes to use `justify-center px-0` when collapsed, and keep `px-3` when expanded. Apply the same to the sign-out button and the header collapse button.

### 3. Add file upload for Media tab in PropertyEdit

**Changes needed:**

**a) Create a `property-media` storage bucket** (migration):

- Create a public bucket named `property-media`
- Add RLS policies allowing admin/moderator to upload and delete, and public read access

**b) Build a `PropertyMediaUpload` component** (`src/components/admin/PropertyMediaUpload.tsx`):

- Drag-and-drop zone + file picker for images (jpg, png, webp) and videos (mp4, mov)
- Upload files to `property-media/{propertyId}/` path in storage
- Show upload progress and thumbnail previews
- Allow reordering and deleting uploaded images
- Distinguish between main image and gallery images
- Support setting one image as the "main image"

**c) Update `PropertyEdit.tsx` Media tab**:

- Replace the current URL input with the new `PropertyMediaUpload` component
- Wire uploaded file URLs into `formData.main_image` and `formData.gallery_images`
- On save, persist the storage URLs to the properties table

**d) Update form submission**:

- Include `gallery_images` array from uploaded files in the property save payload

### Technical details

- Storage bucket: `property-media`, public, with admin/moderator upload RLS
- Max file size enforced client-side: 10MB images, 50MB videos
- Files stored at path: `{propertyId}/{timestamp}_{filename}`
- For new properties (before ID exists), use a temp UUID, then move files after creation — or save property first as draft, then upload
- The `gallery_images` column already exists as `text[]` on the properties table

4. Replace the "Need an account? Register" link and its logic from the 'admin/auth' route with a Forgot Password logic. Users cannot register but can only be created by Admin.