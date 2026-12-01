import {
  Page, Section, Text, Table, Status, Segmented, LineChart, LinkCards, Callout, Rows,
  useState, useGrokTheme,
} from "grok/canvas";

// ---------------------------------------------------------------------------
// Daten: werden von scripts/embed-data.py aus history.json eingesetzt.
// Nicht von Hand ändern, sondern history.json pflegen und das Skript laufen lassen.
// ---------------------------------------------------------------------------
// @data-start
const H = {
 "schema_version": 2,
 "updated_at": "2026-12-01T20:57:43+01:00",
 "canvas_id": "289454db-c7f6-4d2c-9519-a4c259960e62",
 "canvas_url": "https://cursor.com/canvas/store-03057a68-0eed-4a5e-84e9-4553aa60884e/289454db-c7f6-4d2c-9519-a4c259960e62",
 "series": {
  "nyfed_srf_total_accepted_bn_usd": [
   {
    "date": "2026-10-29",
    "value": 0.031
   },
   {
    "date": "2026-10-30",
    "value": 0.0
   },
   {
    "date": "2026-11-02",
    "value": 0.002
   },
   {
    "date": "2026-11-03",
    "value": 0.005
   },
   {
    "date": "2026-11-04",
    "value": 0.0
   },
   {
    "date": "2026-11-05",
    "value": 0.0
   },
   {
    "date": "2026-11-06",
    "value": 0.0
   },
   {
    "date": "2026-11-09",
    "value": 0.005
   },
   {
    "date": "2026-11-10",
    "value": 0.005
   },
   {
    "date": "2026-11-12",
    "value": 0.001
   },
   {
    "date": "2026-11-13",
    "value": 0.0
   },
   {
    "date": "2026-11-16",
    "value": 0.002
   },
   {
    "date": "2026-11-17",
    "value": 0.104
   },
   {
    "date": "2026-11-18",
    "value": 0.0
   },
   {
    "date": "2026-11-19",
    "value": 0.003
   },
   {
    "date": "2026-11-20",
    "value": 0.001
   },
   {
    "date": "2026-11-23",
    "value": 0.0
   },
   {
    "date": "2026-11-24",
    "value": 0.002
   },
   {
    "date": "2026-11-25",
    "value": 0.0
   },
   {
    "date": "2026-11-27",
    "value": 23.15
   },
   {
    "date": "2026-11-30",
    "value": 41.668
   },
   {
    "date": "2026-12-01",
    "value": 34.01
   }
  ],
  "nyfed_sofr_pct": [
   {
    "date": "2026-10-28",
    "value": 3.94,
    "p99": 4.02,
    "volume_bn": 3074
   },
   {
    "date": "2026-10-29",
    "value": 3.94,
    "p99": 4.02,
    "volume_bn": 3145
   },
   {
    "date": "2026-10-30",
    "value": 3.95,
    "p99": 4.03,
    "volume_bn": 3175
   },
   {
    "date": "2026-11-02",
    "value": 3.95,
    "p99": 4.03,
    "volume_bn": 3268
   },
   {
    "date": "2026-11-03",
    "value": 3.97,
    "p99": 4.05,
    "volume_bn": 3260
   },
   {
    "date": "2026-11-04",
    "value": 3.94,
    "p99": 4.02,
    "volume_bn": 3207
   },
   {
    "date": "2026-11-05",
    "value": 3.92,
    "p99": 4.0,
    "volume_bn": 3256
   },
   {
    "date": "2026-11-06",
    "value": 3.89,
    "p99": 3.97,
    "volume_bn": 3174
   },
   {
    "date": "2026-11-09",
    "value": 3.88,
    "p99": 3.96,
    "volume_bn": 3100
   },
   {
    "date": "2026-11-10",
    "value": 3.89,
    "p99": 3.97,
    "volume_bn": 3159
   },
   {
    "date": "2026-11-12",
    "value": 3.9,
    "p99": 3.98,
    "volume_bn": 3138
   },
   {
    "date": "2026-11-13",
    "value": 3.9,
    "p99": 3.97,
    "volume_bn": 3092
   },
   {
    "date": "2026-11-16",
    "value": 3.93,
    "p99": 4.0,
    "volume_bn": 3170
   },
   {
    "date": "2026-11-17",
    "value": 3.92,
    "p99": 3.99,
    "volume_bn": 3173
   },
   {
    "date": "2026-11-18",
    "value": 3.9,
    "p99": 3.98,
    "volume_bn": 3134
   },
   {
    "date": "2026-11-19",
    "value": 3.91,
    "p99": 3.98,
    "volume_bn": 3161
   },
   {
    "date": "2026-11-20",
    "value": 3.92,
    "p99": 4.0,
    "volume_bn": 3141
   },
   {
    "date": "2026-11-23",
    "value": 3.92,
    "p99": 3.99,
    "volume_bn": 3173
   },
   {
    "date": "2026-11-24",
    "value": 3.94,
    "p99": 4.02,
    "volume_bn": 3158
   },
   {
    "date": "2026-11-25",
    "value": 3.95,
    "p99": 4.03,
    "volume_bn": 3145
   },
   {
    "date": "2026-11-27",
    "value": 3.98,
    "p99": 4.08,
    "volume_bn": 3110
   },
   {
    "date": "2026-11-30",
    "value": 4.03,
    "p99": 4.1,
    "volume_bn": 3445
   }
  ],
  "fred_RPONTSYD_bn_usd": [
   {
    "date": "2026-10-29",
    "value": 0.011
   },
   {
    "date": "2026-10-30",
    "value": 0.0
   },
   {
    "date": "2026-11-02",
    "value": 0.002
   },
   {
    "date": "2026-11-03",
    "value": 0.0
   },
   {
    "date": "2026-11-04",
    "value": 0.0
   },
   {
    "date": "2026-11-05",
    "value": 0.0
   },
   {
    "date": "2026-11-06",
    "value": 0.0
   },
   {
    "date": "2026-11-09",
    "value": 0.003
   },
   {
    "date": "2026-11-10",
    "value": 0.002
   },
   {
    "date": "2026-11-12",
    "value": 0.001
   },
   {
    "date": "2026-11-13",
    "value": 0.0
   },
   {
    "date": "2026-11-16",
    "value": 0.002
   },
   {
    "date": "2026-11-17",
    "value": 0.102
   },
   {
    "date": "2026-11-18",
    "value": 0.0
   },
   {
    "date": "2026-11-19",
    "value": 0.001
   },
   {
    "date": "2026-11-20",
    "value": 0.001
   },
   {
    "date": "2026-11-23",
    "value": 0.0
   },
   {
    "date": "2026-11-24",
    "value": 0.002
   },
   {
    "date": "2026-11-25",
    "value": 0.0
   },
   {
    "date": "2026-11-27",
    "value": 22.75
   },
   {
    "date": "2026-11-30",
    "value": 8.216
   },
   {
    "date": "2026-12-01",
    "value": 22.354
   }
  ],
  "fred_RRPONTSYD_bn_usd": [
   {
    "date": "2026-10-29",
    "value": 0.353
   },
   {
    "date": "2026-10-30",
    "value": 4.375
   },
   {
    "date": "2026-11-02",
    "value": 5.087
   },
   {
    "date": "2026-11-03",
    "value": 0.427
   },
   {
    "date": "2026-11-04",
    "value": 0.225
   },
   {
    "date": "2026-11-05",
    "value": 0.125
   },
   {
    "date": "2026-11-06",
    "value": 0.15
   },
   {
    "date": "2026-11-09",
    "value": 0.252
   },
   {
    "date": "2026-11-10",
    "value": 0.152
   },
   {
    "date": "2026-11-12",
    "value": 0.25
   },
   {
    "date": "2026-11-13",
    "value": 0.325
   },
   {
    "date": "2026-11-16",
    "value": 0.182
   },
   {
    "date": "2026-11-17",
    "value": 0.351
   },
   {
    "date": "2026-11-18",
    "value": 0.331
   },
   {
    "date": "2026-11-19",
    "value": 0.405
   },
   {
    "date": "2026-11-20",
    "value": 0.401
   },
   {
    "date": "2026-11-23",
    "value": 0.35
   },
   {
    "date": "2026-11-24",
    "value": 0.301
   },
   {
    "date": "2026-11-25",
    "value": 0.3
   },
   {
    "date": "2026-11-27",
    "value": 0.35
   },
   {
    "date": "2026-11-30",
    "value": 0.242
   },
   {
    "date": "2026-12-01",
    "value": 0.57
   }
  ],
  "fred_WRESBAL_mn_usd": [
   {
    "date": "2026-08-26",
    "value": 2924936.0
   },
   {
    "date": "2026-09-02",
    "value": 2894531.0
   },
   {
    "date": "2026-09-09",
    "value": 2991310.0
   },
   {
    "date": "2026-09-16",
    "value": 3013794.0
   },
   {
    "date": "2026-09-23",
    "value": 2930193.0
   },
   {
    "date": "2026-09-30",
    "value": 2948090.0
   },
   {
    "date": "2026-10-07",
    "value": 3029659.0
   },
   {
    "date": "2026-10-14",
    "value": 3022140.0
   },
   {
    "date": "2026-10-21",
    "value": 2962607.0
   },
   {
    "date": "2026-10-28",
    "value": 2893770.0
   },
   {
    "date": "2026-11-04",
    "value": 2930088.0
   },
   {
    "date": "2026-11-11",
    "value": 2960603.0
   },
   {
    "date": "2026-11-18",
    "value": 2979656.0
   },
   {
    "date": "2026-11-25",
    "value": 2963667.0
   }
  ],
  "fred_DGS10_pct": [
   {
    "date": "2026-10-27",
    "value": 4.99
   },
   {
    "date": "2026-10-28",
    "value": 5.05
   },
   {
    "date": "2026-10-29",
    "value": 4.98
   },
   {
    "date": "2026-10-30",
    "value": 4.94
   },
   {
    "date": "2026-11-02",
    "value": 4.91
   },
   {
    "date": "2026-11-03",
    "value": 4.95
   },
   {
    "date": "2026-11-04",
    "value": 4.9
   },
   {
    "date": "2026-11-05",
    "value": 4.84
   },
   {
    "date": "2026-11-06",
    "value": 4.86
   },
   {
    "date": "2026-11-09",
    "value": 4.88
   },
   {
    "date": "2026-11-10",
    "value": 4.98
   },
   {
    "date": "2026-11-12",
    "value": 5.1
   },
   {
    "date": "2026-11-13",
    "value": 5.15
   },
   {
    "date": "2026-11-16",
    "value": 5.12
   },
   {
    "date": "2026-11-17",
    "value": 5.1
   },
   {
    "date": "2026-11-18",
    "value": 5.07
   },
   {
    "date": "2026-11-19",
    "value": 5.04
   },
   {
    "date": "2026-11-20",
    "value": 4.92
   },
   {
    "date": "2026-11-23",
    "value": 4.92
   },
   {
    "date": "2026-11-24",
    "value": 4.91
   },
   {
    "date": "2026-11-25",
    "value": 4.85
   },
   {
    "date": "2026-11-27",
    "value": 4.94
   },
   {
    "date": "2026-11-30",
    "value": 4.93
   }
  ],
  "fred_DGS2_pct": [
   {
    "date": "2026-10-27",
    "value": 4.7
   },
   {
    "date": "2026-10-28",
    "value": 4.67
   },
   {
    "date": "2026-10-29",
    "value": 4.61
   },
   {
    "date": "2026-10-30",
    "value": 4.56
   },
   {
    "date": "2026-11-02",
    "value": 4.59
   },
   {
    "date": "2026-11-03",
    "value": 4.61
   },
   {
    "date": "2026-11-04",
    "value": 4.58
   },
   {
    "date": "2026-11-05",
    "value": 4.46
   },
   {
    "date": "2026-11-06",
    "value": 4.51
   },
   {
    "date": "2026-11-09",
    "value": 4.56
   },
   {
    "date": "2026-11-10",
    "value": 4.73
   },
   {
    "date": "2026-11-12",
    "value": 4.86
   },
   {
    "date": "2026-11-13",
    "value": 4.88
   },
   {
    "date": "2026-11-16",
    "value": 4.83
   },
   {
    "date": "2026-11-17",
    "value": 4.8
   },
   {
    "date": "2026-11-18",
    "value": 4.8
   },
   {
    "date": "2026-11-19",
    "value": 4.76
   },
   {
    "date": "2026-11-20",
    "value": 4.63
   },
   {
    "date": "2026-11-23",
    "value": 4.63
   },
   {
    "date": "2026-11-24",
    "value": 4.63
   },
   {
    "date": "2026-11-25",
    "value": 4.61
   },
   {
    "date": "2026-11-27",
    "value": 4.69
   },
   {
    "date": "2026-11-30",
    "value": 4.74
   }
  ],
  "fred_T10Y2Y_pct": [
   {
    "date": "2026-10-28",
    "value": 0.38
   },
   {
    "date": "2026-10-29",
    "value": 0.37
   },
   {
    "date": "2026-10-30",
    "value": 0.38
   },
   {
    "date": "2026-11-02",
    "value": 0.32
   },
   {
    "date": "2026-11-03",
    "value": 0.34
   },
   {
    "date": "2026-11-04",
    "value": 0.32
   },
   {
    "date": "2026-11-05",
    "value": 0.38
   },
   {
    "date": "2026-11-06",
    "value": 0.35
   },
   {
    "date": "2026-11-09",
    "value": 0.32
   },
   {
    "date": "2026-11-10",
    "value": 0.25
   },
   {
    "date": "2026-11-12",
    "value": 0.24
   },
   {
    "date": "2026-11-13",
    "value": 0.27
   },
   {
    "date": "2026-11-16",
    "value": 0.29
   },
   {
    "date": "2026-11-17",
    "value": 0.3
   },
   {
    "date": "2026-11-18",
    "value": 0.27
   },
   {
    "date": "2026-11-19",
    "value": 0.28
   },
   {
    "date": "2026-11-20",
    "value": 0.29
   },
   {
    "date": "2026-11-23",
    "value": 0.29
   },
   {
    "date": "2026-11-24",
    "value": 0.28
   },
   {
    "date": "2026-11-25",
    "value": 0.24
   },
   {
    "date": "2026-11-27",
    "value": 0.25
   },
   {
    "date": "2026-11-30",
    "value": 0.19
   }
  ],
  "fred_BAMLH0A0HYM2_pct": [
   {
    "date": "2026-10-30",
    "value": 3.44
   },
   {
    "date": "2026-11-02",
    "value": 3.43
   },
   {
    "date": "2026-11-03",
    "value": 3.4
   },
   {
    "date": "2026-11-04",
    "value": 3.32
   },
   {
    "date": "2026-11-05",
    "value": 3.48
   },
   {
    "date": "2026-11-06",
    "value": 3.42
   },
   {
    "date": "2026-11-09",
    "value": 3.34
   },
   {
    "date": "2026-11-10",
    "value": 3.3
   },
   {
    "date": "2026-11-11",
    "value": 3.3
   },
   {
    "date": "2026-11-12",
    "value": 3.2
   },
   {
    "date": "2026-11-13",
    "value": 3.23
   },
   {
    "date": "2026-11-16",
    "value": 3.34
   },
   {
    "date": "2026-11-17",
    "value": 3.43
   },
   {
    "date": "2026-11-18",
    "value": 3.47
   },
   {
    "date": "2026-11-19",
    "value": 3.52
   },
   {
    "date": "2026-11-20",
    "value": 3.76
   },
   {
    "date": "2026-11-23",
    "value": 3.63
   },
   {
    "date": "2026-11-24",
    "value": 3.72
   },
   {
    "date": "2026-11-25",
    "value": 3.77
   },
   {
    "date": "2026-11-26",
    "value": 3.77
   },
   {
    "date": "2026-11-27",
    "value": 3.68
   },
   {
    "date": "2026-11-30",
    "value": 3.6
   }
  ],
  "fred_DCOILBRENTEU_usd": [
   {
    "date": "2026-10-26",
    "value": 128.12
   },
   {
    "date": "2026-10-27",
    "value": 123.1
   },
   {
    "date": "2026-10-28",
    "value": 119.2
   },
   {
    "date": "2026-10-29",
    "value": 115.28
   },
   {
    "date": "2026-10-30",
    "value": 120.15
   },
   {
    "date": "2026-11-02",
    "value": 107.39
   },
   {
    "date": "2026-11-03",
    "value": 107.03
   },
   {
    "date": "2026-11-04",
    "value": 91.84
   },
   {
    "date": "2026-11-05",
    "value": 97.96
   },
   {
    "date": "2026-11-06",
    "value": 97.83
   },
   {
    "date": "2026-11-09",
    "value": 91.03
   },
   {
    "date": "2026-11-10",
    "value": 90.16
   },
   {
    "date": "2026-11-11",
    "value": 92.14
   },
   {
    "date": "2026-11-12",
    "value": 95.42
   },
   {
    "date": "2026-11-13",
    "value": 95.17
   },
   {
    "date": "2026-11-16",
    "value": 92.9
   },
   {
    "date": "2026-11-17",
    "value": 92.94
   },
   {
    "date": "2026-11-18",
    "value": 92.88
   },
   {
    "date": "2026-11-19",
    "value": 95.17
   },
   {
    "date": "2026-11-20",
    "value": 92.76
   },
   {
    "date": "2026-11-23",
    "value": 91.2
   },
   {
    "date": "2026-11-24",
    "value": 91.8
   }
  ]
 },
 "latest_snapshot": {
  "status": {
   "geldmarkt_liquiditaet": "warning",
   "makro_zinsen": "warning",
   "finanzstabilitaet": "warning",
   "kernwerte_sec": "accent"
  },
  "geldmarkt": {
   "srf_total_bn": {
    "2026-11-27": 23.15,
    "2026-11-30": 41.668,
    "2026-12-01": 34.01
   },
   "srf_min_bid_rate_pct": 4.0,
   "sofr_pct": 4.03,
   "sofr_date": "2026-11-30",
   "sofr_p99_pct": 4.1,
   "sofr_volume_bn": 3445,
   "fed_funds_range": {
    "lower_pct": 3.75,
    "upper_pct": 4.0
   },
   "iorb_pct": 3.9,
   "on_rrp_bn": 0.57,
   "on_rrp_date": "2026-12-01",
   "reserves_bn": 2963.667,
   "reserves_date": "2026-11-25",
   "srf_treasury_bn": {
    "2026-11-27": 22.75,
    "2026-11-30": 8.216,
    "2026-12-01": 22.354
   },
   "srf_treasury_source": "FRED RPONTSYD (nur Treasury-Sicherheiten)"
  },
  "zinsen": {
   "dgs10": 4.93,
   "dgs2": 4.74,
   "date_10y_2y": "2026-11-30",
   "t10y2y": 0.19,
   "t10y2y_date": "2026-11-30",
   "hy_oas": 3.6,
   "hy_date": "2026-11-30",
   "brent_fred": 91.8,
   "brent_date": "2026-11-24"
  },
  "notenbanken": {
   "fed": {
    "last": "2026-10-28 (Halten, 10:2, 2 Stimmen für Anhebung)",
    "next": "2026-12-08/09",
    "rate_lower_pct": 3.75,
    "rate_upper_pct": 4.0,
    "next_time_mez": "20:00"
   },
   "ezb": {
    "last": "2026-10-29 (Halten)",
    "next": "2026-12-17",
    "erwartung": "Anhebung auf 2,75 % (Reuters-Umfrage 71/71)",
    "deposit_rate_pct": 2.5,
    "expected_pct": 2.75,
    "next_time_mez": "14:15"
   },
   "boe": {
    "last": "2026-11-05 (+25 bp, 8:1)",
    "next": "2026-12-17",
    "rate_pct": 4.0,
    "next_time_mez": "13:00"
   },
   "boj": {
    "last": "2026-10-30 (Halten, 8:1)",
    "next": "2026-12-18",
    "rate_pct": 1.25
   }
  },
  "inflation_arbeitsmarkt": {
   "hvpi_ez_nov_flash": 3.7,
   "hvpi_ez_okt": 4.0,
   "hvpi_core_nov": 2.4,
   "vpi_de_nov": 2.6,
   "us_cpi_okt_mom_sa": 0.4,
   "us_cpi_yoy_okt": "nicht veröffentlicht (Okt. 2025 fehlt, Shutdown)",
   "us_cpi_yoy_sep": 3.7,
   "nfp_okt_k": 165,
   "unemployment_okt": 4.1,
   "next_nfp": "2026-12-04",
   "hvpi_energy_nov": 18.1,
   "vpi_de_core_nov": 2.2,
   "vpi_de_energy_nov": 9.6,
   "vpi_de_next": "Dez. 2026 (endgültige Nov.-Daten, Termin prüfen)",
   "us_cpi_next": "Dez. 2026 (Termin prüfen)"
  },
  "finanzstabilitaet": {
   "fed_fsr": "13.11.2026, Box 2.2 Leverage in the Data Center Buildout: >680 Mrd $ Schuldenemission bis Okt. 2026 (2023: 130 Mrd $), >3 Bio $ außerbilanzielle Verpflichtungen",
   "fdic_latest_failure": {
    "name": "United Fidelity Bank, fsb",
    "city": "Evansville, IN",
    "date": "2026-11-27",
    "acquirer": "First-Citizens Bank & Trust Company"
   },
   "fdic_failures_2026": 7
  },
  "kernwerte": {
   "NVDA": {
    "position": {
     "shares": 50,
     "entry_eur": 150.46,
     "venue": "Xetra"
    },
    "latest_8k": [
     "2026-11-23 0001045810-26-000090 (Item 5.02: Huang wieder CEO)",
     "2026-11-17 0001045810-26-000088 (Item 2.02: Q3 FY27)",
     "2026-11-12 0001045810-26-000082 (Item 5.02: Rücktritt Huang, Kress Interim-CEO)"
    ],
    "latest_10q": "2026-08-26 0001045810-26-000075 (Q2 FY27, Stichtag 26.07.2026)",
    "latest_10k": "2026-02-25 0001045810-26-000021 (FY26)",
    "q3_10q_filed": false,
    "q3": {
     "revenue_bn": 115.8,
     "dc_bn": 107.6,
     "gm_gaap": 74.8,
     "q4_guidance_bn": 130.0,
     "commitments_total_bn": 518,
     "supply_capacity_bn": 390,
     "neocloud_bn": 32,
     "guarantees_max_bn": 118.0,
     "sb_energy_guarantee_bn": 105.0,
     "inventory_bn": 39.7,
     "dso": 64
    },
    "price": {
     "date": "2026-11-30",
     "eur": 137.98,
     "venue": "Xetra"
    },
    "ceo_events": [
     {
      "event_date": "2026-11-11",
      "filing_date": "2026-11-12",
      "accession": "0001045810-26-000082",
      "what": "Rücktritt Huang, Kress Interim-CEO"
     },
     {
      "event_date": "2026-11-22",
      "filing_date": "2026-11-23",
      "accession": "0001045810-26-000090",
      "what": "Huang wieder CEO"
     }
    ],
    "q3_10q_due": "2026-12-04",
    "q3_10q_due_note": "40-Tage-Frist (Large Accelerated Filer) ab Quartalsende 25.10.2026"
   },
   "TSLA": {
    "latest_10q": "2026-10-22 0001628280-26-066775 (Q3 2026)",
    "latest_8k": "2026-10-21 0001628280-26-066738 (Q3-Zahlen)",
    "q3_deliveries": 486532,
    "q3_production": 464391,
    "fsd_subs_mn": 1.74,
    "fsd_eu_countries": 9,
    "fcf_bn": 1.531,
    "revenue_bn": 28.046
   },
   "ASML": {
    "latest_6k": "2026-10-14 0001628280-26-065813 (Q3 2026)",
    "latest_20f": "nicht im Prüffenster",
    "q3_sales_bn_eur": 11.662,
    "gm": 57.5,
    "q4_guidance": "14,2–15,2 Mrd €",
    "fy26": "44–45 Mrd €",
    "bookings": "nicht mehr separat berichtet; Angebot 2027/28 deckt Nachfrage laut ASML nicht"
   },
   "OXY": {
    "latest_10q": "2026-11-09 0001628280-26-072198 (Q3 2026)",
    "latest_8k": "2026-11-18 0000950157-26-001273 (Tender Offers Anleihen)",
    "principal_debt_bn": 10.0,
    "fcf_bwc_bn": 2.8,
    "debt_retired_ytd_bn": 10.4
   },
   "BBAI": "8-K 25.11.2026 (Item 8.01): Warrants (11,50 $) verfallen 07.12.2026",
   "IBM": "8-K 19.11.2026: Anleiheemission (Notes 2029/2031/2033), kein Earnings-Event",
   "ACN": "keine neuen Material-Events (letztes 10-K 16.10.2026)",
   "UAA": "keine neuen Material-Events (letztes 10-Q 06.11.2026)",
   "HELP": "6-K 16.11.2026: positive Phase-3-Topline APPROACH (HLP003, MDD, −7,6 MADRS ggü. Placebo); KOL-Webcast 02.12.2026 14:00 MEZ",
   "GPO": {
    "factsheet": "LLB per 30.11.2026",
    "nav_r_thes": 179.77,
    "ytd_pct": 10.22,
    "1y_pct": 10.64,
    "aktienquote_pct": 77.27,
    "aktienquote_stand": "Morningstar, Portfolio 30.09.2026",
    "regime": "Normalphase (Basis 80 %), keine Stressausweitung auf 90/100 %",
    "aktienquote_note": "Quote aus Portfolio 30.09.; Factsheet 30.11. nennt NAV/Performance"
   },
   "13F_Q3_2026": "Dataroma: Duan Yongping (H&H) TSLA +20,7 %, NVDA −63,1 %; Berkshire hält OXY (4,82 % Portfolio); Tepper NVDA +31 %; ARK NVDA +85 %, TSLA +22 %"
  },
  "status_note": "Geldmarkt- und Zinsampel werden im Dashboard aus triggers_baseline berechnet; die Werte hier sind der Stand der letzten Ausgabe."
 },
 "triggers_baseline": {
  "nvda": {
   "last_10q_accession": "0001045810-26-000075",
   "last_10k_accession": "0001045810-26-000021",
   "last_8k_accession": "0001045810-26-000090",
   "last_8k_date": "2026-11-23",
   "expect": "Q3-FY27-10-Q (Stichtag 25.10.2026) noch nicht eingereicht",
   "guarantees_max_bn": 118.0,
   "commitments_bn": 518,
   "q3_10q_due": "2026-12-04"
  },
  "tsla": {
   "last_8k": "0001628280-26-066738",
   "last_10q": "0001628280-26-066775"
  },
  "asml": {
   "last_6k": "0001628280-26-065813"
  },
  "oxy": {
   "last_8k": "0000950157-26-001273",
   "last_10q": "0001628280-26-072198"
  },
  "fdic": {
   "last_failure": "United Fidelity Bank, fsb",
   "date": "2026-11-27",
   "fund": "10556"
  },
  "geldmarkt_thresholds": {
   "srf_total_bn_alert": 10.0,
   "sofr_above_range_top_pct": 4.0,
   "sofr_p99_alert_pct": 4.15,
   "on_rrp_note": "praktisch leer (<1 Mrd $)",
   "reserves_floor_bn": 2850,
   "ultimo_window": {
    "business_days_before_month_end": 2,
    "business_days_after_month_start": 1,
    "note": "Fenster um den Monatswechsel: vorletzter und letzter Geschäftstag des Monats plus erster Geschäftstag des Folgemonats. SRF-Abrufe darin gelten als Ultimo-Effekt."
   }
  },
  "zinsen_thresholds": {
   "dgs10_alert_pct": 5.15,
   "hy_oas_alert_pct": 4.0,
   "t10y2y_inversion": 0.0,
   "dgs10_alert_rule": "Wert >= Schwelle zählt als berührt"
  },
  "termine": [
   {
    "date": "2026-12-02",
    "time_mez": "14:00",
    "title": "Helus Pharma: KOL-Webcast zu APPROACH"
   },
   {
    "date": "2026-12-03",
    "time_mez": null,
    "title": "Huang vor dem Bankenausschuss des Senats"
   },
   {
    "date": "2026-12-04",
    "time_mez": "14:30",
    "title": "US-Arbeitsmarktbericht November"
   },
   {
    "date": "2026-12-04",
    "time_mez": null,
    "title": "Frist Nvidia Q3-10-Q (40 Tage nach 25.10.)"
   },
   {
    "date": "2026-12-07",
    "time_mez": null,
    "title": "Verfall der BigBear.ai-Warrants"
   },
   {
    "date": "2026-12-09",
    "time_mez": "20:00",
    "title": "FOMC-Entscheidung (Sitzung 08./09.12.)"
   },
   {
    "date": "2026-12-15",
    "time_mez": null,
    "title": "EU-Abstimmung zu Tesla FSD"
   },
   {
    "date": "2026-12-17",
    "time_mez": "13:00",
    "title": "Bank of England"
   },
   {
    "date": "2026-12-17",
    "time_mez": "14:15",
    "title": "EZB"
   },
   {
    "date": "2026-12-17",
    "time_mez": null,
    "title": "HVPI November final"
   },
   {
    "date": "2026-12-18",
    "time_mez": null,
    "title": "Bank of Japan"
   }
  ]
 },
 "trigger_log": [
  {
   "date": "2026-11-13",
   "trigger": "zinsen_thresholds.dgs10_alert_pct",
   "value": 5.15,
   "threshold": 5.15,
   "result": "berührt"
  },
  {
   "date": "2026-11-27",
   "trigger": "geldmarkt_thresholds.srf_total_bn_alert",
   "value": 23.15,
   "threshold": 10.0,
   "result": "überschritten im Ultimo-Fenster"
  },
  {
   "date": "2026-11-30",
   "trigger": "geldmarkt_thresholds.srf_total_bn_alert",
   "value": 41.668,
   "threshold": 10.0,
   "result": "überschritten im Ultimo-Fenster"
  },
  {
   "date": "2026-11-30",
   "trigger": "geldmarkt_thresholds.sofr_above_range_top_pct",
   "value": 4.03,
   "threshold": 4.0,
   "result": "überschritten"
  },
  {
   "date": "2026-12-01",
   "trigger": "geldmarkt_thresholds.srf_total_bn_alert",
   "value": 34.01,
   "threshold": 10.0,
   "result": "überschritten im Ultimo-Fenster"
  }
 ],
 "snapshots": [
  {
   "as_of": "2026-12-01T20:57:43+01:00",
   "status": {
    "geldmarkt_liquiditaet": "warning",
    "makro_zinsen": "warning",
    "finanzstabilitaet": "warning",
    "kernwerte_sec": "accent"
   },
   "values": {
    "srf_total_bn": 34.01,
    "sofr_pct": 4.03,
    "on_rrp_bn": 0.57,
    "reserves_bn": 2963.667,
    "dgs10_pct": 4.93,
    "dgs2_pct": 4.74,
    "t10y2y_pct": 0.19,
    "hy_oas_pct": 3.6,
    "brent_usd": 91.8,
    "nvda_xetra_eur": 137.98,
    "gpo_nav_eur": 179.77
   },
   "note": "DGS10/DGS2 per 30.11. am 01.12. aus H.15 (Release 01.12.) und FRED nachgetragen"
  }
 ],
 "snapshots_note": "Bei jeder Ausgabe einen Eintrag anhängen, nicht überschreiben. Daraus lässt sich die Veränderung seit der letzten Ausgabe zeigen."
};
// @data-end

