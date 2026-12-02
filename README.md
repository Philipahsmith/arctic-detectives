Satellite-Derived Daily 3D Reconstructions of Subsurface Temperature and Salinity in the Greenland Sea (2023–2025)
Version: 1.0 — Initial public release of the 2023–2025 daily temperature and salinity reconstruction dataset and associated diagnostic fields.
Depositor and corresponding contact: Philip Alexander Hedlund Smith pahsm@aqua.dtu.dk
ORCID: https://orcid.org/0000-0001-8344-8326
Authors: Philip Alexander Hedlund Smith, Patrizio Mariani, Rafael Gonçalves-Araujo
Institution: National Institute for Aquatic Resources, Technical University of Denmark (DTU Aqua), Lyngby, Denmark
Dataset DOI: https://doi.org/10.11583/DTU.32744454
Overview
This dataset contains daily machine-learning reconstructions of upper-ocean temperature and practical salinity over the East Greenland shelf and adjacent Greenland Sea for 2023–2025.
The release contains one NetCDF file for each year. All three files use the same regular 0.05-degree horizontal grid with 440 latitude × 900 longitude points and 16 depth levels from 0 to 150 m at 10 m intervals.
In addition to reconstructed temperature and salinity, the release contains masks and diagnostic variables intended to support interpretation of reconstruction quality. These include depth-dependent empirical RMSE and bias from an independent held-out test dataset, Monte Carlo input-sensitivity spread, input-support diagnostics, and temperature- and salinity-specific reliability classes.
Spatial and temporal coverage
Spatial coverage: Greenland Sea, East Greenland shelf, and adjacent ocean.
Latitude: 60.025–81.975°N
Longitude: 44.975°W–0.025°W
Horizontal resolution: 0.05°
Temporal coverage: 1 January 2023 to 31 December 2025.
Temporal resolution: daily
Total number of daily time steps: 1,096
Vertical coverage:
0–150 m
16 depth levels
10 m vertical spacing
Keywords
Greenland Sea; East Greenland; ocean temperature; salinity; upper ocean; Earth observation; remote sensing; convolutional neural networks; machine learning; ocean reconstruction; physical oceanography
Files in this release
The release contains the following 13 files:
`GreenlandSea\\\_UpperOcean\\\_Temperature\\\_Salinity\\\_2023\\\_v1.0.nc`  
Daily reconstruction and diagnostic fields for 2023.
`GreenlandSea\\\_UpperOcean\\\_Temperature\\\_Salinity\\\_2024\\\_v1.0.nc`  
Daily reconstruction and diagnostic fields for 2024.
`GreenlandSea\\\_UpperOcean\\\_Temperature\\\_Salinity\\\_2025\\\_v1.0.nc`  
Daily reconstruction and diagnostic fields for 2025.
`README.md`  
Dataset overview, interpretation guidance, file documentation, and usage notes.
`data\\\_dictionary.csv`  
Variable names, dimensions, units, and descriptions.
`release\\\_manifest.csv`  
Release filenames, dimensions, temporal coverage, file sizes, and checksums.
`SHA256SUMS.txt`  
SHA-256 checksums for verification of the three released NetCDF files.
`CITATION.cff`  
Machine-readable citation metadata.
`LICENSE.txt`  
Dataset licence information.
`RELEASE\\\_NOTES.md`  
Release notes for version 1.0.
`global\\\_metadata.json`  
Copy of the principal global metadata associated with the release.
`example\\\_open\\\_and\\\_use.py`  
Lightweight Python example showing how to open and use the dataset.
`example\\\_explore\\\_dataset.ipynb`  
Extended worked examples showing how to inspect, visualize, subset, and interpret the reconstruction and diagnostic fields.
Main reconstructed fields
`temperature`: daily reconstructed ocean temperature in degrees Celsius.
`salinity`: daily reconstructed PSS-78 practical salinity.
`valid\\\_prediction\\\_mask`: authoritative indication of where a prediction exists.
`ice\\\_mask`: contextual sea-ice mask propagated from the production input bundle.
Practical salinity is dimensionless under PSS-78 (`units = "1"` in the NetCDF files) and is conventionally reported as psu in the associated manuscript.
Empirical held-out test error
Four variables are stored as depth-only profiles:
`temperature\\\_uncertainty\\\_empirical\\\_rmse`
`temperature\\\_bias\\\_empirical`
`salinity\\\_uncertainty\\\_empirical\\\_rmse`
`salinity\\\_bias\\\_empirical`
They were calculated from 6,618 independent held-out test profiles. They summarize reconstruction error by depth across the test population and are not local uncertainty fields.
Bias is defined as prediction minus observation.
Monte Carlo input-sensitivity spread
`temperature\\\_uncertainty\\\_input\\\_mc\\\_std`
`salinity\\\_uncertainty\\\_input\\\_mc\\\_std`
These contain the standard deviation across eight perturbed-input model realizations at each valid grid cell and depth. They quantify how strongly the trained model output responds to the imposed input perturbations.
They are not calibrated prediction intervals.
Input-support diagnostics
`input\\\_novelty\\\_score`
`input\\\_max\\\_abs\\\_z`
`input\\\_out\\\_of\\\_training\\\_range\\\_fraction`
`input\\\_out\\\_of\\\_training\\\_q01q99\\\_fraction`
For each predictor channel, the standardized distance `z` is calculated relative to the observation-based training mean and standard deviation.
`input\\\_novelty\\\_score` is defined as:
```text
mean(min(abs(z), 10))
```
across the 17 model-input channels.
`input\\\_max\\\_abs\\\_z` is the maximum absolute standardized distance without the novelty-score clipping.
The two fraction variables give the fraction of the 17 input channels outside the full training min–max range or outside the training 1st–99th percentile interval.
These variables describe extrapolation in predictor space; they do not directly estimate reconstruction error.
Reliability classes
`temperature\\\_reliability\\\_class`
`salinity\\\_reliability\\\_class`
Coding:
`0`: high reliability
`1`: moderate reliability
`2`: caution
`3`: no prediction
The classes combine input support with the approximate combined-error indicator using variable-specific thresholds documented in the associated manuscript and Supplementary Material.
They are heuristic product diagnostics, not calibrated confidence levels.
Approximate combined-error indicator
The large 4-D combined indicator is not duplicated in this release because it is exactly reproducible from retained variables:
```python
temperature\\\_combined = np.sqrt(
    ds.temperature\\\_uncertainty\\\_empirical\\\_rmse\\\*\\\*2
    + ds.temperature\\\_uncertainty\\\_input\\\_mc\\\_std\\\*\\\*2
)

salinity\\\_combined = np.sqrt(
    ds.salinity\\\_uncertainty\\\_empirical\\\_rmse\\\*\\\*2
    + ds.salinity\\\_uncertainty\\\_input\\\_mc\\\_std\\\*\\\*2
)
```
The source model-ensemble spread was audited as identically zero because one selected final model was retained for each reconstructed variable.
The combined indicator is a practical diagnostic and should not be interpreted as a calibrated probabilistic uncertainty or prediction interval.
Opening all three years
The three yearly products share the same grid and can be opened together with xarray:
```python
from pathlib import Path
import xarray as xr

folder = Path(".")

files = sorted(
    folder.glob(
        "GreenlandSea\\\_UpperOcean\\\_Temperature\\\_Salinity\\\_\\\*\\\_v1.0.nc"
    )
)

ds = xr.open\\\_mfdataset(
    files,
    combine="nested",
    concat\\\_dim="time",
    data\\\_vars="minimal",
    coords="minimal",
    compat="override",
    join="exact",
)
```
The combined time axis contains 1,096 unique daily time steps from 1 January 2023 through 31 December 2025.
For a guided introduction with plots and worked examples, see `example\\\_explore\\\_dataset.ipynb`.
For a lightweight script, see `example\\\_open\\\_and\\\_use.py`.
Example reliability filtering
For example, temperature can be restricted to high- or moderate-reliability locations using:
```python
temperature\\\_high\\\_or\\\_moderate = ds.temperature.where(
    ds.temperature\\\_reliability\\\_class <= 1
)
```
The 3-D reliability class broadcasts over the depth dimension.
Source data and model development
Model development used quality-controlled CMEMS CORA temperature and salinity profiles from 2005–2022.
Surface predictors were derived from C3S/DMI and OSTIA Level-4 sea-surface temperature products, CNR/CMEMS sea-surface salinity and surface-density products, DUACS/CMEMS absolute dynamic topography and sea-level anomaly, and the KNMI/CMEMS Level-4 wind product. World Ocean Atlas 2018 provided climatological temperature and salinity backgrounds. Regional GLORYS12V1 profiles were used for neural-network pretraining.
The final observation-based dataset contained 33,090 quality-controlled co-located profiles from 2005–2022:
21,177 training profiles
5,295 validation profiles
6,618 independent held-out test profiles
This corresponds to a 64/16/20 training/validation/test split.
The reconstruction uses one-dimensional convolutional neural networks mapping surface predictors to vertical temperature and salinity profiles. Separate final configurations were selected for temperature and practical salinity after regional GLORYS12V1 pretraining and observation-based fine tuning.
The co-located observation-based training/validation/test profile dataset is not stored inside these core reconstruction NetCDF files. If that dataset is released separately, it should be deposited and cited as a companion resource with its own provenance and source-data terms.
Interpretation and recommended use
The reconstruction is intended to provide spatial and temporal context between sparse hydrographic observations and is not a replacement for direct in-situ measurements.
Empirical held-out test error, Monte Carlo input-sensitivity spread, input-support diagnostics, and reliability classes describe different properties and should not be treated as interchangeable uncertainty estimates.
Users are encouraged to:
preserve the provided valid-prediction mask and missing-value structure;
use reliability and input-support diagnostics when interpreting reconstructed fields;
select only the variables, dates, depths, or spatial subsets needed for analysis before loading data into memory;
consult the NetCDF variable attributes and `data\\\_dictionary.csv` for the authoritative variable metadata.
Related publication
Smith, P. A. H., Mariani, P., and Gonçalves-Araujo, R.  
Satellite-Derived Daily 3D Reconstructions of Subsurface Temperature and Salinity in the Greenland Sea (2023–2025).  
Manuscript in preparation.
The repository record can be updated with the final publication citation once the associated article is published.
Funding
This work was supported by the European Space Agency (ESA) through the Fresh4Bio project (ESA Contract No. 4000145947/24/I-KE).
How to cite this dataset
Smith, P. A. H., Mariani, P., and Gonçalves-Araujo, R. (2026).  
Satellite-Derived Daily 3D Reconstructions of Subsurface Temperature and Salinity in the Greenland Sea (2023–2025).  
DTU Data.  
https://doi.org/10.11583/DTU.32744454
Machine-readable citation metadata are also provided in `CITATION.cff`.
Code
A permanent code repository will be linked to the dataset record when available.
Licence
This dataset is published under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence.
https://creativecommons.org/licenses/by/4.0/
This licence permits redistribution, adaptation, and reuse in any medium or format, provided appropriate attribution is given.
