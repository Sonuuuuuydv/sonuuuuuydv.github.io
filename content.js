/* ============================================================
   PORTFOLIO CONTENT: edit this file to update the site.
   - Text lives here; layout lives in index.html.
   - Images and video go in img/, downloadable files in files/.
   - Status values: "in-progress", "complete", "side-project", "upcoming".
   ============================================================ */
window.PORTFOLIO = {
  lastUpdated: "November 2026",

  profile: {
    name: "Sonu K Yadav",
    headline: "Mechanical Engineering student · Texas State University",
    lede: "I'm curious about how everything works, picky about getting the details right, and happiest when I'm learning from people who know more than I do.",
    summary: "Anything that moves is my favorite rabbit hole, cars and robots most of all. I'm studying mechanical engineering at Texas State, I ask a lot of questions (sorry in advance), and I'm set on growing into the kind of engineer a team can hand a hard problem to.",
    /* Slideshow under the intro: one design per slide, with the approach or finding behind it */
    showcase: [
      { src: "img/ev-temperature-contour.jpg", project: "EV Battery Liquid Cooling", title: "46 cells. Three coolant flow rates. One thermal problem to solve.", detail: "Steady-state conjugate heat-transfer simulations in ANSYS Fluent, from a SolidWorks battery module and cold-plate design." },
      { src: "img/hex-assembly.jpg", project: "Hexacopter Traffic Controller", title: "Two parts at a time, then the part that holds them.", detail: "Built from scratch in SolidWorks, checking tolerances and interference at every step. 2nd place, $3,000." },
      { src: "img/engine-animation-poster.jpg", project: "Four-cylinder engine", title: "Model every moving part, then prove it turns.", detail: "Pistons, rings, pins, rods, caps and crankshaft, animated through a full rotation to check alignment." },
      { src: "img/hex-exploded.jpg", project: "Hexacopter Traffic Controller", title: "Pull it apart to see how it goes together.", detail: "The exploded view is where fit problems show up before they become real ones." },
      { src: "img/lab-photoelasticity.jpg", project: "Materials lab", title: "Stress you can actually see.", detail: "Under polarized light, the fringes crowd together right where the load concentrates." },
      { src: "img/hex-stator.jpg", project: "Hexacopter Traffic Controller", title: "Down to the copper windings.", detail: "The motors were modelled part by part, not dropped in as a block." },
      { src: "img/lab-fatigue-readout.jpg", project: "Materials lab", title: "329,167 cycles at 56,410 psi.", detail: "One rotating-beam fatigue run. Counting cycles to failure is how S-N curves get made." },
      { src: "img/cam-milled-part.jpg", project: "Mastercam to CNC", title: "From toolpath to a real part.", detail: "Modelled and programmed in Mastercam, then cut on the CNC mini mill." }
    ],
    portrait: { src: "img/me-instron.jpg", alt: "Sonu smiling beside an Instron test frame in the materials lab", caption: "In the materials lab, where I help run the tests every week." },
    location: "San Marcos, TX",
    degree: "B.S. Mechanical Engineering",
    graduation: "Dec 2027",
    email: "sonuyadavtxst@gmail.com",
    linkedin: "https://www.linkedin.com/in/sy03",
    linkedinLabel: "linkedin.com/in/sy03",
    github: "https://github.com/Sonuuuuuydv",
    githubLabel: "github.com/Sonuuuuuydv"
  },

  about: {
    headline: "I knew it wouldn't be easy. So I made a plan and stuck to it.",
    intro: "The plan was simple: learn something new every semester, get my hands on real machines, and keep building, even when nobody assigned it. Here's what keeps me going.",
    traits: [
      ["I analyze everything around me", "Give me a few minutes near a machine and I'm already wondering where the load goes, why a part is shaped the way it is, and what would fail first. It's a habit I don't see often anymore, and it's the one I'm proudest of."],
      ["Close enough isn't done", "I chase perfection in my work. If two parts are off by a hair, I go back and fix it, because that's the difference between a nice-looking model and something that actually works."],
      ["Other views sharpen mine", "I love hearing how someone else sees a problem. Half the time it flips how I understand it, and the design usually comes out better for it."],
      ["I learn by jumping in", "My best learning happens when I dive in, however clueless I am, next to people who already know the subject or have mastered it. Put me on a team like that and I'll grow fast."]
    ],
    photo: { src: "img/me-admet.jpg", caption: "Me with the ADMET frame in the materials lab" },
    numbers: [
      { value: "5", label: "lab and research roles since 2024" },
      { value: "46", label: "cells in the EV battery module I'm cooling" },
      { value: "$3,000", label: "prize for 2nd place in Texas State's Mechanical Design competition" },
      { value: "$1,000", label: "Honors College research grant for my underwater drone" }
    ]
  },

  /* Engineering analysis projects. Each phase: done before "current", in progress at "current". */
  analyses: [
    {
      id: "ev-cooling",
      title: "EV Battery Liquid Cooling",
      course: "Heat Transfer",
      dates: "Fall 2026",
      status: "in-progress",
      award: "CFD runs complete",
      summary: "For my Heat Transfer course project, I developed a liquid-cooled module for 46 cylindrical lithium-ion cells, starting with a 5 W/cell heat-load assumption and a hand-calculated coolant-flow requirement. I built the module and six-channel cold plate in CAD, prepared the solid and fluid regions, then ran steady-state conjugate heat-transfer simulations in ANSYS Fluent at 1, 2 and 3 L/min. Higher flow reduced the coolant outlet temperature, but peak cell temperatures remained close to 61°C. The simulations and visualizations are done; refining convergence and the thermal path is the next engineering challenge.",
      stats: [
        { value: "46", unit: "cells", label: "2170 lithium-ion module" },
        { value: "230", unit: "W", label: "Assumed total heat load" },
        { value: "3", unit: "cases", label: "1, 2 and 3 L/min" },
        { value: "61.5", unit: "°C", label: "Peak simulated cell temperature at 2 L/min" }
      ],
      specs: [
        ["My role", "CAD design, thermal calculations, CFD setup, analysis and visualization"],
        ["Cold plate", "220 × 175 × 8 mm, 6061-T6 aluminium"],
        ["Channels", "6 parallel, 6 × 6 mm"],
        ["Thermal input", "5 W per cell · 25°C coolant inlet"],
        ["Solver", "Steady-state Fluent CHT · 1000 iterations/case"],
        ["Tools", "SolidWorks, ANSYS Fluent, CFD-Post, hand calculations"]
      ],
      current: 7,
      phases: [
        "Calculate heat load and size the initial coolant flow",
        "Build the 2170 cell stack and assembly in CAD",
        "Design the six-channel aluminium cold plate",
        "Set up coupled solid–fluid thermal interfaces in Fluent",
        "Solve the 1, 2 and 3 L/min steady-state cases",
        "Extract temperature contours, outlet averages and mass balance",
        "Visualize the module and coolant motion in CFD-Post",
        "Refine solver convergence and check mesh sensitivity",
        "Finish the engineering report and design recommendations"
      ],
      results: [
        { flow: "1 L/min", outlet: "28.85°C", maxCell: "61.26°C", rise: "3.85°C" },
        { flow: "2 L/min", outlet: "26.92°C", maxCell: "61.50°C", rise: "1.92°C", baseline: true },
        { flow: "3 L/min", outlet: "26.27°C", maxCell: "60.97°C", rise: "1.27°C" }
      ],
      resultsNote: "All three cases use a 25°C coolant inlet and an assumed 230 W module heat load. Outlet values are mass-weighted temperature averages; peak cell temperatures are volume maxima. The 2 L/min case is the proposed operating point.",
      limitations: "These are preliminary single-mesh results. Energy and velocity residuals fell, but continuity levelled off around 10⁻²; the flow-rate differences in peak cell temperature are small and not strictly monotonic. Treat the values as a design study, not a validated battery operating limit.",
      gallery: [
        { src: "img/ev-cad-assembly.jpg", caption: "Battery module and cold-plate assembly created in CAD before meshing." },
        { src: "img/ev-solidworks-module.png", caption: "SolidWorks assembly development: 46 cylindrical cells positioned above the liquid-cooled base plate." },
        { src: "img/ev-temperature-contour.jpg", caption: "ANSYS Fluent temperature contours across the 46-cell module after the steady-state solve." },
        { src: "img/ev-residuals.jpg", caption: "Residual history over approximately 1000 iterations; continuity remained above the tighter convergence target." },
        { src: "img/ev-cfdpost-flow.jpg", caption: "CFD-Post visualization of the modeled module and coolant-flow result." }
      ],
      video: {
        src: "img/ev-coolant-animation.mp4",
        poster: "img/ev-animation-poster.jpg",
        caption: "CFD-Post coolant-motion visualization over a steady-state temperature field (3 L/min). The moving display illustrates flow; it does not simulate transient heating."
      },
      downloadsIntro: "Selected source files from my engineering work on the course project. The CAD assembly is available as an editable SolidWorks package or an exchange-format STEP file; the Fluent ZIPs contain matching case and data files and require compatible ANSYS software. Solver results are preliminary, and the handbook documents the initial design methodology rather than final validated results.",
      downloads: [
        { label: "CAD & thermal-design handbook", href: "files/Group11_CAD_Thermal_Modeling_Handbook.pdf", size: "PDF · 2.4 MB" },
        { label: "SolidWorks CAD source", href: "files/EV_Battery_SolidWorks_CAD.zip", size: "1.1 MB" },
        { label: "Download STEP assembly", href: "files/EV_Battery_Module.step", size: "312 KB" },
        { label: "Fluent 2 L/min · baseline", href: "files/EV_Battery_Fluent_2Lmin.zip", size: "15 MB" },
        { label: "Fluent 1 L/min · case/data", href: "files/EV_Battery_Fluent_1Lmin.zip", size: "15 MB", minor: true },
        { label: "Fluent 3 L/min · case/data", href: "files/EV_Battery_Fluent_3Lmin.zip", size: "15 MB", minor: true }
      ]
    },
    {
      "id": "control-arm",
      "title": "Lower Control Arm Design & Analysis",
      "course": "Machine Design",
      "dates": "Fall 2026",
      "status": "in-progress",
      "award": "9 design iterations · assembly built",
      "summary": "I wanted to see how far I could reduce the weight of a BMW E30-inspired lower control arm without sacrificing strength or fatigue resistance. I started from a 16 mm solid web, tested eight holes, then reinforced the load path, revised the outline and added fillets across nine geometry iterations. The first lightweight design saved about 10.5% estimated mass but more than doubled peak stress, so I changed direction. At the same reported 2 mm mesh and normal-ride screening force, my 24 mm solid filleted reference (H) lowered peak stress from 666 to 230.8 MPa and displacement from 4.326 to 1.035 mm. I then tested a 24 mm relief design (I) under a separate bump load, comparing AISI 1045 and 4340. The stronger alloy improved yield margin with almost unchanged displacement. I also built the complete load-bearing assembly, checked bore fits and corrected duplicate and misaligned components. My main goal is fatigue resistance at one million cycles, not just a low static stress. The preliminary Goodman check still falls short; realistic joint contacts, signed local stress, mesh convergence and S–N data are my next steps.",
      "stats": [
        {
          "value": "65.3",
          "unit": "%",
          "label": "Peak stress reduction (A → H)"
        },
        {
          "value": "76.1",
          "unit": "%",
          "label": "Displacement reduction (A → H)"
        },
        {
          "value": "9",
          "unit": "",
          "label": "Geometry iterations"
        },
        {
          "value": "10⁶",
          "unit": "cycles",
          "label": "Fatigue target; not yet met"
        }
      ],
      "specs": [
        [
          "My role",
          "Parametric CAD, assembly, structural FEA, design iterations, hand calculations and material screening"
        ],
        [
          "Design scope",
          "BMW E30-inspired front lower control arm; academic concept, not an OEM replica"
        ],
        [
          "Representative loads",
          "Fr = mgβ/2 = 2,989.6 N; Fb = 2Fr = 5,979.2 N. Assumed tire-equivalent screening loads, not verified joint reactions."
        ],
        [
          "Bending approach",
          "I = bt³/12; σb = Mc/I. Increasing thickness raises section inertia and reduces bending stress."
        ],
        [
          "Matched 2 mm ride results",
          "A 666 → B 1,357 → C 540.3 → E 365.6 → G 319.2 → H 230.8 MPa. D and F excluded from matched comparison."
        ],
        [
          "Design H improvement",
          "65.3% lower peak stress; 76.1% lower displacement vs A. Final mass reduction not verified."
        ],
        [
          "Mesh sensitivity",
          "G: 5→2 mm peak stress changed 26.0%, displacement 0.23%. Hotspot convergence is still open."
        ],
        [
          "Bump material comparison (I)",
          "1045: 612.6 MPa, 2.361 mm; 4340: 609.0 MPa, 2.358 mm."
        ],
        [
          "Yield check",
          "ny = Sy/σvM; I bump FoS 0.865 (1045) vs 1.166 (4340). Both below target 2."
        ],
        [
          "Fatigue approach",
          "σm = (σmax+σmin)/2; σa = (σmax−σmin)/2; nf = 1/(σa/Se+σm/Sut). H proxy nf ≈ 0.72 vs target 1.5; not validated fatigue life."
        ],
        [
          "Life prediction plan",
          "Goodman mean-stress correction and Sf = aNᵇ; compare predicted N with 10⁶ cycles after signed-stress and S–N verification."
        ],
        [
          "Assembly scope",
          "Ball studs, housings, spherical liners, rear bushing and carrier hardware; dust boots omitted. Native assembly reported clear; STEP still needs overlap reconciliation."
        ],
        [
          "Tools",
          "SolidWorks, SimulationXpress, hand calculations; Excel-ready result data. Assembly FEA and buckling pending."
        ]
      ],
      "current": 5,
      "phases": [
        "Define representative ride/bump loads and design targets",
        "Build baseline web and evaluate initial lightweight design",
        "Iterate geometry and run isolated-web static FEA",
        "Compare AISI 1045 and 4340 in bump loading",
        "Model load-bearing assembly and resolve major CAD fit issues",
        "Reconcile STEP overlaps, establish joint contacts and verify local mesh convergence",
        "Complete Goodman and S–N fatigue validation",
        "Evaluate buckling, final mass and cost"
      ],
      "gallery": [
        {
          "src": "img/lca-dec2026/assembly-step.png",
          "caption": "Actual CAD render of my submitted STEP assembly: ball studs, housings, liners, web and rear bushing. Export still requires contact/interference verification."
        },
        {
          "src": "img/lca-dec2026/H-ride-stress.webp",
          "caption": "Design H: 24 mm solid filleted web, normal ride; peak von Mises stress 230.8 MPa."
        },
        {
          "src": "img/lca-dec2026/H-ride-displacement.webp",
          "caption": "Design H: normal-ride maximum resultant displacement 1.035 mm."
        },
        {
          "src": "img/lca-dec2026/A-ride-stress.webp",
          "caption": "Design A: original 16 mm solid web, normal-ride stress screening."
        },
        {
          "src": "img/lca-dec2026/A-ride-displacement.webp",
          "caption": "Design A: 4.326 mm maximum displacement."
        },
        {
          "src": "img/lca-dec2026/B-ride-stress.webp",
          "caption": "Design B: eight-hole lightweight web; 1,357 MPa peak stress. Above yield, so the elastic result is a rejection indicator."
        },
        {
          "src": "img/lca-dec2026/B-ride-displacement.webp",
          "caption": "Design B: displacement plot from the eight-hole design study."
        },
        {
          "src": "img/lca-dec2026/C-ride-stress.webp",
          "caption": "Design C: 18 mm solid web; peak stress 540.3 MPa."
        },
        {
          "src": "img/lca-dec2026/E-ride-stress.webp",
          "caption": "Design E: widened 20 mm web; 365.6 MPa at 2 mm mesh."
        },
        {
          "src": "img/lca-dec2026/G-ride-stress.webp",
          "caption": "Design G: 20 mm filleted web; 319.2 MPa at 2 mm mesh."
        },
        {
          "src": "img/lca-dec2026/I-1045-bump-stress.webp",
          "caption": "Design I, 24 mm relief geometry: AISI 1045, single 5,979.2 N bump force, 612.6 MPa."
        },
        {
          "src": "img/lca-dec2026/I-1045-bump-displacement.webp",
          "caption": "Design I, AISI 1045: 2.361 mm maximum bump displacement."
        },
        {
          "src": "img/lca-dec2026/I-4340-bump-stress.webp",
          "caption": "Design I, AISI 4340: 609.0 MPa peak bump stress; library yield strength 710 MPa."
        },
        {
          "src": "img/lca-dec2026/I-4340-bump-displacement.webp",
          "caption": "Design I, AISI 4340: 2.358 mm maximum bump displacement."
        }
      ],
      "downloadsIntro": "Native source models, the actual STEP export, unmodified simulation screenshots and numerical data from my design study. These are academic concept files; contact validation, fatigue life, mass and buckling checks are still in progress. The STEP export needs overlap reconciliation.",
      "downloads": [
        {
          "label": "Complete native SolidWorks assembly + parts",
          "href": "files/lca-dec2026/LCA_Native_CAD_Archive.zip",
          "size": "ZIP · 3.6 MiB"
        },
        {
          "label": "Native assembly (individual file)",
          "href": "files/lca-dec2026/SolidWorks/LCA%20Assembly.SLDASM",
          "minor": true
        },
        {
          "label": "STEP assembly",
          "href": "files/lca-dec2026/LCA%20Assembly_STEP%284%29.STEP",
          "size": "STEP · 1.2 MiB"
        },
        {
          "label": "Original simulation screenshots",
          "href": "files/lca-dec2026/LCA_original_simulation_screenshots.zip",
          "size": "ZIP"
        },
        {
          "label": "Design iteration and mesh data",
          "href": "files/lca-dec2026/lca-results.csv",
          "size": "CSV · Excel-ready"
        },
        {
          "label": "Engineering calculations and assumptions",
          "href": "files/lca-dec2026/LCA_engineering_notes.md",
          "minor": true
        }
      ]
    }
  ],

  /* Built projects with photos or video. "kind": "gallery" or "video". */
  caseStudies: [
    {
      id: "hexacopter",
      kind: "gallery",
      title: "Hexacopter Traffic Controller",
      course: "Mechanical Design competition, Texas State University",
      dates: "Spring 2024",
      status: "complete",
      award: "2nd place · $3,000 prize",
      story: "My favorite build so far, and I did it from scratch: a hexacopter that teams up with a traffic light base unit to help monitor and manage traffic. I treated it as an exercise in real engineering approach. Bring two parts together, design the third part that holds them, then check tolerances and interference before moving on. Repeat until every motor, propeller, rotor ring, battery and fastener sits exactly where it should. Seeing the whole thing come together cleanly was a huge moment, and the judges liked it too: 2nd place and a $3,000 prize at Texas State's Mechanical Design competition.",
      specs: [
        ["Result", "2nd place, $3,000 prize"],
        ["Built", "From scratch in SolidWorks, every part"],
        ["Method", "Two parts at a time, then the part that joins them"],
        ["Checked", "Tolerances and interference at every step"]
      ],
      downloads: [
        { label: "Download SolidWorks files", href: "https://sonuuuuuydv.github.io/files/Hexacopter_SolidWorks.zip", size: "11 MB" },
        { label: "Extra lab-computer copies", href: "https://sonuuuuuydv.github.io/files/Hexacopter_SolidWorks_Lab_Copies.zip", minor: true }
      ],
      media: [
        { src: "img/hex-assembly.jpg", caption: "The full hexacopter on its traffic light base" },
        { src: "img/hex-exploded.jpg", caption: "Exploded view of the whole system" },
        { src: "img/hex-motor-exploded.jpg", caption: "Brushless motor, pulled apart" },
        { src: "img/hex-stator.jpg", caption: "Motor stator with copper windings" },
        { src: "img/hex-rotor.jpg", caption: "Rotor bell with magnets" },
        { src: "img/hex-motor-housing.jpg", caption: "Motor housing and shaft" },
        { src: "img/hex-propeller.jpg", caption: "Propeller" }
      ]
    },
    {
      id: "engine",
      kind: "video",
      title: "Four-Cylinder Engine",
      course: "Just for fun",
      dates: "",
      status: "side-project",
      story: "Nobody assigned this one. I wanted to understand how an engine actually moves, so I modelled every moving part of an inline four-cylinder in SolidWorks: pistons, rings, pins, connecting rods, rod caps and the crankshaft. Then I put it all together and animated it to check the alignment. In the second video, recorded on my phone, you can catch me pushing my chair back with a sigh. That's the moment it finally turned over cleanly.",
      specs: [
        ["Layout", "Inline four, four-stroke"],
        ["Parts", "Piston, ring, pin, connecting rod, rod cap, crankshaft"],
        ["Check", "Full-rotation animation for alignment"]
      ],
      downloads: [
        { label: "Download SolidWorks files", href: "https://sonuuuuuydv.github.io/files/Engine_4Stroke_SolidWorks.zip", size: "2 MB" }
      ],
      videos: [
        { src: "img/engine-animation.mp4", poster: "img/engine-animation-poster.jpg", caption: "SolidWorks animation of the crank, rods and pistons", autoplay: true },
        { src: "img/engine.mp4", poster: "img/engine-poster.jpg", caption: "The moment it worked, on my phone (sound on)" }
      ]
    }
  ],

  projects: [
    {
      title: "From Mastercam to a Real Part",
      course: "CAD/CAM class",
      status: "complete",
      summary: "My first time going all the way from screen to a real part: I modelled it and programmed the toolpaths in Mastercam, then cut it on the CNC mini mill. Four stars, a sword and a flower in one panel. Hearing the cutter follow my toolpath for the first time was a little nerve-racking, in the best way.",
      media: [
        { src: "img/cam-milled-part.jpg", caption: "The finished part, cut on the CNC mini mill" },
        { src: "img/cam-mastercam.jpg", caption: "Setting it up in Mastercam" }
      ]
    }
  ],

  upNext: [
    {
      title: "High-Speed Underwater Drone with Gripper",
      course: "Year-long independent research",
      dates: "Starting after this semester",
      award: "$1,000 Honors College grant",
      summary: "A year-long study of the structural loads and reliability of a high-speed underwater drone with a gripper. Funded by a $1,000 Honors College grant, with more coming from my research professor."
    }
  ],

  research: {
    title: "Robots, straight out of the box",
    org: "Safety Autonomy and Mobility Systems Lab",
    role: "Undergraduate Research Assistant",
    dates: "Since Nov 2026",
    story: "This is the part of my week I look forward to most. Our lab is brand new, so I get to be there from day one: unboxing robot kits, helping put the chassis together, wiring up cameras, sensors and compute boards, and hunting down every connection bug until a robot finally rolls across the floor on its own. Next up is the research itself, working with LiDAR and SLAM toward safe autonomous mobility. I'm learning from researchers who really know this field, and I'm soaking up everything I can.",
    tags: ["Robot assembly", "Hardware debugging", "Networking", "LiDAR", "SLAM"],
    media: [
      { src: "img/sams-robot-3.jpg", caption: "One of the robots with its sensors mounted" },
      { src: "img/sams-robot-1.jpg", caption: "Mobile robot with camera and display" },
      { src: "img/sams-robot-2.jpg", caption: "Chassis and compute board mid-build" }
    ]
  },

  /* Materials lab: one section, no sub-sections. */
  lab: {
    title: "My second home: the materials lab",
    role: "Undergraduate Instructional Assistant · Mechanical Behavior of Materials Lab",
    dates: "Since Aug 2026",
    paragraphs: [
      "If you can't find me, I'm probably here. I set up the Instron and ADMET machines, prepare and load specimens, fix fixtures when they misbehave, and help my classmates turn their raw data into something that makes sense.",
      "We pull, twist, bend, compress and cycle materials until they give up: tensile, torsion, fatigue, digital image correlation, photoelasticity and plenty more. I even got to create and run the torsion lab myself. There's nothing like watching a specimen you prepared hit its limit right where the numbers said it would."
    ],
    photos: [
      { src: "img/me-admet.jpg", caption: "Me at the ADMET frame" },
      { src: "img/lab-tensile.jpg", caption: "A specimen ready for a tensile test" },
      { src: "img/lab-photoelasticity.jpg", caption: "Stress fringes in a loaded beam (photoelasticity)" },
      { src: "img/lab-dic.jpg", caption: "Tracking strain with digital image correlation" },
      { src: "img/lab-fatigue-rig.jpg", caption: "The rotating-beam fatigue machine" },
      { src: "img/lab-fatigue-readout.jpg", caption: "A fatigue run: 329,167 cycles at 56,410 psi" }
    ]
  },

  /* Leadership and activities. Image is optional. */
  activities: [
    {
      title: "Treasurer & Project Lead",
      org: "Engineers for a Sustainable World",
      summary: "I keep the chapter's budget in order and lead our projects. Engineering that's good for people and the planet is worth the extra spreadsheets, and presenting our work at the poster session was a highlight.",
      image: { src: "img/esw-poster.jpg", caption: "Presenting our ESW projects poster" }
    },
    {
      title: "Human Resources & Liaison Officer",
      org: "IEEE, Texas State",
      summary: "I work on the people side of the chapter and act as the go-between with other groups. Turns out good engineering teams need good connections, not just good parts.",
      image: { src: "" }
    }
  ],

  experience: [
    {
      role: "Undergraduate Research Assistant",
      org: "Safety Autonomy and Mobility Systems Lab",
      dates: "Nov 2026 – Present", current: true,
      points: [
        "Helping set up the lab: assembling mobile robots and debugging hardware and connectivity.",
        "Getting ready for research on LiDAR, SLAM and autonomous mobility."
      ]
    },
    {
      role: "Undergraduate Instructional Assistant",
      org: "Mechanical Behavior of Materials Lab",
      dates: "Aug 2026 – Present", current: true,
      points: [
        "Set up and run tensile, compression, torsion and fatigue tests on Instron and ADMET machines.",
        "Guide students through PASCO shear and photoelasticity labs and help them read their data."
      ]
    },
    {
      role: "Undergraduate Instructional Assistant",
      org: "Engineering Graphics & CAD/CAM",
      dates: "Jan 2025 – Dec 2025",
      points: [
        "Helped students fix SolidWorks assemblies, GD&T drawings and Mastercam toolpaths.",
        "Supported CNC mini mill, waterjet and 3D printing work and kept the equipment running."
      ]
    },
    {
      role: "Physics Laboratory Instructor",
      org: "General Physics",
      dates: "Aug 2024 – Dec 2024",
      points: ["Led hands-on mechanics labs: measurement, data, uncertainty and lab safety."]
    },
    {
      role: "Undergraduate Instructional Assistant",
      org: "Digital Mechanical Engineering",
      dates: "Jan 2024 – Dec 2024",
      points: ["Helped students with digital design assignments and problem solving."]
    }
  ],

  skills: [
    { group: "Design & making", items: ["SolidWorks", "Creo", "AutoCAD", "GD&T", "Engineering drawings", "Mastercam", "CNC milling", "Waterjet", "3D printing"] },
    { group: "Analysis & testing", items: ["ANSYS", "FEA", "CFD", "Instron", "ADMET", "PASCO", "Fatigue testing", "DIC", "Photoelasticity"] },
    { group: "Code, data & robots", items: ["MATLAB", "LabVIEW", "NI DAQ", "Arduino", "Robot assembly", "LiDAR", "SLAM"] }
  ],

  education: {
    school: "Texas State University",
    degree: "B.S. Mechanical Engineering",
    detail: "Graduating December 2027 · San Marcos, TX",
    coursework: ["Heat Transfer", "Machine Design", "Computational Fluid Dynamics", "CAD/CAM", "Mechanical Behavior of Materials", "Smart Instrumentation & Measurement"]
  },

  /* What I'm looking for. Kept broad so it fits many teams. */
  seeking: {
    title: "Let's build something.",
    text: "I'm looking for internships and co-ops now, and a full-time engineering role when I graduate in December 2027. I want a team that builds real hardware, teaches hard and expects a lot. Give me that, and I'll grow into the engineer you need. If you design, test or build things that move, carry load or need to stay cool, I'd love to talk.",
    areas: ["Mechanical design", "Vehicles", "Robotics & automation", "Thermal & fluids", "Structures & test", "Manufacturing", "Research & development"]
  }
};
