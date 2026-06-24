# Limitations

- Live routing is not executed without user-provided provider credentials.
- Docker build/run could not be verified in this local environment because Docker is not installed.
- Demo traffic, incidents, tolls, and geometry are synthetic and must not be interpreted as live.
- Google-derived route geometry is not rendered on the demo SVG map.
- Official toll schedule update automation is scaffolded as a future enhancement; current demo rules are examples.
- Victorian public holiday logic is represented by an explicit flag in tests, not an automatic holiday feed.
- SQLite persistence is documented and Docker volume is provided, but the current MVP stores scenario state in browser memory/local exports rather than a database.