// ---------------------------------------------------------------------------
// Hilfsfunktionen
// ---------------------------------------------------------------------------
type Pt = { date: string; value: number; p99?: number; volume_bn?: number };
type Tone = "success" | "warning" | "danger" | "accent" | "neutral";

const S = H.series;
const SNAP = H.latest_snapshot;
const TB = H.triggers_baseline;
const GT = TB.geldmarkt_thresholds;
const ZT = TB.zinsen_thresholds;

const de = (d: number) => (v: number) =>
  v.toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d });
const signed = (d: number) => (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : "±"}${de(d)(Math.abs(v))}`;
const ddmm = (iso: string) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.`;
const last = (s: Pt[]) => s[s.length - 1];

/** Achsenbeschriftung: erster, letzter und jeder vierte Punkt (ohne Kollision am Ende). */
function axisLabels(dates: string[]): string[] {
  const n = dates.length;
  return dates.map((d, i) => (i === 0 || i === n - 1 || (i % 4 === 0 && n - 1 - i >= 3) ? ddmm(d) : ""));
}
function pts(series: Pt[], scale = 1) {
  const l = axisLabels(series.map((p) => p.date));
  return series.map((p, i) => ({ label: l[i], value: p.value * scale }));
}
const flat = (series: Pt[], v: number) => series.map(() => v);
/** Werte einer zweiten Reihe auf die Datumsachse der ersten legen. */
function alignTo(base: Pt[], other: Pt[], scale = 1): number[] {
  const m = new Map(other.map((p) => [p.date, p.value]));
  return base.map((p) => (m.get(p.date) ?? 0) * scale);
}
/** Letzter Punkt, der mindestens 7 Kalendertage vor dem jüngsten liegt. */
function weekAgo(s: Pt[]): Pt | undefined {
  const cut = new Date(last(s).date);
  cut.setDate(cut.getDate() - 7);
  const iso = cut.toISOString().slice(0, 10);
  return [...s].reverse().find((p) => p.date <= iso);
}
const maxPt = (s: Pt[]) => s.reduce((a, b) => (b.value > a.value ? b : a));
const niceCeil = (v: number, step: number) => Math.ceil(v / step) * step;
const toneRank: Record<Tone, number> = { success: 0, neutral: 0, accent: 1, warning: 2, danger: 3 };
const worst = (ts: Tone[]): Tone => ts.reduce((a, b) => (toneRank[b] > toneRank[a] ? b : a), "success" as Tone);

