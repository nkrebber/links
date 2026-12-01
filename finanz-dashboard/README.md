# Originalquellen-Dashboard

- `history.json` – einzige Datenquelle (Zeitreihen, Snapshot, Schwellen, Termine, Trigger-Log).
- `originalquellen-dashboard.tsx` – Canvas-Seite (`grok/canvas`). Zwischen `// @data-start` und `// @data-end` steht eine Kopie von `history.json`.
- `scripts/embed-data.py` – kopiert `history.json` in die `.tsx`.

## Aktualisieren

1. `history.json` pflegen: Reihen ergänzen, `latest_snapshot` aktualisieren, neuen Eintrag an `snapshots` **anhängen**, ausgelöste Schwellen in `trigger_log` eintragen.
2. `python3 scripts/embed-data.py` (im Ordner `finanz-dashboard/`).

Achsenbeschriftung, Ampel für Geldmarkt und Zinsen, Schwellen-Check, Veränderung zur Vorwoche, Termine und „Stand“ werden daraus berechnet.
Das Ultimo-Fenster für die SRF-Schwelle steht in `triggers_baseline.geldmarkt_thresholds.ultimo_window`.
