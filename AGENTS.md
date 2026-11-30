# Project rules
- Keep site sections in `src/components/site` and compose their order in the index route so content updates preserve the existing component architecture.
- Use the existing Reveal and Button components for new sections so motion and controls stay consistent with the current site.
- Live HMS demo is an iframe of the external demo site with an ~8s load timeout fallback card, because the site may block embedding.
