# Savannah River Conditions dashboard (published copy)

This repository holds the published copy of the Savannah River Conditions dashboard, a draft page for the
Savannah Pilots showing water level, current, wind and waves along the ship channel. It is not for navigation.

**The page:** https://greg-dusek.github.io/savannah-river-dashboard-public/

## How this repository is used

- Nothing is edited here. An automated job replaces the whole `gh-pages` branch about once an hour with the
  current page and three fresh data files (`data/forecast.json`, `data/waves.json` and `data/live.json`).
- The branch always holds a single commit, so there is no history to read, and any change made here is
  overwritten at the next update.
- GitHub Pages serves the branch as the page above.

## Where the source is

The code that builds the page and its forecast lives in a separate private repository,
`savannah-river-dashboard`. Its README describes how the job runs and what a server needs to host the site.
Changes to the page are made there and appear here at the next hourly update.

## Data

All inputs are public and provisional. The channel forecast on the page is experimental and is not an
official NOAA or USGS product. The page's "Data sources" link describes every sensor, prediction and method.