/**
 * Ultimo-Fenster laut triggers_baseline: die letzten N Geschäftstage eines
 * abgeschlossenen Monats und die ersten M Geschäftstage des Folgemonats.
 * Als Geschäftstage dienen die Tage, für die die NY Fed Daten veröffentlicht.
 */
function inUltimoWindow(dates: string[], i: number): boolean {
  const m = dates[i].slice(0, 7);
  const idx = dates.map((d, j) => (d.slice(0, 7) === m ? j : -1)).filter((j) => j >= 0);
  const pos = idx.indexOf(i);
  const monthClosed = dates.some((d) => d.slice(0, 7) > m);
  const monthHasPrev = dates.some((d) => d.slice(0, 7) < m);
  const w = GT.ultimo_window;
  return (monthClosed && pos >= idx.length - w.business_days_before_month_end)
    || (monthHasPrev && pos < w.business_days_after_month_start);
}

// ---------------------------------------------------------------------------
// Abgeleitete Kennzahlen
// ---------------------------------------------------------------------------
const srf: Pt[] = S.nyfed_srf_total_accepted_bn_usd;
const srfTsy: Pt[] = S.fred_RPONTSYD_bn_usd;
const sofr: Pt[] = S.nyfed_sofr_pct;
const rrp: Pt[] = S.fred_RRPONTSYD_bn_usd;
const res: Pt[] = S.fred_WRESBAL_mn_usd;
const y10: Pt[] = S.fred_DGS10_pct;
const y2: Pt[] = S.fred_DGS2_pct;
const spr: Pt[] = S.fred_T10Y2Y_pct;
const hy: Pt[] = S.fred_BAMLH0A0HYM2_pct;
const brent: Pt[] = S.fred_DCOILBRENTEU_usd;

