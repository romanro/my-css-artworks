# Artworks gallery

Make it easy to see the collection at a glance and open a piece on any device. Limit this change to the gallery page. Keep the sky, navigation, individual artwork pages and URLs.

## Approaches

Roman chose the exhibition grid for an immediate overview. A slideshow would give each piece more space but hide the rest. Alternating portfolio rows would leave room for stories but require more scrolling.

## Proposed layout

Center the handwritten heading “Artworks” above “Every piece is drawn with HTML and CSS.” Replace the long introduction and its toggle. Leave room for the fixed navigation.

Use two equal columns on desktop and one on phones. Center a single work at the width of one column. Show each preview in full, preserving its proportions, with rounded corners and a soft shadow. Keep the title and arrow visible below it. Make the entire card one link with visible keyboard focus. Use a subtle lift and zoom on hover and respect reduced motion.

## Collection

Sunset currently has a flat blue preview and a placeholder page. Propose listing Crossbones alone until Sunset is ready. Keep Sunset’s route intact. Use the same published list for the grid and gallery structured data.

## Verification

Check one and multiple cards, narrow and wide screens, both sky tones, keyboard and touch navigation, and reduced motion. Tune spacing and breakpoints against the actual previews. Run lint and a production build.
