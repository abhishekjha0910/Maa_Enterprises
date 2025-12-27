# Feature Guide: Firebase E-commerce Enhancements

This document guides you through the new features added to the application.

## 1. Mock Payment & Checkout
- **Location**: `/checkout`
- **How to Test**:
    1. Add items to your cart.
    2. Proceed to checkout.
    3. Fill in the required shipping details.
    4. Click **"Complete Order (Mock)"**.
    5. The app will simulate a 2-second processing delay.
    6. Upon success, you will see a "Payment Successful" toast, and the cart will be cleared.
- **Backend Action**: 
    - Creates an order in **Firestore** (`orders` collection).
    - Decrements stock in `products` collection.
    - Logs a simulated "Email Sent" message to the browser console.

## 2. Admin Product Image Upload
- **Location**: `/admin` (accessible if logged in as admin)
- **How to Test**:
    1. Login with an admin account (email containing "admin").
    2. Click **"Add Product"** or the **Edit icon** on an existing product.
    3. In the dialog, use the **File Input** to select an image from your computer.
    4. Click "Create" or "Update".
    5. The image is uploaded to **Firebase Storage**, and the URL is saved to the product document.

## 3. Order History
- **Location**: `/orders` (in the User Dropdown menu)
- **How to Test**:
    1. Login as a regular user.
    2. Place an order via Checkout.
    3. Navigate to **My Orders**.
    4. You will see the list of your past orders fetched solely from Firestore.

## 4. Search & Filtering
- **Location**: Search Bar in Header -> press Enter -> `/search`
- **How to Test**:
    1. Type "shirt" or "dress" in the header search bar and press Enter.
    2. You are redirected to the Search Results page.
    3. Use the **Price Slider** or **Category Checkboxes** on the sidebar to filter results in real-time.

## 5. Product Reviews
- **Location**: `/product/:id` (Product Detail Page)
- **How to Test**:
    1. Go to any product page.
    2. Scroll down to the **Customer Reviews** section.
    3. Click **"Write a Review"** (must be logged in).
    4. Submit a rating and comment.
    5. The review appears immediately (saved to Firestore subcollection `products/{id}/reviews`).

## 6. Wishlist to Cart
- **Location**: Wishlist Sidebar (Heart icon in Header)
- **How to Test**:
    1. Add an item to your wishlist (Heart icon on product card).
    2. Open the Wishlist Sidebar.
    3. Click **"Add to Bag"** next to an item.
    4. The item moves to your cart (defaulting to Size M/One Size for quick add) and is removed from the wishlist.

## 7. Inventory Management
- **Logic**:
    - When an order is placed, a Firestore Batch operation runs.
    - It finds the product document and decrements the `stock` field (or `stock.Size`) by the ordered quantity.
    - **Note**: Ensure your `products` in Firestore have a `stock` number field for this to work visibly (otherwise it initializes/decrements content).

## Troubleshooting
- **Firebase Config**: Ensure `src/lib/firebase.ts` has your valid project config.
- **Rules**: Ensure Firestore/Storage rules allow reading/writing for authenticated users.