const rangeTop: number = SNAP.geldmarkt.fed_funds_range.upper_pct;
const rangeBottom: number = SNAP.geldmarkt.fed_funds_range.lower_pct;
const rangeTxt = `${de(2)(rangeBottom)}–${de(2)(rangeTop)} %`;
const iorb: number = SNAP.geldmarkt.iorb_pct;

const srfDates = srf.map((p) => p.date);
const srfAlert: number = GT.srf_total_bn_alert;
const srfHits = srf.map((p, i) => ({ ...p, ultimo: inUltimoWindow(srfDates, i) })).filter((p) => p.value > srfAlert);
const srfHitsOutside = srfHits.filter((p) => !p.ultimo);
const srfMax = maxPt(srf);
const srfMaxIdx = srf.indexOf(srfMax);
const recentSrf = srf.slice(-3);
const tsyByDate = new Map(srfTsy.map((p) => [p.date, p.value]));

const y10Max = maxPt(y10);
const hyMax = maxPt(hy);
const brentChg = (last(brent).value / brent[0].value - 1) * 100;

const nvda = SNAP.kernwerte.NVDA;
const nvdaChg = (nvda.price.eur / nvda.position.entry_eur - 1) * 100;

interface Check {
  name: string; value: string; delta: string; threshold: string; tone: Tone; status: string; pillar: "geld" | "zins";
}
function deltaOf(s: Pt[], d: number, scale = 1, unit = ""): string {
  const w = weekAgo(s);
  return w ? `${signed(d)((last(s).value - w.value) * scale)}${unit} ggü. ${ddmm(w.date)}` : "–";
}

