# MongoDB Schema Reference

## Database: `prince-cakes`

---

### Collection: `products`

```json
{
  "_id": "ObjectId",
  "name": "String (required)",
  "description": "String (required)",
  "price": "Number (required)",
  "category": "Enum: cake | chocolate | custom | celebration",
  "image": "String (path to uploaded file)",
  "offerBadge": "String (e.g. '10% OFF', 'Bestseller')",
  "discountPercent": "Number (0–100)",
  "isFeatured": "Boolean",
  "isBestSeller": "Boolean",
  "isSpotlight": "Boolean",
  "isActive": "Boolean",
  "tags": ["String"],
  "sortOrder": "Number",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

### Collection: `galleries`

```json
{
  "_id": "ObjectId",
  "image": "String (required — path to file)",
  "caption": "String",
  "category": "Enum: cake | chocolate | other",
  "isActive": "Boolean",
  "createdAt": "Date (indexed DESC — newest first)",
  "updatedAt": "Date"
}
```

---

### Collection: `reviews`

```json
{
  "_id": "ObjectId",
  "customerName": "String (required)",
  "rating": "Number 1–5 (required)",
  "message": "String (required)",
  "isApproved": "Boolean (default false — requires admin approval)",
  "isFeatured": "Boolean",
  "createdAt": "Date (indexed DESC)",
  "updatedAt": "Date"
}
```

---

### Collection: `orders`

```json
{
  "_id": "ObjectId",
  "customerName": "String (required)",
  "phone": "String (required)",
  "whatsapp": "String",
  "occasionType": "String (required)",
  "deliveryDate": "Date",
  "orderDetails": "String (required)",
  "status": "Enum: new | contacted | confirmed | delivered | cancelled",
  "adminNote": "String",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

### Collection: `faqs`

```json
{
  "_id": "ObjectId",
  "question": "String (required)",
  "answer": "String (required)",
  "isActive": "Boolean",
  "sortOrder": "Number (lower = appears first)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

### Collection: `stats`

```json
{
  "_id": "ObjectId",
  "chocolatesMade": "Number",
  "cakesDelivered": "Number",
  "avgRating": "Number (e.g. 4.9)",
  "happyCustomers": "Number",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

### Collection: `settings`

```json
{
  "_id": "ObjectId",
  "key": "String (unique — e.g. 'hero_tagline')",
  "value": "Mixed (any JSON-serialisable value)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Indexes

| Collection | Field       | Type   | Purpose                        |
|------------|-------------|--------|--------------------------------|
| galleries  | createdAt   | DESC   | Latest photos first            |
| reviews    | createdAt   | DESC   | Latest reviews first           |
| settings   | key         | Unique | Single-value key-value store   |
