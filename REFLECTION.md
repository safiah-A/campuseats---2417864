# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
   Plain DOM code --> High risk of UI getting out of sync with data if a step is missed.
   React --> UI stays perfectly synced with state automatically.

2. Why must a component name start with a capital letter?
   Capitalized tag names are treated as custom JavaScript variables. Then, JSX converts it into functions

3. What does a fragment <>...</> do, and why not just use a <div>?
   Function is placed between here. It is to call it.

4. Name one benefit of splitting the UI into small components.
   Reusability. Easy to call and use it many times without having to write the code again.

# Week 6 reflection

### 1. Explain, step by step, what happens from the moment you click

Place order until the new order appears on your Orders page.
Name the functions in your own code that run, and say why you
never call setOrders yourself.

When I click **Place order** on `CartPage.jsx`, the `handlePlaceOrder(details)` function runs. It calls `await placeOrders` from `src/services/orders.js`, which groups the cart items by `vendorId` using a `Map` and creates a Firestore `writeBatch` so that one order document per vendor is written atomically into the `orders` collection with `status: "Received"` and `createdAt: serverTimestamp()`. Once `batch.commit()` succeeds, `handlePlaceOrder` calls `clearCart()` (from `CartProvider.jsx`) to empty the localStorage cart and then calls `navigate("/orders")`. On `OrdersPage.jsx`, the `useMyOrders()` hook calls `subscribeToMyOrders(uid, ...)` inside `useEffect`, which attaches a live Firestore `onSnapshot` listener filtered by `where("studentUid", "==", uid)`. I never call `setOrders` manually after placing, updating, or cancelling an order because Firestore pushes every change straight to the `onSnapshot` callback, which sorts the orders newest-first and updates the UI automatically.

### 2. Why is orders a top-level collection, and why does each order

copy vendorName and each item’s name and price instead of
storing only IDs?

Making `orders` a top-level collection instead of nesting it under `vendors/{vendorId}/orders` lets a student fetch all of their own orders across every shop in one simple query (`where("studentUid", "==", uid)`), rather than having to query each vendor separately or manage a collection group index. Each order copies `vendorName` as well as each item's `name` and `price` (denormalization) for two reasons: first, it saves extra Firestore reads so the Orders page can render immediately without fetching every vendor and menu document; second, it acts as a historical snapshot, so if a vendor later changes a dish's price or name in their menu, past orders still accurately show what the student originally ordered and paid.

### 3. Your personal feature: which Firestore path and fields hold its

data, and which line of your code reads it? Paste that line.

My personal feature stores each menu item's `spiceLevel` (an integer from `0` to `3`) inside the Firestore subcollection path `vendors/{vendorId}/menu/{itemId}`. When a user picks a maximum spice level in `VendorPage.jsx`, `useVendor(id, Number(maxSpice))` passes it to `subscribeToMenu` in `src/services/vendors.js`, which queries Firestore directly with `where("spiceLevel", "<=", maxSpice)` and streams the matching documents live via `onSnapshot`. The line of code that reads and filters it is:

# Week 7 reflection

1. Line 1 targets every document inside a vendor's menu subcollection using the wildcard {itemId}. Line 2 sets allow read: if true;, which means anyone—even if they are not logged in—can view menu items while browsing stalls. Lines 3 and 4 control all write operations (create, update, and delete), protecting every field on an item including price, available, and spiceLevel. First, isAdmin() allows a user whose users/{uid}.role is 'admin' to manage any menu. Otherwise, the condition signedIn() && vendorOwner(vendorId) == request.auth.uid checks that the user is authenticated and that their UID matches the ownerUid stored on the parent vendors/{vendorId} document. If neither condition is true, Firestore stops the request with a permission-denied error, blocking students and other vendors from editing items they do not own.

2. For users, only the owning user (isUser(uid)) or an admin can read a profile; a user can create their own document only with role == 'student', update their own document without changing role, and only an admin can delete it or change roles. For vendors, anyone can read a stall once approved == true, while unapproved applications can only be read by the ownerUid or an admin; a signed-in user can create an application with approved == false, the owner can update it without changing approved or ownerUid, and only an admin can approve or delete stalls. For menu, anyone can read the items, while only the stall's ownerUid or an admin can create, update, or delete them (including spiceLevel). For orders, only the student (studentUid), the vendor owner (vendorOwnerUid), or an admin can read an order. A signed-in student can create their own order only with status == 'Received' and a matching vendorOwnerUid. Once created, the vendor owner can update only the status field, while the student can only update pickupTime or delete the order if its status is still 'Received'.

3. Hiding the vendor dashboard link or edit buttons in React (Header.jsx and RoleRoute.jsx) only improves the user interface and does not provide real security. Because React runs entirely inside the user's browser, anyone with a valid login can open DevTools, bypass the interface, and call Firestore's updateDoc() directly from the browser console. Without server-side protection, a student could use that direct call to lower a menu item's price, change its spiceLevel, or even attempt to update their own role to 'admin'. What actually stops them is firestore.rules, which is enforced on Google's Firestore servers before any database operation happens. Every read and write request is checked against those rules regardless of what the frontend displays, so an unauthorized updateDoc() from a student account is immediately rejected with permission-denied.
