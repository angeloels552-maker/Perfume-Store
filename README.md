# Perfume store

A small catalog website. Visitors browse perfumes, pick a size, and tap **Order on WhatsApp** to send a ready-made message. No backend, no payment gateway.

## Change the business details and products

Open `script.js`. Everything you edit is at the top, above the line that says "you do not need to change anything below":

- `CONFIG.brandName`: the shop name.
- `CONFIG.whatsappNumber`: country code plus number, digits only (Namibia example: `264811234567`).
- `PRODUCTS`: one block per perfume. The ones in there are samples.

## Add photos

1. Compress each photo first (for example with Squoosh) so the site loads fast on mobile data.
2. Put the files in an `images/` folder.
3. Set `image: "images/your-file.jpg"` on that product. Without a photo, a bottle placeholder shows.

## Put it online for free

1. Create a GitHub repository and upload these files (plus the `images/` folder).
2. Connect the repository to Netlify or Vercel and deploy. It gives you a free link that updates whenever you change the files.

## Files

- `index.html`: page structure
- `style.css`: layout and look (one column on phones, three on desktop)
- `script.js`: products, category filter and WhatsApp links
