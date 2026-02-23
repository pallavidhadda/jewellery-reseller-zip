# Product Requirements Document (PRD)
## JewelForge - Custom Jewelry Platform

**Version:** 1.0  
**Date:** January 22, 2025  
**Author:** Product Team  
**Status:** Draft

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Target Users](#2-target-users)
3. [Product Features & Requirements](#3-product-features--requirements)
4. [Technical Architecture](#4-technical-architecture)
5. [User Flows](#5-user-flows)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [MVP Scope & Phases](#7-mvp-scope--phases)
8. [Success Metrics & KPIs](#8-success-metrics--kpis)
9. [Risks & Mitigation](#9-risks--mitigation)
10. [Launch Plan](#10-launch-plan)
11. [Open Questions & Decisions](#11-open-questions--decisions)
12. [Appendix](#12-appendix)
13. [Next Steps](#13-next-steps)

---

## 1. Executive Summary

### 1.1 Product Vision
JewelForge is an AI-powered custom jewelry platform that empowers small jewelry retailers to offer 4,000+ customizable designs through their own branded online storefronts, with virtual try-on capabilities and end-to-end order fulfillment.

### 1.2 Problem Statement
Small jewelry retailers struggle to:
- Compete with online jewelry giants due to limited inventory
- Afford custom website development and 3D visualization technology
- Offer customization without significant upfront investment
- Manage online operations alongside physical stores

### 1.3 Solution
A white-label platform providing:
- Instant branded storefronts (subdomain.jewelforge.com)
- Access to 4,000 pre-modeled customizable jewelry designs
- AI-powered virtual try-on technology
- Complete order and customer management system
- WhatsApp-first communication for store owners
- Manufacturing integration and fulfillment

### 1.4 Success Metrics (Year 1)
- **50 active stores** in Jaipur by Month 12
- **250 custom orders/month** by Month 12
- **30% conversion rate** on virtual try-ons
- **4.5+ star rating** from store owners
- **₹7.5L+ monthly revenue** by Month 12
- **<24 hours** time to first sale for new stores

---

## 2. Target Users

### 2.1 Primary Users: Jewelry Store Owners

**Demographics:**
- Age: 28-55
- Location: Jaipur, Rajasthan (Phase 1)
- Business: Small to medium jewelry retailers (1-3 physical locations)
- Tech savvy: Low to medium

**Personas:**

**Persona 1: Traditional Jeweler "Rajesh"**
- Age: 45
- Business: 25-year-old family jewelry store
- Pain: Losing customers to online competitors
- Goal: Expand reach without inventory risk
- Tech comfort: Low (uses WhatsApp daily)

**Persona 2: Modern Jeweler "Priya"**
- Age: 32
- Business: 5-year-old contemporary jewelry store
- Pain: Wants to offer customization but lacks capability
- Goal: Differentiate with unique offerings
- Tech comfort: Medium (comfortable with Instagram, basic tools)

### 2.2 Secondary Users: End Customers

**Demographics:**
- Age: 22-45
- Location: Tier 1 & 2 cities
- Income: Middle to upper-middle class
- Buying occasion: Weddings, festivals, gifts, daily wear

**Behavior:**
- Research online before buying
- Value personalization
- Want to visualize before purchasing
- Trust local jewelers over large online platforms
- Price conscious but willing to pay for quality

### 2.3 Tertiary Users: Platform Admin
- Manages store approvals
- Handles escalated customization requests
- Coordinates manufacturing
- Provides customer support

---

## 3. Product Features & Requirements

### 3.1 Core Features (MVP - Months 1-3)

#### 3.1.1 Store Owner Onboarding & Management

**Feature: Quick Registration**
- **User Story:** As a store owner, I want to create my online store in under 15 minutes so I can start selling immediately.

**Requirements:**
- Registration form collecting:
  - Business name, owner name, phone, email
  - Business address, GST number (optional)
  - Logo upload (PNG/JPG, max 5MB)
  - Primary brand color selection (color picker)
  - Bank account details (for payouts)
  - Social media links (Instagram, Facebook, WhatsApp)
- Email verification
- Phone OTP verification
- Auto-generate subdomain from business name (e.g., "Rajesh Jewelers" → `rajeshjewelers.jewelforge.com`)
- Subdomain uniqueness check
- Store approval workflow (admin reviews within 24 hours)

**Acceptance Criteria:**
- [ ] Form completes in 5-10 minutes
- [ ] Logo auto-resized and optimized
- [ ] Subdomain available immediately after approval
- [ ] Confirmation email sent with login credentials
- [ ] WhatsApp confirmation message sent

**Technical Specs:**
- Next.js form with client-side validation
- Supabase Auth for user creation
- Supabase Storage for logo uploads
- Cloudinary integration for image optimization
- Subdomain validation regex: `^[a-z0-9-]+$`

---

**Feature: Store Dashboard**
- **User Story:** As a store owner, I want a simple dashboard to manage my store, view orders, and track performance.

**Requirements:**
- Dashboard sections:
  1. **Overview**
     - Today's sales (number & value)
     - This week's sales
     - This month's sales
     - Total customers
     - Pending orders count
     - Active designs in store
  
  2. **Quick Actions**
     - Add designs to store
     - View pending orders
     - Upload own inventory
     - Edit store settings
  
  3. **Recent Activity**
     - Last 10 orders
     - Recent customer try-ons (high intent signals)
     - New customer inquiries
  
  4. **Performance Metrics**
     - Top 5 selling designs
     - Conversion rate (try-ons → purchases)
     - Store visit statistics
     - Revenue trends (chart)

**Acceptance Criteria:**
- [ ] Dashboard loads in <2 seconds
- [ ] Real-time order updates (via Supabase realtime)
- [ ] Mobile responsive design
- [ ] Export sales data (CSV download)
- [ ] Date range filtering for metrics

**Technical Specs:**
- Next.js dashboard using App Router
- TanStack Query for data fetching
- Recharts for visualization
- Supabase Realtime for live updates
- shadcn/ui components for UI

---

**Feature: Design Library Browser**
- **User Story:** As a store owner, I want to browse and add designs from the 4,000-design library to my store with my own pricing.

**Requirements:**
- Catalog browsing interface:
  - Grid view with thumbnail images
  - Filters:
    - Category (Rings, Necklaces, Earrings, Bracelets, Pendants, Bangles, etc.)
    - Occasion (Wedding, Daily Wear, Party, Festive, Gift)
    - Metal type (Gold, Silver, Platinum, Rose Gold)
    - Price range (base price slider)
    - Gemstone (Diamond, Ruby, Emerald, Sapphire, None)
  - Search by keyword
  - Sort by: Popular, New, Price (low-high, high-low)
  
- Design detail view:
  - 3D model viewer (rotate, zoom)
  - Base specifications
  - Customization options available (if customizable)
  - Your cost price
  - Suggested markup (AI-generated based on category, market data)
  - Similar designs

- Add to store workflow:
  - Select design
  - Set your markup % or final price
  - Preview customer price
  - Toggle visibility (active/inactive in store)
  - Bulk add option (select multiple → set markup → add all)

**Acceptance Criteria:**
- [ ] Load 50 designs per page (infinite scroll)
- [ ] Filter updates without page reload
- [ ] 3D viewer works on mobile (touch gestures)
- [ ] Bulk add up to 100 designs at once
- [ ] Added designs reflect in storefront within 30 seconds
- [ ] Store owner can preview how design looks in their storefront

**Technical Specs:**
- Next.js with server-side filtering
- Three.js for 3D model rendering (using GLTFLoader)
- Supabase for design data storage
- Pagination/infinite scroll with TanStack Query
- Optimistic UI updates for adding designs
- CDN hosting for 3D model files (Vercel Blob Storage or Cloudflare R2)

**Database Schema:**
```sql
-- designs table
id (uuid, primary key)
name (text)
description (text)
category (text)
occasion (text)
base_metal (text)
default_stone (text)
base_price (decimal)
model_url (text) -- 3D model file URL
thumbnail_url (text)
images (text[]) -- array of image URLs
is_customizable (boolean) -- NEW: indicates if design can be customized
customization_options (jsonb) -- available customizations (null if not customizable)
is_active (boolean)
created_at (timestamp)
updated_at (timestamp)

-- store_designs table (many-to-many relationship)
id (uuid, primary key)
store_id (uuid, foreign key)
design_id (uuid, foreign key)
markup_percentage (decimal)
custom_price (decimal)
is_visible (boolean)
added_at (timestamp)
```

---

**Feature: Own Inventory Upload**
- **User Story:** As a store owner, I want to upload my existing jewelry inventory so customers can see all my products in one place.

**Requirements:**
- Upload interface:
  - Drag-and-drop or click to upload
  - Support multiple images (min 1, max 10 per product)
  - Bulk upload (up to 20 products at once)
  
- AI-assisted product creation:
  - Upload images
  - AI analyzes and generates:
    - Product title
    - Detailed description
    - Suggested category
    - Material detection (gold, silver, etc.)
    - Estimated weight range
    - Suggested price (based on market data)
  - Store owner reviews and edits
  - Manual fields:
    - Exact specifications (purity, weight, stone details)
    - Quantity in stock
    - Final price
    - Certifications (upload GIA/IGI certificates)
  
- No virtual try-on for own inventory (MVP limitation)
  - Display photos only
  - Can be added in Phase 2

**Acceptance Criteria:**
- [ ] AI generates product details within 10 seconds
- [ ] Image optimization (WebP, multiple sizes)
- [ ] 90%+ AI accuracy for category detection
- [ ] Store owner can edit all AI-generated fields
- [ ] Products go live immediately after approval
- [ ] Support for jewelry certificates (PDF upload)

**Technical Specs:**
- Next.js file upload with progress indicator
- Anthropic Claude API for image analysis and text generation
- Prompt engineering for jewelry-specific analysis
- Supabase Storage for images and certificates
- Sharp.js for image optimization (server-side)
- Vision AI for material/category detection

**Claude API Prompt Template:**
```
Analyze this jewelry image and provide:
1. Product name (concise, descriptive)
2. Detailed description (50-100 words, mention style, occasion, craftsmanship)
3. Category (one of: Ring, Necklace, Earrings, Bracelet, Pendant, Bangle, Anklet)
4. Detected materials (e.g., "Appears to be 22K gold with diamonds")
5. Style tags (e.g., traditional, modern, vintage, minimalist)
6. Suitable occasions (wedding, daily wear, party, festive)
7. Estimated price range in INR based on visible materials

Return as JSON only, no markdown formatting.
```

**Database Schema:**
```sql
-- own_inventory table
id (uuid, primary key)
store_id (uuid, foreign key)
name (text)
description (text)
category (text)
materials (text)
weight (decimal) -- in grams
purity (text) -- e.g., "22K", "18K"
gemstones (jsonb) -- array of stone details
price (decimal)
stock_quantity (integer)
images (text[])
certificate_urls (text[])
is_active (boolean)
ai_generated_data (jsonb) -- store AI suggestions for reference
created_at (timestamp)
updated_at (timestamp)
```

---

**Feature: Marketplace - List Own Designs for Other Stores**
- **User Story:** As a store owner, I want to list my own inventory designs in the shared marketplace so other stores can sell them and I can reach more customers.

**Requirements:**
- Option when uploading own inventory:
  - Checkbox: "List in shared marketplace"
  - Set base price for other stores
  - Set minimum markup requirement (optional)
  
- When listing in marketplace:
  - Design becomes available to other stores
  - Original store sets wholesale price
  - Other stores can add their own markup
  - Original store fulfills orders

- Marketplace browsing (for store owners):
  - Browse designs from other stores
  - See base price (their cost)
  - Add to own store with markup
  - When customer buys:
    - Original store gets base price + their margin
    - Selling store gets their markup
    - Platform gets small fee

**Revenue Flow Example:**
```
Store A lists "Kundan Necklace"
- Their cost: ₹40,000
- Listed price to other stores: ₹50,000 (₹10,000 margin for Store A)

Store B adds it to their store
- Base price from Store A: ₹50,000
- Store B markup: ₹8,000 (16%)
- Customer pays: ₹58,000

Sale occurs:
- Store A receives: ₹50,000
- Store B receives: ₹6,800 (85% of markup)
- Platform fee: ₹1,200 (2% of total)
```

**Acceptance Criteria:**
- [ ] Store owners can opt-in to list designs
- [ ] Marketplace designs visible to other stores
- [ ] Clear indication of "From [Store Name]"
- [ ] Automatic revenue splitting on sale
- [ ] Original store handles fulfillment
- [ ] Inventory sync (if original store sells their piece, auto-removes from all stores)

**Technical Specs:**
- Add `is_marketplace_listed` boolean to own_inventory table
- New table: `marketplace_listings` to track cross-store sales
- Revenue split logic in order processing
- Notification system for original store on marketplace sale

**Database Schema:**
```sql
-- Add to own_inventory table
is_marketplace_listed (boolean) DEFAULT false
marketplace_base_price (decimal) -- price for other stores
min_markup_percentage (decimal) -- optional minimum markup

-- marketplace_listings table (tracks which stores are selling which items)
id (uuid, primary key)
original_store_id (uuid, foreign key -> stores)
selling_store_id (uuid, foreign key -> stores)
inventory_item_id (uuid, foreign key -> own_inventory)
markup_percentage (decimal)
is_visible (boolean)
added_at (timestamp)

UNIQUE(selling_store_id, inventory_item_id)
```

---

#### 3.1.2 Customer-Facing Storefront

**Feature: Branded Store Homepage**
- **User Story:** As a customer, I want to visit a jewelry store's website and immediately see their branding and products.

**Requirements:**
- Dynamic homepage for each store:
  - Store logo and name
  - Brand colors applied to UI elements
  - Hero section with featured designs
  - Categories grid
  - "About Us" section (store owner editable)
  - Contact information (phone, WhatsApp click-to-chat, email)
  - Social media links
  - Footer with store policies
  
- SEO optimization:
  - Dynamic meta tags per store
  - Structured data for products
  - Sitemap generation
  - Open Graph tags for social sharing

**Acceptance Criteria:**
- [ ] Subdomain routes correctly to store
- [ ] Brand colors apply consistently across all pages
- [ ] Mobile-first responsive design
- [ ] Page load time <3 seconds (Lighthouse score 90+)
- [ ] WhatsApp click-to-chat works on mobile and desktop

**Technical Specs:**
- Next.js App Router with dynamic routes: `[storeSlug]/page.tsx`
- Server-side rendering for SEO
- Tailwind CSS with dynamic color generation
- Next.js Metadata API for SEO
- Vercel hosting with edge functions

**URL Structure:**
```
rajeshjewelers.jewelforge.com → Store Homepage
rajeshjewelers.jewelforge.com/designs → Product Catalog
rajeshjewelers.jewelforge.com/designs/[designId] → Product Detail
rajeshjewelers.jewelforge.com/cart → Shopping Cart
rajeshjewelers.jewelforge.com/about → About Store
rajeshjewelers.jewelforge.com/contact → Contact Page
```

---

**Feature: Product Catalog & Detail Pages**
- **User Story:** As a customer, I want to browse jewelry designs with filters and see detailed information about each piece.

**Requirements:**
- Catalog page:
  - Grid layout (3 columns desktop, 2 tablet, 1 mobile)
  - Product cards showing:
    - Thumbnail image
    - Product name
    - Price
    - "Customizable" badge (only for customizable designs)
    - "Try On" button
    - Quick view option
  - Filters (same as store owner view):
    - Category, occasion, metal, price range, gemstone
  - Sort options
  - Search functionality
  - Pagination or infinite scroll
  
- Product detail page:
  - Image gallery (primary image + additional angles)
  - 3D model viewer (for all designs - customizable or not)
    - Rotate, zoom, pan controls
    - Fullscreen mode
    - Mobile touch gestures
  - Product information:
    - Name and description
    - Price
    - Specifications (metal, stone, weight, purity)
    - Customization options (ONLY if is_customizable = true)
  - Action buttons:
    - "Try On" (opens virtual try-on) - ALL designs
    - "Customize" (ONLY shown if is_customizable = true)
    - "Add to Cart" (for non-customizable designs or after customization)
    - "Inquire" (WhatsApp/contact store owner)
  - Related products
  - Share buttons (WhatsApp, Facebook, Copy Link)

**Key Point:** Not all designs are customizable. Only designs with `is_customizable = true` show customization interface.

**Acceptance Criteria:**
- [ ] Catalog loads 30 products per page
- [ ] Filter updates show results in <1 second
- [ ] 3D viewer loads and renders smoothly (60fps)
- [ ] Product images optimized (WebP, lazy loading)
- [ ] Mobile touch gestures work for 3D viewer
- [ ] Share functionality generates preview cards
- [ ] Customization button only visible for customizable designs

**Technical Specs:**
- Next.js dynamic routes: `[storeSlug]/designs/[designId]`
- Three.js with React Three Fiber for 3D rendering
- Image optimization with Next.js Image component
- Client-side filtering with URL query params
- Intersection Observer for lazy loading
- Web Share API for native sharing on mobile

**3D Viewer Implementation:**
```typescript
// components/3DViewer.tsx
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} />
}

export function JewelryViewer({ modelUrl }: { modelUrl: string }) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} />
      <Model url={modelUrl} />
      <OrbitControls 
        enableZoom={true}
        enablePan={true}
        minDistance={2}
        maxDistance={10}
      />
    </Canvas>
  )
}
```

---

**Feature: Virtual Try-On (Photo-Based, NOT AR)**
- **User Story:** As a customer, I want to see how jewelry looks on me before buying so I can make confident purchase decisions.

**IMPORTANT:** This is photo upload-based virtual try-on, NOT 3D AR try-on. Customer uploads a photo, AI overlays the jewelry on the photo.

**Requirements:**
- Try-on flow:
  1. Customer clicks "Try On" button
  2. Modal opens with instructions
  3. Customer uploads selfie (or appropriate photo based on jewelry type)
  4. AI processing (5-10 seconds)
  5. Result displayed with jewelry overlaid on photo
  6. Customer can:
     - Adjust position/size manually
     - Try different products
     - Share result
     - Save to account (if logged in)
     - Proceed to purchase

- Try-on types by category:
  - **Earrings**: Upload face photo, AI detects ears, overlays earrings
  - **Necklaces**: Upload face/upper body photo, AI detects neck/chest area
  - **Rings**: Upload hand photo, AI detects finger, overlays ring
  - **Bangles/Bracelets**: Upload wrist photo, AI overlays on wrist
  
- Technical approach (MVP):
  - Customer uploads photo
  - AI detects face/body landmarks (MediaPipe or TensorFlow.js)
  - Render jewelry image (from 3D model or product photo) at detected position
  - Composite image with simple overlay
  - Manual adjustment sliders for fine-tuning
  - Save result for customer reference

**Acceptance Criteria:**
- [ ] Try-on generation completes in <10 seconds
- [ ] 70%+ accuracy in jewelry positioning
- [ ] Works on photos with various lighting conditions
- [ ] Manual adjustment option available
- [ ] Results are reasonably realistic
- [ ] Can save up to 10 try-ons per customer session
- [ ] Clear disclaimer: "This is a preview. Actual appearance may vary."

**Technical Specs:**
- MediaPipe or TensorFlow.js for landmark detection (client-side)
- Canvas API for jewelry overlay
- Optional: Anthropic Claude API for image analysis and positioning
- Supabase Storage for uploaded photos (temporary, 24-hour retention for privacy)
- Client-side image processing to reduce server costs

**Try-On Processing Flow:**
```
Customer uploads photo
↓
Client-side: Detect face/body landmarks (TensorFlow.js)
↓
Get landmark coordinates (ear position, neck area, etc.)
↓
Render jewelry image (2D from 3D model or product photo)
↓
Overlay jewelry at detected position using Canvas
↓
Apply basic lighting/shadow adjustments
↓
Generate composite image
↓
Display result with adjustment controls
```

**NOT INCLUDED (out of scope for MVP):**
- Live camera AR try-on
- Real-time 3D rendering on face
- Advanced lighting simulation
- Multiple angles simultaneously

---

**Feature: Customization Interface (Only for Customizable Designs)**
- **User Story:** As a customer, I want to customize jewelry designs (metal, stone, size, engraving) and see price changes in real-time.

**IMPORTANT:** This feature ONLY appears for designs where `is_customizable = true`. Not all 4,000 designs will be customizable.

**Requirements:**
- Customization options (varies by design):
  - **Metal Type**: Gold 22K, Gold 18K, Platinum, Silver, Rose Gold
  - **Gemstone**: Diamond, Ruby, Emerald, Sapphire, None
  - **Stone Quality** (if applicable): VS, VVS, Flawless
  - **Ring Size** (for rings): 5-12 (US sizes)
  - **Chain Length** (for necklaces): 14", 16", 18", 20", 22"
  - **Engraving**: Text input (max 20 characters)
  - **Finish**: Polished, Matte, Brushed
  
- Interface:
  - Left panel: Customization controls (dropdowns, inputs)
  - Right panel: 3D preview showing selected metal/stone
  - Price updates dynamically based on selections
  - "Save Design" option (creates unique URL)
  - "Share Customization" (WhatsApp, etc.)
  - "Request Quote" for complex customizations not supported by interface
  
- Price calculation:
  - Base price + metal premium + stone premium + customization charges
  - Display breakdown:
    ```
    Base Design: ₹15,000
    + Platinum Premium: ₹8,000
    + Diamond Addition: ₹12,000
    + Engraving: ₹500
    ─────────────────────
    Total: ₹35,500
    ```

**Acceptance Criteria:**
- [ ] Interface only shown for customizable designs
- [ ] Price calculation is accurate and transparent
- [ ] Saved customizations have unique shareable URLs
- [ ] Cannot proceed if required options not selected
- [ ] Clear indication of customizations that require quote

**Technical Specs:**
- React state management for customization options
- Three.js material swapping for metal changes (if 3D model supports it)
- Real-time price calculation engine
- URL state management for shareable customizations
- Zustand or Context API for state management

**Customization State Schema:**
```typescript
interface Customization {
  designId: string
  metal: 'gold-22k' | 'gold-18k' | 'platinum' | 'silver' | 'rose-gold'
  gemstone?: 'diamond' | 'ruby' | 'emerald' | 'sapphire' | 'none'
  stoneQuality?: 'vs' | 'vvs' | 'flawless'
  size?: string // ring size or chain length
  engraving?: string
  finish: 'polished' | 'matte' | 'brushed'
  specialRequests?: string
  totalPrice: number
  priceBreakdown: {
    base: number
    metalPremium: number
    stonePremium: number
    customizationFees: number
  }
}
```

**URL Format for Saved Customizations:**
```
rajeshjewelers.jewelforge.com/designs/abc123?c=eyJtZXRhbCI6InBsYXRpbnVtIiwic3RvbmUiOiJkaWFtb25kIn0=
```
(Base64 encoded customization state in query param)

---

**Feature: Shopping Cart & Checkout**
- **User Story:** As a customer, I want to add items to cart, review my order, and complete payment securely.

**Requirements:**
- Shopping cart:
  - Add customized designs or ready-made items
  - Display cart items with:
    - Product image (showing customization if applicable)
    - Name and specifications
    - Price
    - Quantity (for ready-made items, always 1 for custom)
    - Remove option
  - Cart summary:
    - Subtotal
    - Shipping (calculate based on location)
    - Estimated taxes
    - Total
  - "Save for Later" option
  - Continue shopping or proceed to checkout

- Checkout flow:
  1. **Contact Information**
     - Name, phone, email
     - Guest checkout or login
  
  2. **Shipping Address**
     - Address form with autocomplete
     - Save address for future (if logged in)
     - Select shipping method (standard/express)
  
  3. **Review Order**
     - Final review of all items
     - Customization summary for each item
     - Manufacturing timeline display (e.g., "5-7 days", "In stock - ships tomorrow")
     - Store policies (returns, exchanges)
  
  4. **Payment**
     - Payment method selection
     - Secure payment via Stripe
     - Order confirmation
  
- Post-checkout:
  - Order confirmation page
  - Confirmation email/SMS
  - WhatsApp notification to store owner
  - Order tracking page

**Acceptance Criteria:**
- [ ] Cart persists across sessions (localStorage + DB for logged-in users)
- [ ] Checkout completes in 3-4 steps
- [ ] Payment integration with Stripe works flawlessly
- [ ] Guest checkout doesn't require account creation
- [ ] Order confirmation sent within 30 seconds
- [ ] Store owner notified immediately via WhatsApp

**Technical Specs:**
- Zustand for cart state management
- localStorage for guest cart persistence
- Supabase for logged-in user cart storage
- Stripe Checkout for payment processing
- Stripe Webhooks for payment confirmation
- Next.js API routes for order creation
- Twilio/Gupshup for WhatsApp notifications
- Resend or SendGrid for email notifications

**Stripe Integration Flow:**
```
Customer clicks "Pay Now"
↓
Next.js API route creates Stripe Checkout Session
↓
Customer redirected to Stripe Checkout
↓
Payment completed
↓
Stripe webhook hits /api/webhooks/stripe
↓
Verify webhook signature
↓
Create order in database
↓
Send confirmations (email, SMS, WhatsApp)
↓
Redirect customer to success page
```

**Database Schema:**
```sql
-- orders table
id (uuid, primary key)
store_id (uuid, foreign key)
customer_id (uuid, foreign key, nullable for guest)
order_number (text, unique) -- e.g., "ORD-20250122-001"
status (text) -- pending, confirmed, manufacturing, shipped, delivered, cancelled
items (jsonb) -- array of order items with customizations
subtotal (decimal)
shipping_fee (decimal)
tax (decimal)
total (decimal)
customer_details (jsonb) -- name, email, phone, address
payment_status (text) -- pending, paid, failed, refunded
payment_id (text) -- Stripe payment intent ID
manufacturing_timeline (text) -- e.g., "5-7 business days"
shipping_details (jsonb) -- tracking number, courier, etc.
notes (text)
created_at (timestamp)
updated_at (timestamp)

-- order_items (normalized alternative)
id (uuid, primary key)
order_id (uuid, foreign key)
design_id (uuid, foreign key, nullable)
own_inventory_id (uuid, foreign key, nullable)
marketplace_listing_id (uuid, foreign key, nullable) -- NEW: for marketplace items
customization (jsonb)
quantity (integer)
unit_price (decimal)
total_price (decimal)
```

---

#### 3.1.3 Order Management & Fulfillment

**Feature: Order Dashboard (Store Owner)**
- **User Story:** As a store owner, I want to see all incoming orders and manage their fulfillment status.

**Requirements:**
- Orders list view:
  - Table/card view of all orders
  - Filters: Status, date range, customer
  - Sort: Date, value, status
  - Search by order number or customer name
  - Bulk actions (mark as shipped, export, etc.)
  
- Order detail view:
  - Customer information
  - Shipping address
  - Order items with full customization details
  - Price breakdown
  - Payment status
  - Manufacturing notes
  - Status timeline (ordered → confirmed → manufacturing → shipped → delivered)
  - Action buttons:
    - "Confirm Order"
    - "Update Status"
    - "Contact Customer" (WhatsApp direct link)
    - "Request Manufacturing" (for customizable designs)
    - "Mark as Shipped" (add tracking number)
    - "Cancel Order" (with refund initiation)

- Manufacturing coordination:
  - For customizable designs: "Send to Manufacturing" button
    - Creates manufacturing request ticket
    - Notifies admin team
    - Includes all customization specs
  - For own inventory: "Mark as Prepared"
  - For marketplace items: Notify original store owner
  - Manufacturing timeline tracking
  - Quality check confirmation before shipping

**Acceptance Criteria:**
- [ ] Orders appear in dashboard within seconds of placement
- [ ] Status updates reflect on customer tracking page in real-time
- [ ] WhatsApp notifications sent on status changes
- [ ] Can filter and export order data
- [ ] Manufacturing requests include complete specifications
- [ ] Cannot mark as shipped without tracking number

**Technical Specs:**
- Next.js dashboard with server-side filtering
- Supabase Realtime for live order updates
- TanStack Table for data grid
- PDF generation for manufacturing specs (using React-PDF)
- WhatsApp Business API integration for customer updates
- Status machine with validation (cannot skip statuses)

**Order Status State Machine:**
```
pending → confirmed → manufacturing → quality_check → shipped → delivered
         ↓
      cancelled (possible from pending, confirmed only)
```

---

**Feature: Customer Order Tracking**
- **User Story:** As a customer, I want to track my order status and know when my jewelry will arrive.

**Requirements:**
- Order tracking page:
  - Access via: Email link or order number lookup
  - Display order status with visual timeline
  - Current status highlighted
  - Estimated delivery date
  - Tracking number and courier link (when shipped)
  - Contact store owner button
  - Manufacturing progress (if applicable):
    - "Your customization is being prepared"
    - "Quality check in progress"
  - Order details summary
  
- Notifications:
  - Email updates on status changes
  - SMS for key milestones (confirmed, shipped, delivered)
  - WhatsApp updates (opt-in)

**Acceptance Criteria:**
- [ ] Tracking page loads without login required
- [ ] Real-time status updates (no page refresh needed)
- [ ] Estimated delivery date accurate (±1 day)
- [ ] Tracking number links to courier website
- [ ] Mobile-friendly timeline visualization

**Technical Specs:**
- Public Next.js route: `/track/[orderNumber]`
- No authentication required (order number as secret)
- Supabase Realtime for live updates
- Integration with courier APIs (Delhivery, BlueDart) for real tracking
- Twilio for SMS, Resend for email, Gupshup for WhatsApp

---

#### 3.1.4 WhatsApp Integration

**Feature: WhatsApp Business Dashboard**
- **User Story:** As a store owner, I want to receive order notifications and manage my store via WhatsApp since I'm already using it daily.

**Requirements:**
- Daily morning summary (8 AM IST):
  ```
  ☀️ Good morning, Rajesh Jewelers!
  
  📊 Yesterday (Jan 21):
  • 3 orders - ₹45,000
  • 127 visitors
  • 8 wishlists
  
  🔥 Trending:
  • Diamond studs - 12 try-ons
  • Gold chains popular today
  
  ⚡ Quick Action:
  • Anjali tried "Solitaire Ring" 4x
    [View] [Message her]
  
  💡 Tip: Add 3 more earring designs?
    [Browse Catalog]
  ```

- Real-time notifications:
  - New order placed
  - Payment received
  - Customer inquiry
  - High-intent customer activity (3+ try-ons)
  - Low stock alert
  - Review posted
  - Customization request
  - Marketplace sale (when another store sells your item)

- Interactive buttons:
  - View order details
  - Confirm order
  - Contact customer
  - View product
  - Update inventory

- On-demand commands (store owner sends):
  - "Sales today" → Today's sales summary
  - "Pending orders" → List of pending orders
  - "Top products" → Bestsellers this week
  - "Add designs" → Link to catalog
  - "Help" → Available commands

**Acceptance Criteria:**
- [ ] Daily summary sent at 8 AM IST (never missed)
- [ ] Real-time notifications delivered within 30 seconds
- [ ] Interactive buttons work and deep-link to dashboard
- [ ] Commands respond within 5 seconds
- [ ] WhatsApp conversation feels natural, not robotic

**Technical Specs:**
- Gupshup or Twilio WhatsApp Business API
- Webhook receiver: Next.js API route `/api/whatsapp/webhook`
- Message templates approved by WhatsApp
- Scheduled job for daily summary (Vercel Cron or Supabase Edge Functions)
- Message queue for handling replies (Inngest or BullMQ)
- Natural language processing for commands (Claude API)

**WhatsApp Message Flow:**
```
Order placed in system
↓
Next.js API route creates order
↓
Trigger event: "order.created"
↓
Inngest function picks up event
↓
Format WhatsApp message with interactive buttons
↓
Send via Gupshup API
↓
Store owner receives notification
↓
Clicks button → Deep link opens specific dashboard page
```

---

#### 3.1.5 Analytics & Insights

**Feature: Store Performance Dashboard**
- **User Story:** As a store owner, I want to understand what's working and how to increase sales.

**Requirements:**
- Overview metrics:
  - Revenue (today, week, month, custom range)
  - Order count
  - Average order value
  - Conversion rate
  - Store visits
  - Top products (by views, try-ons, sales)
  
- Customer insights:
  - New vs. returning customers
  - Customer lifetime value
  - Geographic distribution
  - Peak browsing times
  - Drop-off points in purchase funnel
  
- Product performance:
  - Views per product
  - Try-on count per product
  - Try-on to purchase conversion
  - Revenue by category
  - Slow-moving vs. fast-moving designs
  
- AI-powered recommendations:
  - "Your diamond rings have 45% conversion - add more similar designs"
  - "Customers browse most between 8-10 PM - post on Instagram at 7 PM"
  - "3 customers abandoned cart with gold necklaces - consider offering EMI"
  - "Wedding season approaching - promote bridal sets"

**Acceptance Criteria:**
- [ ] Data updates every hour (real-time for critical metrics)
- [ ] Export reports as PDF/CSV
- [ ] Visual charts for trends
- [ ] Mobile-responsive dashboard
- [ ] AI insights generated weekly

**Technical Specs:**
- Supabase analytics queries
- Recharts for data visualization
- Scheduled jobs for AI insight generation (Claude API)
- PostHog or Mixpanel integration for event tracking
- PDF export using React-PDF

**Events to Track:**
```typescript
// PostHog event schema
{
  'product_viewed': { productId, category, price, isCustomizable },
  'try_on_started': { productId, category },
  'try_on_completed': { productId, success: boolean },
  'customization_started': { productId },
  'customization_completed': { productId, options },
  'add_to_cart': { productId, customization, price, isMarketplaceItem },
  'checkout_started': { cartValue, itemCount },
  'order_completed': { orderId, total, items }
}
```

---

### 3.2 Enhanced Features (Months 4-6)

#### 3.2.1 Customer Accounts & Wishlist

**Feature: Customer Registration & Profile**
- Save multiple shipping addresses
- Order history
- Saved payment methods (via Stripe)
- Preferences (metal preference, size, style)

**Feature: Wishlist & Favorites**
- Add products to wishlist
- Share wishlist (for gifting)
- Price drop alerts
- Back-in-stock notifications

#### 3.2.2 Reviews & Ratings

**Feature: Product Reviews**
- Customers can review purchased products
- Upload photos with reviews
- Store owner can respond
- Reviews displayed on product pages
- Aggregate ratings on catalog

**Feature: Store Reviews**
- Overall store rating
- Service quality feedback
- Displayed on store homepage

#### 3.2.3 AI Enhancements

**Feature: Style Quiz & Recommendations**
- Onboarding quiz for new customers
- Personalized product recommendations
- "Complete the look" suggestions

**Feature: Visual Search**
- Upload inspiration photo
- AI finds similar designs in catalog

**Feature: Smart Notifications**
- Abandoned cart recovery
- Post-purchase follow-up
- Re-engagement campaigns

#### 3.2.4 Advanced Customization

**Feature: Video Consultations**
- Book video call with store owner
- Discuss custom requirements
- Virtual in-store experience

**Feature: Custom Design Requests**
- Customer submits design idea
- Store owner quotes price and timeline
- Backend team coordinates manufacturing

---

### 3.3 Admin Features

#### 3.3.1 Store Management
- Approve new store registrations
- Monitor store activity
- Suspend/activate stores
- Manage store subscriptions

#### 3.3.2 Design Library Management
- Upload new designs
- Update existing designs
- Categorize and tag designs
- Set base prices
- Manage 3D models
- Mark designs as customizable or non-customizable

#### 3.3.3 Manufacturing Coordination
- View all manufacturing requests
- Assign to manufacturers
- Track manufacturing status
- Quality control checklist
- Coordinate shipping

#### 3.3.4 Platform Analytics
- Total GMV (Gross Merchandise Value)
- Active stores
- Order volume trends
- Revenue by store
- Category performance
- Customer acquisition metrics
- Marketplace transaction volume

---

## 4. Technical Architecture

### 4.1 Tech Stack

**Frontend:**
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Zustand (global), TanStack Query (server state)
- **3D Rendering**: Three.js + React Three Fiber + Drei
- **Forms**: React Hook Form + Zod validation
- **Animations**: Framer Motion
- **Charts**: Recharts

**Backend:**
- **Database**: Supabase (PostgreSQL) or Convex
- **Authentication**: Supabase Auth or Clerk
- **Storage**: Supabase Storage (images, 3D models, docs)
- **API Routes**: Next.js API Routes (serverless functions)
- **AI**: Anthropic Claude API
- **Image Processing**: Sharp.js (server-side), Cloudinary

**Payments & Communication:**
- **Payments**: Stripe
- **SMS**: Twilio
- **Email**: Resend or SendGrid
- **WhatsApp**: Gupshup or Twilio WhatsApp API

**Infrastructure:**
- **Hosting**: Vercel or Netlify
- **Version Control**: GitHub
- **CI/CD**: GitHub Actions + Vercel auto-deploy
- **Monitoring**: Sentry (errors), PostHog (analytics)
- **CDN**: Vercel Edge Network or Cloudflare

**Development Tools:**
- **Code Editor**: Cursor with Claude Code integration
- **No-Code Alternative**: Antigravity platform
- **Design**: Figma
- **API Testing**: Postman or Thunder Client
- **Database GUI**: Supabase Studio or TablePlus

---

### 4.2 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                          │
├─────────────────────────────────────────────────────────┤
│  • Store Owner Dashboard (Next.js)                      │
│  • Customer Storefronts (Next.js SSR)                   │
│  • Mobile Web (Responsive)                              │
└─────────────────────────────────────────────────────────┘
                         ↓ HTTPS
┌─────────────────────────────────────────────────────────┐
│                  APPLICATION LAYER                       │
├─────────────────────────────────────────────────────────┤
│  • Next.js App Router (React Server Components)         │
│  • API Routes (Serverless Functions)                    │
│  • Middleware (Auth, Subdomain Routing)                 │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│                   SERVICE LAYER                          │
├─────────────────────────────────────────────────────────┤
│  • Supabase (Auth, Database, Storage, Realtime)         │
│  • Stripe (Payments, Subscriptions)                     │
│  • Claude API (AI Processing)                           │
│  • Gupshup (WhatsApp)                                   │
│  • Resend (Email)                                       │
│  • Twilio (SMS)                                         │
│  • PostHog (Analytics)                                  │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│                   DATA LAYER                            │
├─────────────────────────────────────────────────────────┤
│  • PostgreSQL (Supabase)                                │
│  • Redis (Caching) - Optional                           │
│  • Object Storage (3D models, images)                   │
└─────────────────────────────────────────────────────────┘
```

---

### 4.3 Complete Database Schema

**Complete Schema (PostgreSQL):**

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS & AUTHENTICATION
-- ============================================

-- Handled by Supabase Auth
-- auth.users table is managed automatically

-- ============================================
-- STORES
-- ============================================

CREATE TABLE stores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL, -- subdomain
  logo_url TEXT,
  primary_color TEXT DEFAULT '#000000',
  secondary_color TEXT,
  description TEXT,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT,
  address JSONB, -- { street, city, state, pincode, country }
  gst_number TEXT,
  bank_details JSONB, -- { account_number, ifsc, name }
  social_links JSONB, -- { instagram, facebook, website }
  is_active BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT false,
  approved_at TIMESTAMP WITH TIME ZONE,
  settings JSONB, -- store preferences
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_stores_slug ON stores(slug);
CREATE INDEX idx_stores_owner ON stores(owner_id);

-- ============================================
-- DESIGN LIBRARY
-- ============================================

CREATE TABLE designs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  category TEXT NOT NULL, -- ring, necklace, earrings, bracelet, pendant, bangle, anklet
  subcategory TEXT, -- solitaire, choker, studs, etc.
  occasion TEXT[], -- ['wedding', 'daily', 'party', 'festive', 'gift']
  style_tags TEXT[], -- ['traditional', 'modern', 'vintage', 'minimalist']
  
  -- Base specifications
  base_metal TEXT NOT NULL, -- gold-22k, gold-18k, platinum, silver, rose-gold
  default_gemstone TEXT, -- diamond, ruby, emerald, sapphire, none
  base_weight DECIMAL(8,3), -- in grams
  base_price DECIMAL(10,2) NOT NULL,
  
  -- Media
  model_url TEXT NOT NULL, -- 3D model (GLB/GLTF)
  thumbnail_url TEXT NOT NULL,
  images TEXT[], -- additional product images
  
  -- Customization (CRITICAL FIELD)
  is_customizable BOOLEAN DEFAULT false, -- NOT all designs are customizable
  customization_options JSONB, -- available customization options (NULL if not customizable)
  -- Example: {
  --   "metals": ["gold-22k", "platinum"],
  --   "gemstones": ["diamond", "ruby", "none"],
  --   "sizes": { "type": "ring", "range": [5, 12] },
  --   "engraving": { "enabled": true, "maxLength": 20 },
  --   "finish": ["polished", "matte", "brushed"]
  -- }
  
  -- Pricing rules (only for customizable designs)
  pricing_rules JSONB, -- premiums for different options
  -- Example: {
  --   "metalPremiums": { "platinum": 8000, "gold-18k": 2000 },
  --   "gemstonePremiums": { "diamond": 12000, "ruby": 8000 },
  --   "engravingFee": 500
  -- }
  
  -- Metadata
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  popularity_score INTEGER DEFAULT 0, -- calculated based on views/sales
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_designs_category ON designs(category);
CREATE INDEX idx_designs_active ON designs(is_active);
CREATE INDEX idx_designs_featured ON designs(is_featured);
CREATE INDEX idx_designs_customizable ON designs(is_customizable);

-- ============================================
-- STORE DESIGNS (Many-to-Many)
-- ============================================

CREATE TABLE store_designs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  design_id UUID NOT NULL REFERENCES designs(id) ON DELETE CASCADE,
  
  -- Store-specific pricing
  markup_percentage DECIMAL(5,2) DEFAULT 30.00,
  custom_price DECIMAL(10,2), -- if store wants fixed price instead of markup
  
  -- Visibility
  is_visible BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  
  -- Timestamps
  added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(store_id, design_id)
);

CREATE INDEX idx_store_designs_store ON store_designs(store_id);
CREATE INDEX idx_store_designs_design ON store_designs(design_id);

-- ============================================
-- OWN INVENTORY (Store's existing products)
-- ============================================

CREATE TABLE own_inventory (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  
  -- Product details
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  sku TEXT, -- store's internal SKU
  
  -- Specifications
  materials TEXT NOT NULL,
  weight DECIMAL(8,3), -- grams
  purity TEXT, -- 22K, 18K, etc.
  gemstones JSONB, -- [{ type: "diamond", carat: 0.5, clarity: "VS" }]
  dimensions JSONB, -- { length, width, height } in mm
  
  -- Pricing & Stock
  price DECIMAL(10,2) NOT NULL,
  stock_quantity INTEGER DEFAULT 1,
  
  -- Marketplace listing (NEW)
  is_marketplace_listed BOOLEAN DEFAULT false,
  marketplace_base_price DECIMAL(10,2), -- price for other stores
  min_markup_percentage DECIMAL(5,2), -- optional minimum markup
  
  -- Media
  images TEXT[] NOT NULL,
  certificate_urls TEXT[], -- GIA, IGI certificates
  
  -- Metadata
  is_active BOOLEAN DEFAULT true,
  is_customizable BOOLEAN DEFAULT false,
  ai_generated_data JSONB, -- store original AI suggestions
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_own_inventory_store ON own_inventory(store_id);
CREATE INDEX idx_own_inventory_category ON own_inventory(category);
CREATE INDEX idx_own_inventory_marketplace ON own_inventory(is_marketplace_listed);

-- ============================================
-- MARKETPLACE LISTINGS (Cross-store selling)
-- ============================================

CREATE TABLE marketplace_listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  original_store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  selling_store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  inventory_item_id UUID NOT NULL REFERENCES own_inventory(id) ON DELETE CASCADE,
  
  -- Selling store's pricing
  markup_percentage DECIMAL(5,2) NOT NULL,
  final_price DECIMAL(10,2) NOT NULL,
  
  -- Visibility
  is_visible BOOLEAN DEFAULT true,
  
  -- Timestamps
  added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(selling_store_id, inventory_item_id)
);

CREATE INDEX idx_marketplace_original ON marketplace_listings(original_store_id);
CREATE INDEX idx_marketplace_selling ON marketplace_listings(selling_store_id);

-- ============================================
-- CUSTOMERS
-- ============================================

CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL, -- null for guest customers
  
  -- Basic info
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  
  -- Preferences
  preferred_metal TEXT,
  preferred_style TEXT[],
  size_preferences JSONB, -- { ring: 7, necklace: "18inch" }
  
  -- Marketing
  email_opt_in BOOLEAN DEFAULT true,
  sms_opt_in BOOLEAN DEFAULT true,
  whatsapp_opt_in BOOLEAN DEFAULT false,
  
  -- Metadata
  first_order_at TIMESTAMP WITH TIME ZONE,
  total_orders INTEGER DEFAULT 0,
  total_spent DECIMAL(12,2) DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_phone ON customers(phone);
CREATE INDEX idx_customers_user ON customers(user_id);

-- ============================================
-- ORDERS
-- ============================================

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number TEXT UNIQUE NOT NULL, -- ORD-20250122-001
  
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE RESTRICT,
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  
  -- Status
  status TEXT NOT NULL DEFAULT 'pending', 
  -- pending, confirmed, manufacturing, quality_check, shipped, delivered, cancelled
  payment_status TEXT NOT NULL DEFAULT 'pending', -- pending, paid, failed, refunded
  
  -- Pricing
  subtotal DECIMAL(10,2) NOT NULL,
  shipping_fee DECIMAL(10,2) DEFAULT 0,
  tax DECIMAL(10,2) DEFAULT 0,
  discount DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2) NOT NULL,
  
  -- Customer details (snapshot)
  customer_details JSONB NOT NULL,
  -- {
  --   "name": "...",
  --   "email": "...",
  --   "phone": "...",
  --   "shippingAddress": {...},
  --   "billingAddress": {...}
  -- }
  
  -- Payment
  payment_id TEXT, -- Stripe payment intent ID
  payment_method TEXT, -- card, upi, netbanking, etc.
  
  -- Fulfillment
  manufacturing_timeline TEXT, -- "5-7 business days"
  manufacturing_status TEXT, -- not_started, in_progress, completed
  shipping_details JSONB,
  -- {
  --   "trackingNumber": "...",
  --   "courier": "Delhivery",
  --   "estimatedDelivery": "2025-01-30"
  -- }
  
  -- Notes
  customer_notes TEXT,
  internal_notes TEXT,
  
  -- Timestamps
  confirmed_at TIMESTAMP WITH TIME ZONE,
  shipped_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  cancelled_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_orders_store ON orders(store_id);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);

-- ============================================
-- ORDER ITEMS
-- ============================================

CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  
  -- Product reference (one will be filled)
  design_id UUID REFERENCES designs(id) ON DELETE SET NULL,
  own_inventory_id UUID REFERENCES own_inventory(id) ON DELETE SET NULL,
  marketplace_listing_id UUID REFERENCES marketplace_listings(id) ON DELETE SET NULL,
  
  -- Product snapshot (in case product deleted later)
  product_snapshot JSONB NOT NULL,
  -- {
  --   "name": "...",
  --   "category": "...",
  --   "basePrice": ...,
  --   "images": [...],
  --   "isCustomizable": true/false
  -- }
  
  -- Customization (only if applicable)
  customization JSONB,
  -- {
  --   "metal": "platinum",
  --   "gemstone": "diamond",
  --   "size": "7",
  --   "engraving": "Forever",
  --   "finish": "polished"
  -- }
  
  customization_image_url TEXT, -- rendered image of customization
  
  -- Pricing
  quantity INTEGER DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  
  -- Manufacturing
  manufacturing_specs TEXT, -- detailed specs for manufacturer
  manufacturing_notes TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_order_items_order ON order_items(order_id);

-- ============================================
-- CART (For logged-in users)
-- ============================================

CREATE TABLE cart_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  
  -- Product reference
  design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
  own_inventory_id UUID REFERENCES own_inventory(id) ON DELETE CASCADE,
  marketplace_listing_id UUID REFERENCES marketplace_listings(id) ON DELETE CASCADE,
  
  -- Customization
  customization JSONB,
  
  -- Pricing (calculated)
  price DECIMAL(10,2) NOT NULL,
  
  quantity INTEGER DEFAULT 1,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_cart_customer ON cart_items(customer_id);

-- ============================================
-- WISHLIST
-- ============================================

CREATE TABLE wishlist_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  
  design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
  own_inventory_id UUID REFERENCES own_inventory(id) ON DELETE CASCADE,
  marketplace_listing_id UUID REFERENCES marketplace_listings(id) ON DELETE CASCADE,
  
  notes TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_wishlist_customer ON wishlist_items(customer_id);

-- ============================================
-- REVIEWS
-- ============================================

CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  
  -- Review type
  review_type TEXT NOT NULL, -- product or store
  product_id UUID, -- design_id or own_inventory_id
  
  -- Content
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  comment TEXT,
  images TEXT[],
  
  -- Moderation
  is_approved BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  
  -- Store response
  store_response TEXT,
  responded_at TIMESTAMP WITH TIME ZONE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_reviews_store ON reviews(store_id);
CREATE INDEX idx_reviews_product ON reviews(product_id);
CREATE INDEX idx_reviews_approved ON reviews(is_approved);

-- ============================================
-- TRY-ON SESSIONS (Photo-based virtual try-on)
-- ============================================

CREATE TABLE tryon_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  design_id UUID NOT NULL REFERENCES designs(id) ON DELETE CASCADE,
  store_id UUID REFERENCES stores(id) ON DELETE SET NULL,
  
  -- Try-on data
  uploaded_photo_url TEXT,
  result_image_url TEXT,
  success BOOLEAN DEFAULT false,
  
  -- Metadata
  device_info JSONB, -- browser, OS, screen size
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_tryon_design ON tryon_sessions(design_id);
CREATE INDEX idx_tryon_customer ON tryon_sessions(customer_id);

-- ============================================
-- CUSTOMIZATION REQUESTS (Complex/Quote)
-- ============================================

CREATE TABLE customization_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  design_id UUID REFERENCES designs(id) ON DELETE SET NULL,
  
  -- Request details
  description TEXT NOT NULL,
  inspiration_images TEXT[],
  requested_changes JSONB,
  
  -- Quote
  status TEXT DEFAULT 'pending', -- pending, quoted, accepted, rejected, completed
  quoted_price DECIMAL(10,2),
  estimated_timeline TEXT,
  quote_notes TEXT,
  
  -- Timestamps
  quoted_at TIMESTAMP WITH TIME ZONE,
  accepted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_customization_store ON customization_requests(store_id);
CREATE INDEX idx_customization_status ON customization_requests(status);

-- ============================================
-- NOTIFICATIONS
-- ============================================

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  recipient_type TEXT NOT NULL, -- store or customer
  recipient_id UUID NOT NULL, -- store_id or customer_id
  
  -- Notification content
  type TEXT NOT NULL, -- order_placed, payment_received, status_updated, etc.
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  action_url TEXT,
  
  -- Channels
  channels TEXT[] DEFAULT '{}', -- ['email', 'sms', 'whatsapp', 'in_app']
  
  -- Status
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMP WITH TIME ZONE,
  
  -- Metadata
  metadata JSONB,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_notifications_recipient ON notifications(recipient_type, recipient_id);
CREATE INDEX idx_notifications_unread ON notifications(is_read);

-- ============================================
-- ANALYTICS EVENTS
-- ============================================

CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  event_type TEXT NOT NULL, -- product_viewed, tryon_started, add_to_cart, etc.
  
  store_id UUID REFERENCES stores(id) ON DELETE SET NULL,
  customer_