const checks: Check[] = [
  {
    pillar: "geld", name: `SRF-Abruf (${ddmm(last(srf).date)})`,
    value: `${de(1)(last(srf).value)} Mrd $`, delta: deltaOf(srf, 1, 1, " Mrd $"),
    threshold: `> ${de(0)(srfAlert)} Mrd $ außerhalb Ultimo`,
    ...(srfHitsOutside.length
      ? { tone: "danger" as Tone, status: `Ausgelöst ${srfHitsOutside.map((p) => ddmm(p.date)).join(", ")}` }
      : srfHits.length
        ? { tone: "warning" as Tone, status: `Nur im Ultimo-Fenster (${srfHits.map((p) => ddmm(p.date)).join(", ")})` }
        : { tone: "success" as Tone, status: "Ruhig" }),
  },
  {
    pillar: "geld", name: `SOFR (${ddmm(last(sofr).date)})`,
    value: `${de(2)(last(sofr).value)} % (99. Pz. ${de(2)(last(sofr).p99 ?? 0)} %)`, delta: deltaOf(sofr, 0, 100, " bp"),
    threshold: `> Spanne ${de(2)(rangeTop)} %; 99. Pz. > ${de(2)(GT.sofr_p99_alert_pct)} %`,
    ...((last(sofr).p99 ?? 0) > GT.sofr_p99_alert_pct
      ? { tone: "danger" as Tone, status: "99. Perzentil über Alarm" }
      : last(sofr).value > GT.sofr_above_range_top_pct
        ? { tone: "warning" as Tone, status: `Über Fed-Spanne und IORB (${de(2)(iorb)} %)` }
        : last(sofr).value > iorb
          ? { tone: "warning" as Tone, status: `Über IORB (${de(2)(iorb)} %)` }
          : { tone: "success" as Tone, status: "In der Spanne" }),
  },
  {
    pillar: "geld", name: `ON RRP (${ddmm(last(rrp).date)})`,
    value: `${de(2)(last(rrp).value)} Mrd $`, delta: deltaOf(rrp, 2, 1, " Mrd $"),
    threshold: "< 1 Mrd $ = praktisch leer",
    ...(last(rrp).value < 1 ? { tone: "warning" as Tone, status: "Praktisch leer" } : { tone: "success" as Tone, status: "Puffer vorhanden" }),
  },
  {
    pillar: "geld", name: `Bankreserven (${ddmm(last(res).date)})`,
    value: `${de(0)(last(res).value / 1000)} Mrd $`, delta: deltaOf(res, 0, 1 / 1000, " Mrd $"),
    threshold: `< ${de(0)(GT.reserves_floor_bn)} Mrd $`,
    ...(last(res).value / 1000 < GT.reserves_floor_bn
      ? { tone: "danger" as Tone, status: "Unter Untergrenze" }
      : last(res).value / 1000 < GT.reserves_floor_bn + 100
        ? { tone: "warning" as Tone, status: "Weniger als 100 Mrd $ Abstand" }
        : { tone: "success" as Tone, status: "Ausreichend" }),
  },
  {
    pillar: "zins", name: `US 10J (${ddmm(last(y10).date)})`,
    value: `${de(2)(last(y10).value)} %`, delta: deltaOf(y10, 0, 100, " bp"),
    threshold: `≥ ${de(2)(ZT.dgs10_alert_pct)} %`,
    ...(last(y10).value >= ZT.dgs10_alert_pct
      ? { tone: "danger" as Tone, status: "Auf/über Schwelle" }
      : y10Max.value >= ZT.dgs10_alert_pct
        ? { tone: "warning" as Tone, status: `Schwelle am ${ddmm(y10Max.date)} berührt (${de(2)(y10Max.value)} %)` }
        : { tone: "success" as Tone, status: "Unter Schwelle" }),
  },
  {
    pillar: "zins", name: `HY-Spread (${ddmm(last(hy).date)})`,
    value: `${de(2)(last(hy).value)} %`, delta: deltaOf(hy, 0, 100, " bp"),
    threshold: `> ${de(2)(ZT.hy_oas_alert_pct)} %`,
    ...(last(hy).value > ZT.hy_oas_alert_pct
      ? { tone: "danger" as Tone, status: "Über Schwelle" }
      : hyMax.value >= ZT.hy_oas_alert_pct - 0.25
        ? { tone: "warning" as Tone, status: `Nah an Schwelle (Hoch ${de(2)(hyMax.value)} % am ${ddmm(hyMax.date)})` }
        : { tone: "success" as Tone, status: "Unauffällig" }),
  },
  {
    pillar: "zins", name: `10J minus 2J (${ddmm(last(spr).date)})`,
    value: `${de(2)(last(spr).value)} %`, delta: deltaOf(spr, 0, 100, " bp"),
    threshold: `< ${de(2)(ZT.t10y2y_inversion)} % = invers`,
    ...(last(spr).value < ZT.t10y2y_inversion
      ? { tone: "danger" as Tone, status: "Invers" }
      : last(spr).value < 0.25
        ? { tone: "warning" as Tone, status: "Flach, Tendenz fallend" }
        : { tone: "success" as Tone, status: "Normal" }),
  },
];

const geldTone = worst(checks.filter((c) => c.pillar === "geld").map((c) => c.tone));
const zinsTone = worst(checks.filter((c) => c.pillar === "zins").map((c) => c.tone));
const toneLabel = (t: Tone, warn: string) => (t === "danger" ? "Alarm" : t === "warning" ? warn : "Ruhig");
const statusTone = (s: string): Tone => (s === "warning" || s === "danger" || s === "accent" || s === "success" ? s : "neutral");

const stand = (() => {
  const u: string = H.updated_at;
  return `${u.slice(8, 10)}.${u.slice(5, 7)}.${u.slice(0, 4)}, ${u.slice(11, 16)} Uhr MEZ`;
})();

// ---------------------------------------------------------------------------
// Wirkungskette
// ---------------------------------------------------------------------------
interface Stage { title: string; status: string; tone: Tone; lines: [string, string][]; effect: string }

const ia = SNAP.inflation_arbeitsmarkt;
const fdic = SNAP.finanzstabilitaet.fdic_latest_failure;

const stages: Stage[] = [
  {
    title: "Geldmarkt & Liquidität", status: toneLabel(geldTone, "Angespannt"), tone: geldTone,
    lines: [
      [`SRF-Abruf ${ddmm(srfMax.date)}`, `${de(1)(srfMax.value)} Mrd $`],
      [`SOFR ${ddmm(last(sofr).date)}`, `${de(2)(last(sofr).value)} %`],
      ["Fed-Zielspanne / IORB", `${rangeTxt} / ${de(2)(iorb)} %`],
      [`ON RRP ${ddmm(last(rrp).date)}`, `${de(2)(last(rrp).value)} Mrd $`],
      [`Reserven ${ddmm(last(res).date)}`, `${de(2)(last(res).value / 1e6)} Bio $`],
    ],
    effect: "Ultimo-Engpass, Puffer leer",
  },
  {
    title: "Makro, Zinsen & Stabilität", status: toneLabel(zinsTone, "Erhöht"), tone: zinsTone,
    lines: [
      [`US 10J ${ddmm(last(y10).date)}`, `${de(2)(last(y10).value)} %`],
      [`HY-Spread ${ddmm(last(hy).date)}`, `${de(2)(last(hy).value)} %`],
      ["HVPI Nov. (Kern)", `${de(1)(ia.hvpi_ez_nov_flash)} % (${de(1)(ia.hvpi_core_nov)} %)`],
      [`Brent seit ${ddmm(brent[0].date)}`, `${signed(0)(brentChg)} %`],
      ["FDIC-Schließung", ddmm(fdic.date)],
    ],
    effect: "Zinsdruck; Ölrückgang entlastet die Gesamtinflation",
  },
  {
    title: "Depot-Kernwerte & GPO", status: "Gemischt", tone: statusTone(SNAP.status.kernwerte_sec),
    lines: [
      [`NVDA Xetra ${ddmm(nvda.price.date)}`, `${de(2)(nvda.price.eur)} € (${signed(1)(nvdaChg)} %)`],
      ["NVDA Garantien max.", `${de(0)(nvda.q3.guarantees_max_bn)} Mrd $`],
      ["OXY Schulden", `${de(1)(SNAP.kernwerte.OXY.principal_debt_bn)} Mrd $`],
      ["ASML Q4-Ziel", SNAP.kernwerte.ASML.q4_guidance],
      ["GPO Aktienquote (30.09.)", `${de(1)(SNAP.kernwerte.GPO.aktienquote_pct)} %`],
    ],
    effect: `Bewertung hängt an Zinsen; NVDA-10-Q fällig ${ddmm(nvda.q3_10q_due)}`,
  },
];

