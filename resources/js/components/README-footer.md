# Site Footer Component

Component footer yang strictly follow design.json specifications untuk The19Room Library.

## Versi yang Tersedia

### 1. `site-footer.tsx` (Recommended)
- Menggunakan CSS variables dengan styled-jsx
- Fleksibel dan mudah dikustomisasi
- Strictly follow design.json

### 2. `site-footer-simple.tsx`
- Versi sederhana tanpa styled-jsx
- Menggunakan Tailwind CSS classes langsung
- Kompatibel dengan semua setup

### 3. `site-footer-css.tsx`
- Menggunakan external CSS file
- CSS variables terpisah untuk kemudahan maintenance
- Import CSS: `import '../../css/footer.css'`

## Spesifikasi Design

### Colors
- **Background**: `#4F4D3D` (dark-olive)
- **Text**: `#FFFFFF` (white)
- **Text Muted**: `rgba(255,255,255,0.85)` (white 85%)
- **Divider**: `rgba(255,255,255,0.15)` (white 15%)

### Typography
- **Font Family**: Poppins, ui-sans-serif, system-ui, sans-serif
- **Title**: 18px, weight 700, uppercase, tracking 0.06em
- **Body**: 14px, weight 500, leading 1.7
- **Copyright**: 13px, weight 500

### Layout
- **Container**: max-width 1280px
- **Padding**: 48px vertical, 24px horizontal (40px on lg+)
- **Grid**: 1 column mobile, 3 columns desktop
- **Gaps**: 18px rows, 48px columns
- **Map Height**: 200px

## Usage

```tsx
import SiteFooter from '@/components/site-footer';

export default function Layout() {
  return (
    <div>
      {/* Your content */}
      <SiteFooter />
    </div>
  );
}
```

## Content

### Location Column
- Address: Jl. Dipati Ukur No.66C, Lebakgede, Kecamatan Coblong, Kota Bandung, Jawa Barat 40132
- Google Maps iframe embedded

### Operational Hours Column
- Tuesday - Friday: 11:00 - 19:30
- Saturday: 08:00 - 13:00
- Sunday - Monday: Closed

### Contacts Column
- Phone: 08534214514
- Phone: 021 02131313
- Email: lmao@gmail.com

### Copyright
- Text: "2024 The19Room Library. All rights reserved."

## Responsive Behavior

- **Mobile**: Single column layout, stacked vertically
- **Desktop**: Three column layout, side by side
- **Map**: Responsive iframe, maintains 200px height
- **Text**: Responsive font sizes and spacing

## Customization

### CSS Variables (site-footer.tsx)
```css
:root {
  --footer-bg: #4F4D3D;
  --footer-text: #FFFFFF;
  --footer-text-muted: rgba(255,255,255,0.85);
  --footer-divider: rgba(255,255,255,0.15);
  --footer-section-y: 48px;
  --footer-gap-rows: 18px;
  --footer-gap-cols: 48px;
}
```

### External CSS (site-footer-css.tsx)
Import the CSS file and use semantic class names:
```tsx
import '../../css/footer.css';
```

## Design Compliance

✅ **Strictly follows design.json**:
- Dark-olive background (#4F4D3D)
- White text with proper contrast
- Uppercase titles with tracking
- Proper spacing and typography
- Responsive grid layout
- Google Maps integration
- Copyright bar with divider

## Notes

- Google Maps iframe menggunakan placeholder URL
- Ganti dengan URL Google Maps yang sesuai dengan lokasi actual
- Semua spacing dan typography mengikuti design.json specifications
- Component fully responsive dan accessible
