# ETX Rentals website

Static site. No build step. Hosted on Vercel from this repo.

## Files
- `index.html` - the page (layout, styles, reservation form logic)
- `trailers.js` - every trailer: name, price, specs, photos. Drives the top ribbon, the trailer carousel, and the reservation form dropdown
- `photos.js` - the "More photos" gallery
- `images/` - photos (`NAME-sm.jpg` ~800px and `NAME-lg.jpg` ~1800px) and logos

## Add or edit a trailer
Edit `trailers.js`. Change a price, spec, or name, or copy an entry to add a new trailer.
To give a trailer photos, add them to its `photos` list (see the comment at the top of the file).

## Add a gallery photo
1. Save two resized copies in `images/`: `NAME-sm.jpg` and `NAME-lg.jpg`
2. Add `{ f: "NAME", alt: "Short description" }` to `photos.js`
3. Commit and push. Vercel redeploys automatically.

## Turn on online reservations
The reservation form works now, but until it is connected it sends each request as a text message to the shop.
To get requests by email instead:
1. Create a free form at formspree.io using the owner's email
2. Open `index.html`, find `var FORM_ENDPOINT = '';` near the bottom, and paste the form URL between the quotes
3. Commit and push

## Change phone, address, or pricing text
Edit `index.html`. Search for `903-746-2304`, `2418 N Jefferson`, or `$100`.