function Chain() {
  const theme = useGrokTheme();
  const toneColor = (t: Tone): string =>
    t === "warning" ? theme.text.warning : t === "danger" ? theme.text.danger : t === "success" ? theme.text.success : t === "accent" ? theme.text.accent : theme.text.secondary;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, width: "100%" }}>
      {stages.map((s: Stage, i: number) => (
        <div
          key={s.title}
          style={{
            flex: "1 1 260px", minWidth: 0, maxWidth: "100%", boxSizing: "border-box", border: `1px solid ${theme.border.default}`, borderRadius: 16,
            padding: 20, display: "flex", flexDirection: "column", gap: 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: theme.text.tertiary }}>{`Stufe ${i + 1}${i < stages.length - 1 ? " →" : ""}`}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: toneColor(s.tone) }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: toneColor(s.tone), display: "inline-block" }} />
              {s.status}
            </span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: theme.text.primary }}>{s.title}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {s.lines.map((l: [string, string]) => (
              <div
                key={l[0]}
                style={{
                  display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12,
                  padding: "7px 0", borderTop: `1px solid ${theme.border.subtle}`, fontSize: 13,
                }}
              >
                <span style={{ color: theme.text.secondary }}>{l[0]}</span>
                <span style={{ color: theme.text.primary, fontWeight: 500, textAlign: "right" }}>{l[1]}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "auto", paddingTop: 6, fontSize: 12, color: theme.text.tertiary }}>{s.effect}</div>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tabellen (statisch, außerhalb der Komponente)
// ---------------------------------------------------------------------------
type GeldView = "srf" | "sofr" | "vol" | "rrp" | "res";
type ZinsView = "kurve" | "spread" | "hy" | "brent";
type MakroFilter = "alle" | "nb" | "infl" | "stab";
type WertFilter = "alle" | "kern" | "klein";
type Cell = string | { text: string; tone?: "success" | "warning" | "danger" };

const nb = SNAP.notenbanken;
const nextTxt = (d: string, t?: string | null) => `${d}${t ? `, ${t} Uhr MEZ` : ""}`;

const makro: { g: MakroFilter; row: Cell[] }[] = [
  { g: "nb", row: ["Fed (FOMC)", rangeTxt, "28.10.: Halten, 10:2 (2 Stimmen für +25 bp)", nextTxt("08./09.12.", nb.fed.next_time_mez)] },
  { g: "nb", row: ["EZB", `Einlage ${de(2)(nb.ezb.deposit_rate_pct)} %`, `29.10.: Halten; Reuters-Umfrage: 71 von 71 erwarten ${de(2)(nb.ezb.expected_pct)} %`, nextTxt("17.12.", nb.ezb.next_time_mez)] },
  { g: "nb", row: ["Bank of England", `${de(2)(nb.boe.rate_pct)} %`, "05.11.: +25 bp (8:1)", nextTxt("17.12.", nb.boe.next_time_mez)] },
  { g: "nb", row: ["Bank of Japan", `${de(2)(nb.boj.rate_pct)} %`, "30.10.: Halten (8:1); Anhebung auf 1,5 % erwartet", "18.12."] },
  { g: "infl", row: ["HVPI Eurozone", `${de(1)(ia.hvpi_ez_nov_flash)} %`, `Nov. Schätzung (Okt. ${de(1)(ia.hvpi_ez_okt)} %), Kern ${de(1)(ia.hvpi_core_nov)} %, Energie ${de(1)(ia.hvpi_energy_nov)} %`, "17.12. final"] },
  { g: "infl", row: ["VPI Deutschland", `${de(1)(ia.vpi_de_nov)} %`, `Nov., Kern ${de(1)(ia.vpi_de_core_nov)} %, Energie +${de(1)(ia.vpi_de_energy_nov)} %`, ia.vpi_de_next] },
  { g: "infl", row: ["US-CPI", `+${de(1)(ia.us_cpi_okt_mom_sa)} % ggü. Vormonat`, `Okt.; keine Jahresrate (Okt. 2025 nicht erhoben), Sep. ${de(1)(ia.us_cpi_yoy_sep)} %`, ia.us_cpi_next] },
  { g: "infl", row: ["US-Arbeitsmarkt (NFP)", `+${de(0)(ia.nfp_okt_k * 1000)}`, `Okt.; Arbeitslosenquote ${de(1)(ia.unemployment_okt)} %`, "04.12., 14:30 Uhr MEZ"] },
  { g: "infl", row: ["Brent", `${de(2)(last(brent).value)} $`, `${signed(1)(brentChg)} % seit ${ddmm(brent[0].date)}; drückt die Energiekomponente`, `FRED-Stand ${ddmm(last(brent).date)}`] },
  { g: "stab", row: ["Fed FSR, Box 2.2", { text: "Über 3 Bio $", tone: "warning" }, "13.11.: außerbilanzielle KI-Rechenzentrums-Verpflichtungen; Schuldenemission über 680 Mrd $ bis Okt. 2026", "Mai 2027"] },
  { g: "stab", row: ["FDIC-Bankschließungen", { text: `${SNAP.finanzstabilitaet.fdic_failures_2026} in 2026`, tone: "warning" }, `Zuletzt ${ddmm(fdic.date)}: ${fdic.name} (${fdic.city}), übernommen von First-Citizens`, "laufend"] },
];

const werte: { g: WertFilter; row: (string | JSX.Element)[] }[] = [
  { g: "kern", row: ["Nvidia (50 Stk)", <Status tone="warning">Beobachten</Status>, "8-K 23.11. (5.02): Huang wieder CEO; 8-K 17.11. (2.02): Q3 FY27", "0001045810-26-000090; 0001045810-26-000088", `Q3-Umsatz ${de(1)(nvda.q3.revenue_bn)} Mrd $; Q4-Ziel ${de(0)(nvda.q3.q4_guidance_bn)} Mrd $; Verpflichtungen ${de(0)(nvda.q3.commitments_total_bn)} Mrd $; Garantien max. ${de(0)(nvda.q3.guarantees_max_bn)} Mrd $ (SB Energy ${de(0)(nvda.q3.sb_energy_guarantee_bn)} Mrd $). Q3-10-Q fällig bis ${ddmm(nvda.q3_10q_due)}. Xetra ${de(2)(nvda.price.eur)} € vs. Einstieg ${de(2)(nvda.position.entry_eur)} € (${signed(1)(nvdaChg)} %)`] },
  { g: "kern", row: ["Tesla (300 Stk)", <Status tone="neutral">Neutral</Status>, "10-Q 22.10. (Q3 2026); 8-K 21.10.", "0001628280-26-066775; 0001628280-26-066738", "Q3: 486.532 Auslieferungen, Umsatz 28,0 Mrd $, FCF 1,5 Mrd $; 1,74 Mio. FSD-Abos, FSD in 9 EU-Ländern; EU-Abstimmung 15.12."] },
  { g: "kern", row: ["ASML (30 Stk)", <Status tone="success">Stabil</Status>, "6-K 14.10. (Q3 2026)", "0001628280-26-065813", "Q3-Umsatz 11,7 Mrd €, Marge 57,5 %; Q4-Ziel 14,2–15,2 Mrd €; Angebot 2027/28 deckt Nachfrage laut ASML nicht"] },
  { g: "kern", row: ["Occidental (400 Stk)", <Status tone="success">Stabil</Status>, "10-Q 09.11.; 8-K 18.11. (Rückkauf-Angebote Anleihen)", "0001628280-26-072198; 0000950157-26-001273", "Schulden auf 10,0 Mrd $ (seit Jahresbeginn −10,4 Mrd $); FCF vor Working Capital 2,8 Mrd $"] },
  { g: "klein", row: ["BigBear.ai", <Status tone="neutral">Hinweis</Status>, "8-K 25.11. (8.01)", "0001836981-26-000096", "Warrants (11,50 $) verfallen am 07.12.2026"] },
  { g: "klein", row: ["Helus Pharma", <Status tone="accent">Ereignis</Status>, "6-K 16.11.", "0000950103-26-017524", "Positive Phase-3-Daten APPROACH (HLP003, MDD): −7,6 MADRS-Punkte ggü. Placebo; KOL-Webcast 02.12., 14:00 Uhr MEZ"] },
  { g: "klein", row: ["IBM", <Status tone="neutral">Ruhig</Status>, "8-K 19.11. (9.01)", "0001104659-26-130189", "Anleiheemission (Laufzeiten 2029/2031/2033), kein Ergebnis-Ereignis"] },
  { g: "klein", row: ["Accenture", <Status tone="neutral">Ruhig</Status>, "10-K 16.10.", "0001467373-26-000049", "Keine neuen wesentlichen Meldungen"] },
  { g: "klein", row: ["Under Armour", <Status tone="neutral">Ruhig</Status>, "10-Q 06.11.", "0001336917-26-000163", "Keine neuen wesentlichen Meldungen"] },
  { g: "klein", row: ["GPO (Beck)", <Status tone="success">Normalphase</Status>, "Factsheet per 30.11.", "AT0000A2B4T3", `Aktienquote ${de(1)(SNAP.kernwerte.GPO.aktienquote_pct)} % (Portfolio 30.09., Morningstar), keine Ausweitung auf 90/100 %; seit Jahresbeginn +${de(1)(SNAP.kernwerte.GPO.ytd_pct)} %, Anteilswert ${de(2)(SNAP.kernwerte.GPO.nav_r_thes)} €`] },
  { g: "klein", row: ["13F Q3 2026", <Status tone="neutral">Info</Status>, "Dataroma, Stand 30.09.", "–", "Duan Yongping: TSLA +20,7 %, NVDA −63,1 %; Berkshire hält OXY; Tepper NVDA +31 %; ARK NVDA +85 %, TSLA +22 %"] },
];

const today: string = H.updated_at.slice(0, 10);
const termine = (TB.termine as { date: string; time_mez: string | null; title: string }[])
  .filter((t) => t.date >= today)
  .map((t) => ({ lead: ddmm(t.date), title: t.title, ...(t.time_mez ? { meta: `${t.time_mez} Uhr MEZ` } : {}) }));

// ---------------------------------------------------------------------------
// Stabile Props: Alles, was Charts und Tabellen bekommen, wird hier EINMAL
// beim Laden berechnet. Würde es im Render neu erzeugt (neue Arrays, neue
// format-Funktionen, neue <Status>-Elemente), zeichnen Charts bei jedem
// Re-Render komplett neu und animieren erneut, und das sieht wie Flimmern aus.
// ---------------------------------------------------------------------------
const fmt = {
  mrd0: (v: number) => `${de(0)(v)} Mrd $`,
  mrd1: (v: number) => `${de(1)(v)} Mrd $`,
  mrd2: (v: number) => `${de(2)(v)} Mrd $`,
  bio2: (v: number) => `${de(2)(v)} Bio $`,
  pct2: (v: number) => `${de(2)(v)} %`,
  usd2: (v: number) => `${de(2)(v)} $`,
};

type ChartProps = Record<string, unknown>;

const GELD_CHARTS: Record<GeldView, ChartProps> = {
  srf: {
    points: pts(srf), floor: 0, ceiling: niceCeil(srfMax.value * 1.1, 5), format: fmt.mrd1,
    labels: ["SRF gesamt je Tag"],
    lines: [
      { label: "davon Treasury (RPONTSYD)", values: alignTo(srf, srfTsy) },
      { label: `Schwelle ${de(0)(srfAlert)} Mrd $`, values: flat(srf, srfAlert) },
    ],
    annotations: [{ at: srfMaxIdx, label: `Ultimo ${de(1)(srfMax.value)} Mrd $` }],
  },
  sofr: {
    points: pts(sofr), floor: 3.8, ceiling: 4.15, format: fmt.pct2,
    labels: ["SOFR", "Obergrenze Fed-Spanne"],
    lines: [
      { label: "99. Perzentil", values: sofr.map((p) => p.p99 ?? p.value) },
      { label: `IORB ${de(2)(iorb)} %`, values: flat(sofr, iorb) },
    ],
    secondary: { label: "Obergrenze Fed-Spanne", values: flat(sofr, rangeTop) },
  },
  vol: {
    points: (() => { const l = axisLabels(sofr.map((q) => q.date)); return sofr.map((p, i) => ({ label: l[i], value: p.volume_bn ?? 0 })); })(),
    floor: 3000, ceiling: 3500, format: fmt.mrd0, labels: ["SOFR-Umsatzvolumen"],
  },
  rrp: { points: pts(rrp), floor: 0, ceiling: niceCeil(maxPt(rrp).value * 1.1, 1), format: fmt.mrd2, labels: ["ON RRP"] },
  res: {
    points: pts(res, 1 / 1e6), floor: 2.8, ceiling: 3.05, format: fmt.bio2, labels: ["Bankreserven (wöchentlich)"],
    lines: [{ label: `Untergrenze ${de(2)(GT.reserves_floor_bn / 1000)} Bio $`, values: flat(res, GT.reserves_floor_bn / 1000) }],
  },
};

const ZINS_CHARTS: Record<ZinsView, ChartProps> = {
  kurve: {
    points: pts(y10), floor: 4.4, ceiling: 5.2, format: fmt.pct2, labels: ["US 10J"],
    lines: [
      { label: "US 2J", values: alignTo(y10, y2) },
      { label: `Schwelle 10J ${de(2)(ZT.dgs10_alert_pct)} %`, values: flat(y10, ZT.dgs10_alert_pct) },
    ],
    annotations: [{ at: y10.indexOf(y10Max), label: `${de(2)(y10Max.value)} % berührt Schwelle` }],
  },
  spread: { points: pts(spr), floor: 0, ceiling: 0.4, format: fmt.pct2, labels: ["10J minus 2J (0 = Inversion)"] },
  hy: {
    points: pts(hy), floor: 3, ceiling: 4.1, format: fmt.pct2, labels: ["US High-Yield-Spread (OAS)"],
    lines: [{ label: `Schwelle ${de(2)(ZT.hy_oas_alert_pct)} %`, values: flat(hy, ZT.hy_oas_alert_pct) }],
  },
  brent: {
    points: pts(brent), floor: 80, ceiling: niceCeil(maxPt(brent).value, 10), format: fmt.usd2,
    labels: [`Brent je Barrel (FRED-Stand ${ddmm(last(brent).date)})`],
  },
};

const GELD_OPTIONS: { value: GeldView; label: string }[] = [
  { value: "srf", label: "SRF" }, { value: "sofr", label: "SOFR" }, { value: "vol", label: "Volumen" },
  { value: "rrp", label: "RRP" }, { value: "res", label: "Reserven" },
];
const ZINS_OPTIONS: { value: ZinsView; label: string }[] = [
  { value: "kurve", label: "10J/2J" }, { value: "spread", label: "Spread" }, { value: "hy", label: "HY" }, { value: "brent", label: "Brent" },
];
const MAKRO_OPTIONS: { value: MakroFilter; label: string }[] = [
  { value: "alle", label: "Alle" }, { value: "nb", label: "Leitzins" }, { value: "infl", label: "Inflation" }, { value: "stab", label: "Stabilität" },
];
const WERT_OPTIONS: { value: WertFilter; label: string }[] = [
  { value: "alle", label: "Alle" }, { value: "kern", label: "Kern" }, { value: "klein", label: "Weitere" },
];

const MAKRO_ROWS: Record<MakroFilter, Cell[][]> = {
  alle: makro.map((r) => r.row),
  nb: makro.filter((r) => r.g === "nb").map((r) => r.row),
  infl: makro.filter((r) => r.g === "infl").map((r) => r.row),
  stab: makro.filter((r) => r.g === "stab").map((r) => r.row),
};
const WERTE_ROWS: Record<WertFilter, (string | JSX.Element)[][]> = {
  alle: werte.map((r) => r.row),
  kern: werte.filter((r) => r.g === "kern").map((r) => r.row),
  klein: werte.filter((r) => r.g === "klein").map((r) => r.row),
};

const COLS_AMPEL = ["Säule", "Status", "Kernsignal", "Nächster Auslöser"];
const COLS_CHECK = ["Kennzahl", "Aktuell", "Veränderung 1 Woche", "Schwelle", "Status"];
const COLS_MAKRO = ["Indikator", "Stand", "Detail", "Nächster Termin"];
const COLS_WERTE = ["Wert", "Status", "Letzte Meldung", "Accession / ISIN", "Kernpunkt"];

const srfRecentTxt = recentSrf.map((p) => de(1)(p.value)).join(" / ");
const tsyRecentTxt = recentSrf.map((p) => de(1)(tsyByDate.get(p.date) ?? 0)).join(" / ");
const srfOutsideNext = srfHitsOutside.length ? "bereits ausgelöst" : `SRF über ${de(0)(srfAlert)} Mrd $ außerhalb des Ultimo-Fensters`;

const AMPEL_ROWS = [
  ["Geldmarkt & Liquidität", <Status key="geld" tone={geldTone}>{toneLabel(geldTone, "Angespannt")}</Status>, `SRF ${srfRecentTxt} Mrd $ (${ddmm(recentSrf[0].date)}–${ddmm(last(recentSrf).date)}), davon Treasury ${tsyRecentTxt}; alle im Ultimo-Fenster. ON RRP fast leer`, srfOutsideNext],
  ["Makro & Zinsen", <Status key="zins" tone={zinsTone}>{toneLabel(zinsTone, "Erhöht")}</Status>, `HVPI ${de(1)(ia.hvpi_ez_nov_flash)} %, Kern ${de(1)(ia.hvpi_core_nov)} %; Brent ${signed(0)(brentChg)} % seit ${ddmm(brent[0].date)}. US 10J berührte am ${ddmm(y10Max.date)} die ${de(2)(ZT.dgs10_alert_pct)}-%-Schwelle, jetzt ${de(2)(last(y10).value)} %`, "NFP 04.12., FOMC 08./09.12."],
  ["Finanzstabilität", <Status key="stab" tone={statusTone(SNAP.status.finanzstabilitaet)}>Beobachten</Status>, `Fed sieht über 3 Bio $ außerbilanzielle KI-Verpflichtungen; Bankschließung ${ddmm(fdic.date)}`, "Neue FDIC-Schließung"],
  ["Kernwerte & SEC", <Status key="kern" tone={statusTone(SNAP.status.kernwerte_sec)}>Gemischt</Status>, `NVDA: CEO-Wechsel hin und zurück, Garantien ${de(0)(nvda.q3.guarantees_max_bn)} Mrd $; OXY und ASML solide`, `NVDA Q3-10-Q (fällig ${ddmm(nvda.q3_10q_due)}), Huang-Anhörung 03.12.`],
];
const CHECK_ROWS = checks.map((c) => [c.name, c.value, c.delta, c.threshold, <Status key={c.name} tone={c.tone}>{c.status}</Status>]);

const TXT_KETTE = `Am Monatsultimo zogen Banken bis zu ${de(1)(srfMax.value)} Mrd $ aus der Standing Repo Facility, nur ${de(1)(tsyByDate.get(srfMax.date) ?? 0)} Mrd $ davon gegen Treasuries, der Rest gegen Agency- und MBS-Papiere. SOFR lag mit ${de(2)(last(sofr).value)} % über der Fed-Zielspanne und über IORB. Gegenläufig: Brent fiel seit ${ddmm(brent[0].date)} um ${de(0)(Math.abs(brentChg))} %.`;
const TXT_ULTIMO = `Ultimo-Fenster: ${GT.ultimo_window.business_days_before_month_end} letzte Geschäftstage eines Monats und ${GT.ultimo_window.business_days_after_month_start} erster Geschäftstag des Folgemonats. Schwellen aus history.json (triggers_baseline).`;
const TXT_GELD = `Quellen: NY Fed API (SRF, SOFR, Volumen), FRED \`RRPONTSYD\`, \`RPONTSYD\` und \`WRESBAL\`. SRF gesamt inklusive Agency und MBS; \`RPONTSYD\` ist nur der Treasury-Anteil (${ddmm(last(srfTsy).date)}: ${de(1)(last(srfTsy).value)} Mrd $).`;
const TXT_ZINS = `FRED-Tagesdaten; Renditen bis ${ddmm(last(y10).date)}, 10J–2J bis ${ddmm(last(spr).date)}, HY bis ${ddmm(last(hy).date)}, Brent bis ${ddmm(last(brent).date)} (FRED-Verzug).`;
const SUMMARY = `Stand ${stand}. Primärdaten von NY Fed, FRED, Notenbanken, Statistikämtern, FDIC und SEC EDGAR. Geldmarkt- und Zinsampel werden aus festen Schwellen berechnet. Keine Anlageberatung.`;

const LINKS_1 = [
      { title: "NY Fed: Repo-Operationen (SRF)", site: "newyorkfed.org", href: "https://markets.newyorkfed.org/api/rp/all/all/results/last/20.json" },
      { title: "NY Fed: SOFR mit Perzentilen", site: "newyorkfed.org", href: "https://markets.newyorkfed.org/api/rates/secured/sofr/last/10.json" },
      { title: "FRED: ON RRP (RRPONTSYD)", site: "fred.stlouisfed.org", href: "https://fred.stlouisfed.org/series/RRPONTSYD" },
      { title: "FRED: Repo Treasury (RPONTSYD)", site: "fred.stlouisfed.org", href: "https://fred.stlouisfed.org/series/RPONTSYD" },
      { title: "FRED: Bankreserven (WRESBAL)", site: "fred.stlouisfed.org", href: "https://fred.stlouisfed.org/series/WRESBAL" },
      { title: "FRED: US 10J / 2J / Spread", site: "fred.stlouisfed.org", href: "https://fred.stlouisfed.org/series/T10Y2Y" },
      { title: "FRED: High-Yield-Spread", site: "fred.stlouisfed.org", href: "https://fred.stlouisfed.org/series/BAMLH0A0HYM2" },
      { title: "FRED: Brent", site: "fred.stlouisfed.org", href: "https://fred.stlouisfed.org/series/DCOILBRENTEU" },
      { title: "FOMC-Statement 28.10.2026", site: "federalreserve.gov", href: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm" },
      { title: "Fed Financial Stability Report Nov. 2026", site: "federalreserve.gov", href: "https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf" },
      { title: "EZB-Zinsbeschluss 29.10.2026", site: "ecb.europa.eu", href: "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261029~9a493adf17.en.html" },
      { title: "Bank of England: Bank Rate", site: "bankofengland.co.uk", href: "https://www.bankofengland.co.uk/monetary-policy/the-interest-rate-bank-rate" },
];
const LINKS_2 = [
      { title: "Bank of Japan: Sitzungstermine", site: "boj.or.jp", href: "https://www.boj.or.jp/en/mopo/mpmsche_minu" },
      { title: "Eurostat: HVPI-Schnellschätzung Nov. 2026", site: "ec.europa.eu", href: "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-01122026-ap" },
      { title: "Destatis: Verbraucherpreise Nov. 2026", site: "destatis.de", href: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_417_611.html" },
      { title: "BLS: Employment Situation", site: "bls.gov", href: "https://www.bls.gov/news.release/empsit.htm" },
      { title: "BLS: CPI-U Zeitreihe", site: "bls.gov", href: "https://data.bls.gov/timeseries/CUUR0000SA0" },
      { title: "FDIC: Liste geschlossener Banken", site: "fdic.gov", href: "https://www.fdic.gov/bank-failures/failed-bank-list" },
      { title: "SEC EDGAR: Nvidia", site: "sec.gov", href: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001045810" },
      { title: "SEC EDGAR: Tesla", site: "sec.gov", href: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001318605" },
      { title: "SEC EDGAR: ASML", site: "sec.gov", href: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000937966" },
      { title: "SEC EDGAR: Occidental", site: "sec.gov", href: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000797468" },
      { title: "GPO-Factsheet (LLB)", site: "llb.at", href: "https://doc.llb.at/fund-docs/factsheets/GlobalPortfolioOne-R.pdf" },
      { title: "Dataroma: 13F-Aktivität NVDA", site: "dataroma.com", href: "https://www.dataroma.com/m/activity.php?sym=NVDA&typ=a" },
];
const TXT_NVDA = `Huang trat am ${ddmm(nvda.ceo_events[0].event_date)} zurück (8-K ${ddmm(nvda.ceo_events[0].filing_date)}) und ist seit ${ddmm(nvda.ceo_events[1].event_date)} wieder CEO (8-K ${ddmm(nvda.ceo_events[1].filing_date)}). Das Q3-10-Q mit den Anhängen zu Garantien ist bis ${ddmm(nvda.q3_10q_due)} fällig; es ist der nächste Auslöser für eine Zwischenmeldung.`;

// ---------------------------------------------------------------------------
// Breitenbegrenzung für schmale Bildschirme. Ohne sie kann ein Element über den
// rechten Rand ragen; die Breite springt dann hin und her und Charts messen sich
// in einer Schleife neu (Flimmern am rechten Rand auf dem Handy).
// ---------------------------------------------------------------------------
const FIT_STYLE = { width: "100%", minWidth: 0, maxWidth: "100%", overflow: "hidden", contain: "inline-size" } as const;
const ROOT_STYLE = { width: "100%", maxWidth: "100%", overflowX: "clip", overscrollBehaviorX: "none" } as const;
const LINKS_STYLE = { display: "flex", flexWrap: "wrap", gap: 16, width: "100%", minWidth: 0 } as const;
const LINKS_COL_STYLE = { flex: "1 1 280px", minWidth: 0, maxWidth: "100%" } as const;
const SCROLL_STYLE = { width: "100%", minWidth: 0, maxWidth: "100%", overflowX: "auto", overscrollBehaviorX: "contain", WebkitOverflowScrolling: "touch" } as const;
function Fit({ children }: { children?: JSX.Element }) { return <div style={FIT_STYLE}>{children}</div>; }
function Scroll({ children }: { children?: JSX.Element }) { return <div style={SCROLL_STYLE}>{children}</div>; }

// ---------------------------------------------------------------------------
// Seite
// ---------------------------------------------------------------------------
export default function App() {
  const [geld, setGeld] = useState<GeldView>("srf");
  const [zins, setZins] = useState<ZinsView>("kurve");
  const [mf, setMf] = useState<MakroFilter>("alle");
  const [wf, setWf] = useState<WertFilter>("alle");

  return (
    <div style={ROOT_STYLE}>
    <Page title="Originalquellen-Dashboard – Makro, Liquidität & Kernwerte" summary={SUMMARY} width="wide">
      <Section heading="Wirkungskette">
        <Chain />
        <Text>{TXT_KETTE}</Text>
      </Section>

      <Section heading="Ampel je Säule">
        <Scroll><Table columns={COLS_AMPEL} rows={AMPEL_ROWS} /></Scroll>
      </Section>

      <Section heading="Schwellen-Check">
        <Scroll><Table columns={COLS_CHECK} rows={CHECK_ROWS} /></Scroll>
        <Text>{TXT_ULTIMO}</Text>
      </Section>

      <Section heading="Geldmarkt & Liquidität">
        <Scroll><Segmented<GeldView> options={GELD_OPTIONS} value={geld} onChange={setGeld} /></Scroll>
        <Fit><LineChart key={geld} {...GELD_CHARTS[geld]} /></Fit>
        <Text>{TXT_GELD}</Text>
      </Section>

      <Section heading="Zinsen, Spreads & Öl">
        <Scroll><Segmented<ZinsView> options={ZINS_OPTIONS} value={zins} onChange={setZins} /></Scroll>
        <Fit><LineChart key={zins} {...ZINS_CHARTS[zins]} /></Fit>
        <Text>{TXT_ZINS}</Text>
      </Section>

      <Section heading="Notenbanken, Makro & Finanzstabilität">
        <Scroll><Segmented<MakroFilter> options={MAKRO_OPTIONS} value={mf} onChange={setMf} /></Scroll>
        <Scroll><Table columns={COLS_MAKRO} rows={MAKRO_ROWS[mf]} /></Scroll>
      </Section>

      <Section heading="Kernwerte & SEC EDGAR">
        <Scroll><Segmented<WertFilter> options={WERT_OPTIONS} value={wf} onChange={setWf} /></Scroll>
        <Scroll><Table columns={COLS_WERTE} rows={WERTE_ROWS[wf]} /></Scroll>
        <Callout tone="warning" lead="Nvidia">{TXT_NVDA}</Callout>
      </Section>

      <Section heading="Termine bis Mitte Dezember">
        <Rows rows={termine} />
      </Section>

      <Section heading="Originalquellen">
        <div style={LINKS_STYLE}>
          <div style={LINKS_COL_STYLE}><LinkCards links={LINKS_1} /></div>
          <div style={LINKS_COL_STYLE}><LinkCards links={LINKS_2} /></div>
        </div>
      </Section>
    </Page>
    </div>
  );
}
