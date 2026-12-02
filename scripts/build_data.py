import json
from pathlib import Path
import pandas as pd

CSV_PATH = "data/raw/ibtracs.NI.list.v04r01.csv"
OUTPUT_DIR = Path("public/data")

COLUMNS = [
    "SID", "SEASON", "NAME", "ISO_TIME", "LAT", "LON",
    "WMO_WIND", "WMO_PRES", "TRACK_TYPE", "IFLAG",
]

STORM_IDS = [
    "2019116N02090",  # Fani 2019
    "2020136N10088",  # Amphan 2020
    "2013281N12098",  # Phailin 2013
    "2018281N14088",  # Titli 2018
    "2016341N08092",  # Vardah 2016
    "2024295N15092",  # Dana 2024
    "2026299N16089",  # Arnab 2026 
    "2026321N11087",  # Akvan 2026 
]


def to_number(text):
    """Text from the CSV -> a number, or None if it is blank."""
    text = text.strip()
    if text == "":
        return None
    return float(text)


def is_recorded(iflag):
    """True if at least one agency reported this row as an original ('O')."""
    return "O" in iflag


def has_valid_position(row):
    """True only if LAT and LON are present and possible on Earth."""
    lat = to_number(row["LAT"])
    lon = to_number(row["LON"])
    if lat is None or lon is None:
        return False
    return -90 <= lat <= 90 and -180 <= lon <= 180


def make_point(row):
    """One CSV row -> one track point."""
    return {
        "time": row["ISO_TIME"],
        "lat": to_number(row["LAT"]),
        "lon": to_number(row["LON"]),
        "windKt": to_number(row["WMO_WIND"]),
        "pressureMb": to_number(row["WMO_PRES"]),
        "recorded": is_recorded(row["IFLAG"]),
    }

def build_storm(rows):
    """All rows of ONE storm -> (index entry, list of track points)."""
    rows = rows.sort_values("ISO_TIME")
    points = [make_point(row) for _, row in rows.iterrows()]

    winds = [p["windKt"] for p in points if p["windKt"] is not None]
    pressures = [p["pressureMb"] for p in points if p["pressureMb"] is not None]
    first = rows.iloc[0]

    entry = {
        "id": first["SID"],
        "name": first["NAME"],
        "season": int(first["SEASON"]),
        "startTime": points[0]["time"],
        "endTime": points[-1]["time"],
        "startLat": points[0]["lat"],
        "startLon": points[0]["lon"],
        "maxWindKt": max(winds) if winds else None,
        "minPressureMb": min(pressures) if pressures else None,
        "trackType": first["TRACK_TYPE"],
    }
    return entry, points


def write_json(path, data):
    """Save data as a JSON file, creating folders if needed."""
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


def load_rows():
    """Read the raw CSV. Everything stays as text for now."""
    return pd.read_csv(
        CSV_PATH,
        usecols=COLUMNS,
        skiprows=[1],
        dtype=str,
        keep_default_na=False,
    )


# ---------
if __name__ == "__main__":
    df = load_rows()
    index = []

    for sid in STORM_IDS:
        rows = df[df["SID"] == sid]
        total = len(rows)

    
        valid = [has_valid_position(row) for _, row in rows.iterrows()]
        rows = rows[valid]

        if rows.empty:
            print("SKIPPED", sid, "- no rows with a valid position")
            continue

        entry, points = build_storm(rows)
        write_json(OUTPUT_DIR / "tracks" / (entry["id"] + ".json"), points)
        index.append(entry)

        print(
            entry["name"], entry["season"], entry["trackType"], "-",
            len(points), "points,", total - len(points), "rows skipped",
        )

    write_json(OUTPUT_DIR / "cyclones.json", index)
    print("Index written with", len(index), "storms")