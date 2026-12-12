PAWAN COMPUTERS - STYLE FACTORY V2

Seven blends of style 1 (Flat Brutalist), 4 (Product Showcase) and 11 (E-commerce Listing)
from the first factory. The numbers in each name show which styles it mixes.

index.html            The switcher. A slim bar at the top shows the style number
                      and name. Use the left/right arrows, tap the name to pick
                      from the list, swipe the bar, or press the arrow keys.
                      The address keeps your pick (for example index.html#03-showcase-market),
                      so a link opens that style.
designs/NN-name.html  Each style as a complete home page. Each one works on its own.
designs/shared.js     Parts list and prices (same as V3), the booking queue, the quick
                      RAM order and the request form. Edit prices here.
designs/shared.css    Small shared base (reset, toast).

Request form: every style posts to the same Google Form with the same packed text
as V1/V3 (REQ is home, amc or other).

Book Parts: the buttons go to ../../v3/parts.html, which assumes this folder sits
next to the v3 folder (website-pc/factory_v2 and website-pc/v3). Change BOOK_PARTS_URL at
the top of designs/shared.js if it lives elsewhere. The RAM queue is kept in the
browser under the same key as V3, so it carries over to Book Parts.

The style pages are marked noindex because they are previews. Remove that line from
the chosen style when it becomes the real home page.
