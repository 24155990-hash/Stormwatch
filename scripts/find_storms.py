import pandas as pd

df = pd.read_csv(
    "data/raw/ibtracs.NI.list.v04r01.csv",
    usecols=["SID", "SEASON", "NAME", "TRACK_TYPE"],
    skiprows=[1],
    dtype=str,
    keep_default_na=False,
)

wanted = [
    ("AMPHAN", "2020"),
    ("PHAILIN", "2013"),
    ("TITLI", "2018"),
    ("VARDAH", "2016"),
    ("DANA", "2024"),
    ("ARNAB", "2026"),
    ("AKVAN", "2026"),
]

for name, season in wanted:
    match = df[(df["NAME"] == name) & (df["SEASON"] == season)]
    print(name, season, "->", list(match["SID"].unique()), list(match["TRACK_TYPE"].unique()))