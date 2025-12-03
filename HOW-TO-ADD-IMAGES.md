# Product Structure (400 Total Products)

## How It Works

You will have **400 products total** organized into **100 groups of 4**.

### Example: Sofas

```
Main Grid (shows 100 best images):
- Sofa Design 1 ← (best looking, shows in grid)
- ????(other 3 hidden from grid)

Detail Page (when click Sofa Design 1):
- Hero: Sofa Design 1 (large)
- Below: Sofa Design 2, Sofa Design 3, Sofa Design 4
```

## Data Structure

Edit `src/data/products.ts`:

```typescript
export const products = [
  // Group 1: Chimneys (4 types)
  { id: 0, title: "Chimney Type 1", image: "/chimney-1.jpg", relatedTo: "chimney" },
  { id: 1, title: "Chimney Type 2", image: "/chimney-2.jpg", relatedTo: "chimney" },
  { id: 2, title: "Chimney Type 3", image: "/chimney-3.jpg", relatedTo: "chimney" },
  { id: 3, title: "Chimney Type 4", image: "/chimney-4.jpg", relatedTo: "chimney" },
  
  // Group 2: Sofas (4 types)
  { id: 4, title: "Sofa Design 1", image: "/sofa-1.jpg", relatedTo: "sofa" },
  { id: 5, title: "Sofa Design 2", image: "/sofa-2.jpg", relatedTo: "sofa" },
  { id: 6, title: "Sofa Design 3", image: "/sofa-3.jpg", relatedTo: "sofa" },
  { id: 7, title: "Sofa Design 4", image: "/sofa-4.jpg", relatedTo: "sofa" },
  
  // ... 98 more groups
];
```

## Key Points

1. **relatedTo**: Groups products together (e.g., all sofas have `relatedTo: "sofa"`)
2. **Main Grid**: Show IDs 0, 4, 8, 12... (first of each group) = 100 products
3. **Detail Page**: When click Sofa 1 → show Sofa 2, 3, 4 below

## Total Count

- 100 groups × 4 variants = **400 products**
- Main grid shows: **100 best images** (first from each group)
- Detail page shows: **3 other variants** of same product

## How to Display Only First of Group in Grid

Update `index.tsx`:

```typescript
// Only show first product from each group
const gridProducts = products.filter((p, idx, arr) => {
  return idx === 0 || p.relatedTo !== arr[idx-1].relatedTo;
});
```

This way your main page shows 100 items, and each has 3 related variants!
