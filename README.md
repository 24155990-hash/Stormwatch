# StormWatch India

An interactive map of historical tropical cyclones in the North Indian Ocean (Bay of Bengal and Arabian Sea), built with React, TypeScript and the Google Maps JavaScript API.

This is a student portfolio prototype. It runs locally and is not deployed.

## What it does

- Shows 8 historical cyclones as origin markers on a Google Map: Fani (2019), Amphan (2020), Phailin (2013), Titli (2018), Vardah (2016), Dana (2024), Arnab (2026) and Akvan (2026)
- Hover over an origin marker to see the name, year, first recorded date, maximum wind and minimum pressure
- Click a marker to draw the storm's full track and zoom to it
- Hover over any point on the track to see its time, position, wind and pressure
- Filled dots are recorded observations. Hollow dots are estimated (interpolated) positions
- A details panel summarises the selected storm
- Missing values are shown as "Not available", never as 0
- Provisional records (Arnab and Akvan) are labelled as still under quality check

## Data

- Source: NOAA NCEI, International Best Track Archive for Climate Stewardship (IBTrACS), North Indian Ocean file, version v04r01: https://www.ncei.noaa.gov/products/international-best-track-archive
- Wind speed and pressure are the values reported by the official agency for the basin (IMD, India Meteorological Department), as given in IBTrACS. Wind is in knots, shown in km/h as well. Values from different agencies are not mixed
- `scripts/build_data.py` turns the raw CSV into small JSON files in `public/data/`: an index (`cyclones.json`) and one track file per storm
- A track point is marked "recorded" if at least one agency's flag in IBTrACS says the position is an original report
- Rows without a valid position are skipped, and the script prints how many
- I checked one storm (Fani 2019) against IMD's official report: peak wind, minimum pressure and the landfall time and position near Puri, Odisha matched

## Limitations

- Only 8 storms are included so far
- Wind and pressure are missing for most records before about 1980
- Positions early in a track can come from a different agency than later positions
- Provisional records can change after reanalysis
- This is a visualisation of historical data, not a forecasting tool

## Run it yourself

You need Node.js (LTS), and Python 3 only if you want to rebuild the data.

1. Clone the repo and install packages:

```
git clone https://github.com/24155990-hash/Stormwatch.git
cd Stormwatch
npm install
```

2. Get a free Google Maps Demo Key (no billing account needed): https://developers.google.com/maps/demo-key
3. Copy `.env.example` to `.env.local` and paste your key:

```
VITE_GOOGLE_MAPS_API_KEY=your_key_here
```

4. Start the app:

```
npm run dev
```

The processed data is already in `public/data/`, so no Python is needed to run the app.

### Rebuild the data (optional)

1. Download `ibtracs.NI.list.v04r01.csv` from NOAA and put it in `data/raw/`
2. Create a virtual environment and install packages:

```
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python scripts/build_data.py
```

## Project structure

```
public/data/        processed cyclone data (index + one file per storm)
scripts/            Python scripts that process the raw IBTrACS data
src/components/     map, markers, track line and details panel
src/services/       loads the JSON files
src/types/          TypeScript types for the data
src/utils/          formatting helpers
```

## Roadmap

- Timeline slider with play and pause
- Search and filters
- Dashboard with charts
- NASA satellite imagery layer
- Rainfall analysis (NASA GPM IMERG)
- Experimental path prediction

## Acknowledgements

Inspired by Traversy Media's tutorial "Build a Wildfire Tracker With React & NASA API". Cyclone data from NOAA NCEI (IBTrACS).

## Screenshots

![All 8 cyclones on the map](docs/screenshots/Overview.png)

![Fani's track, with the details panel](docs/screenshots/fani-track.png)

![Hover card on a track point](docs/screenshots/point-hover.png)