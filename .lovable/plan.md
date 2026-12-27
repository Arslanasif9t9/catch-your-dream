# Catch Your Dreams — Premium E-commerce Website Plan

## Maqsad
Pakistan ke customers ke liye ek premium, English-language online store banana jo sirf teen product families — Jewellery, Stylish Clothes, aur Bouquets — par focused ho. Customer ka shopping experience pehle mukammal hoga; uske baad persistent backend, customer accounts aur admin panel aayenge.

## Confirmed direction
- Brand: Catch Your Dreams, user ke diye hue logo ke mutabiq.
- Brand look: logo ke blush/pale pink, rose-copper aur black rang; romantic luxury aur editorial fashion feel.
- Product scope: sirf Jewellery, Stylish Clothes, aur Bouquets; koi additional top-level category nahi.
- Launch market/currency: Pakistan / PKR.
- Storefront language: English.
- Customer accounts: naam, phone, saved addresses aur preferences jaisi customer-owned profile details rakhni hain.
- Build order: pehle customer-facing frontend; uske baad backend aur admin panel.
- AI assistant: admin setting se control hoga; off par customers ko bilkul nazar nahi aayega, on par available hoga. Pehli dafa default on/off abhi confirm hona baqi hai.

## Build order

### 1. Brand foundation aur customer frontend
- Website ka reusable visual system: blush backgrounds, black typography, copper highlights, refined serif display type aur readable modern sans-serif text.
- Premium, mobile-first homepage: cinematic brand introduction, teen category stories, curated collections, featured products aur gifting/occasion entry points.
- Jewellery, clothes aur bouquets ke alag browse/collection pages; har page par category ke mutabiq filters, sorting, product cards aur no-results state.
- Product detail pages: strong imagery, price, materials/fabric/flower details, size ya dimensions, care guidance, stock/delivery information ke liye jagah, related items aur clear add-to-cart action.
- Search, sort, filtering, wishlist, cart, quantity controls, discount-code area aur checkout ke customer-facing screens.
- Customer account ke sign-in, create-account, profile, saved-address, preferences aur order-history screens. Is pehle phase mein ye screens frontend/demo rahengi; real sign-in aur saved records backend phase mein wire honge.
- Guest checkout ka option rakha jayega taake account banana purchase ke liye lazmi na ho.
- Desktop, tablet aur mobile par complete layout; accessible labels, keyboard use, readable contrast aur reduced-motion setting ka khayal.

### 2. Store ko aam shops se zyada yaadgar banana
- “Dream Finder” quiz: occasion, recipient, style, budget aur product family ke jawab se relevant items dhoondhne mein madad.
- Gift/occasion editor: Jewellery, clothes aur bouquets ko ek occasion ke liye saath browse karne aur matching suggestions dekhne ka flow.
- Category-specific product confidence: jewellery material aur care guide; clothes ke liye fit/size guide; bouquets ke liye flower details, care aur delivery-date selection ki jagah.
- “Complete the moment” recommendations: ek product dekhte waqt doosri do allowed families se tasteful pairings.
- Gift note/wrapping aur wishlist ke liye clear customer flow; feature ko tabhi live karna jab business rules aur fulfillment tay hon.

### 3. Backend aur customer accounts
Frontend review ke baad Lovable Cloud enable karke secure, persistent store data wire hoga.
- Product catalog, categories, variants, images, materials/sizes, prices, stock, collections, cart, wishlist, customer profiles, saved addresses, orders aur order items ke records.
- Customer profile aur address data sirf usi signed-in customer ko accessible ho; admin access role ke zariye control ho.
- Account screens ko real sign-up/sign-in, profile updates, saved addresses, wishlist aur order history se connect karna.
- Product, price aur stock values ko server-side authoritative rakhna; browser input ko price ka source na banana.

### 4. Admin panel aur business control
- Admin-only sign-in aur protected dashboard.
- Products, variants, category assignment (sirf teen allowed families), photos, prices, stock, collections aur product details manage karna.
- Orders, customer records, delivery status, promo codes aur basic store reports dekhna/manage karna.
- Store settings: Pakistan/PKR launch values, shipping rules, return/contact information aur checkout configuration.
- AI assistant ka on/off switch. Assistant off ho to customer pages par launcher ya chat panel render nahi hoga; on ho to customer-facing entry point dikhaya jayega. Default state user ke pending jawab ke mutabiq set hogi.

### 5. Real checkout aur order workflow
- Frontend phase mein checkout sirf visual/demo hoga; koi fake card collection ya real payment nahi.
- Backend phase mein Pakistan/PKR ke liye supported payment method, merchant account, shipping/delivery policy, cancellation/return rules aur order notifications confirm karke integrate karna.
- Order total, discount, shipping fee aur available stock server par verify karna; successful payment/confirmed order ke baad hi order ko paid/fulfillable mark karna.
- Test mode mein checkout, failed/cancelled payment, stock change aur repeat-submit scenarios check karna; live charges user ki merchant setup/approval ke baghair enable nahi honge.

### 6. AI shopping assistant
- Lovable AI Gateway ke zariye assistant, lekin sirf user ke explicit Generate/Send action par.
- Jawab product catalog aur approved store information se: product details, material/care/size, category guidance, delivery/returns information aur site navigation.
- Recommendations ko available products se link karna; unavailable detail par andaza na lagana, balkeh saaf kehna ke information confirm nahi.
- Admin toggle ka server-side rule actual access ko control karega; frontend se toggle chhupana akela security/control mechanism nahi hoga.
- Default ON/OFF state pending hai; jawab ke baad plan mein final ki jayegi.

### 7. Quality checks aur launch tayyari
- Desktop/tablet/mobile par main shopping journeys: browse → product → cart → checkout; account, saved address aur wishlist flows.
- Keyboard, screen-reader labels, color contrast, reduced-motion aur animations ki performance review.
- Product, price, stock, order access aur admin/customer permissions ke security checks.
- Real products, photos, prices, shipping/return policy, support contact aur payment provider milne ke baad demo content ko production information se replace karna.

## Visual aur motion direction
Premium-magazine jaisa storefront: expressive photography, uncluttered layouts, blush space, black contrast aur copper details. Motion purposeful hogi — gentle entrance reveals, smooth category transitions, tactile button/cart feedback aur image interactions; har section ko animate karke noisy nahi banaya jayega. Reduced-motion preference par movement kam ya band rahegi.

## Technical details
- Naya web app is project ke TanStack Start stack par scaffold hoga.
- Phase 1 ka catalog sample/demo content se frontend ko complete karega; demo prices/products ko real business data samajh kar launch nahi kiya jayega.
- Lovable Cloud ko web app foundation banne ke baad enable karke database, authentication aur persistent store records use honge.
- AI Gateway integration assistant phase mein add hogi; implementation se pehle current SDK guide aur model availability verify ki jayegi.
- Payment aur delivery provider abhi choose nahi kiye gaye; Pakistan/PKR aur actual merchant setup ke mutabiq backend phase mein confirm honge.

## Abhi pending faisla
- Assistant ki admin setting pehli baar banne par default ON ho ya OFF.
