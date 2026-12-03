# Lower control arm: engineering approach and result ledger
Sonu K Yadav | Machine Design | Fall 2026

## Objective and load case
BMW E30-inspired academic concept, not a verified OEM replacement. I used a representative ride–bump–ride screening cycle: assumed mass 1,150 kg, front axle fraction 0.53 and g = 9.81 m/s². Fr = mgβ/2 = 2,989.6 N, Fb = 2Fr = 5,979.2 N. These are tire-equivalent forces, not verified suspension joint reactions. Isolated web fixtures constrain the inner bore and rear shank; the load acts on the outer bore normal to the broad web.

## Geometry iterations and structural decisions
A: 16 mm solid, 666 MPa, 4.326 mm at ride. B: eight holes, 1,357 MPa, 6.879 mm, about 10.5% estimated mass saving (1.359 to 1.216 kg, rounded). C: 18 mm solid, 540.3 MPa. D: reinforced, 326.8 MPa (mesh and thickness not recorded). E: widened 20 mm, 365.6 MPa. F: revised outline before fillets, 276.1 MPa at 3 mm. G: filleted 20 mm, 319.2 MPa at 2 mm. H: solid filleted 24 mm, 230.8 MPa and 1.035 mm. A to H: 65.3% lower peak stress and 76.1% lower displacement at matched reported 2 mm mesh. H mass is unverified. I: 24 mm with selective relief, tested under bump loading for AISI 1045 and 4340. See the CSV for all recorded runs, mesh levels and projections. Above-yield linear-elastic results are screening indicators, not post-yield predictions.

Bending screening: I = bt³/12, σb = Mc/I = 6M/(bt²); δ scales as 1/(EI) for unchanged span and load. G to H thickness scaling predicts 221.7 MPa and 1.013 mm; FEA gave 230.8 MPa and 1.035 mm. G 5→2 mm mesh changed peak stress by 26.0% and displacement by 0.23% (fine-value denominator). Local stress convergence remains unverified.

## Material and yield checks
ny = Sy/σvM. Design H ride: 530/230.8 = 2.30, predicted bump 461.6 MPa, ny = 1.15. Design I measured in FEA at 5,979.2 N: 1045, 612.6 MPa and 2.361 mm, ny = 0.865; 4340, 609.0 MPa and 2.358 mm, ny = 1.166. Both fail the bump FoS target of 2. Stronger steel improved yield margin but not stiffness appreciably. Mesh size for I not independently verified. The extra normal-ride force was removed before these bump runs.

## Fatigue and remaining validation
Primary target: N ≥ 10⁶ cycles, Goodman n ≥ 1.5. Mean σm = (σmax+σmin)/2, amplitude σa = (σmax−σmin)/2, nf = 1/(σa/Se+σm/Sut). H screening using tensile proxies 230.8 and 461.6 MPa gives σm = 346.2 MPa, σa = 115.4 MPa; provisional Se = 0.5(625)(0.58)(0.85)(0.90) = 138.66 MPa and Sut = 625 MPa yield nf ≈ 0.72. Conditional ride-stress limit ≈111 MPa. This is not a verified life prediction: von Mises is unsigned, the endurance factors are assumptions, and local signed stress and hotspot convergence are not verified. Next: signed stresses at the same point, appropriate notch sensitivity Kf = 1+q(Kt−1) without double-counting resolved geometry, condition-specific S–N data Sf = aN^b, Goodman-corrected σar = σa/(1−σm/Sut), N = (σar/a)^(1/b) in the applicable S–N regime. Buckling is pending and requires justified compressive loading; no validated life or road-use claim.

## Assembly
I modeled the web, ball studs, housings, spherical liners, rear bushing and carrier hardware in SolidWorks. Major bore-fit and duplicate/misalignment issues were investigated. The native assembly was reported interference-free; the latest STEP export independently showed an extra housing and small stud/liner overlaps, so contact modeling and verification remain open. Dust boots are omitted from the structural model. Smooth stud shafts are a simplification; actual thread retention and thread-root fatigue are not validated. CAD files are supplied as academic concept source, not manufacturing-certified designs.
