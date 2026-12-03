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
      "id": "ev-cooling",
      "title": "EV Battery Liquid Cooling",
      "course": "Thermal Design · CFD",
      "dates": "Fall 2026",
      "status": "in-progress",
      "award": "3 flow-rate simulations",
      "summary": "Designed a liquid-cooled 46-cell lithium-ion module and a six-channel aluminium cold plate. Developed the SolidWorks assembly and ran conjugate heat-transfer simulations in ANSYS Fluent at 1, 2 and 3 L/min under an assumed 230 W heat load. Peak cell temperatures remained near 61°C across all cases, indicating the need to improve the thermal path rather than simply increase coolant flow.",
      "stats": [
        {
          "value": "46",
          "unit": "cells",
          "label": "2170 lithium-ion module"
        },
        {
          "value": "230",
          "unit": "W",
          "label": "Assumed total heat load"
        },
        {
          "value": "3",
          "unit": "cases",
          "label": "1, 2 and 3 L/min"
        },
        {
          "value": "61.5",
          "unit": "°C",
          "label": "Peak simulated cell temperature at 2 L/min"
        }
      ],
      "specs": [
        [
          "Heat load",
          "Q = 46 × 5 W = 230 W"
        ],
        [
          "Thermal balance",
          "Q = ṁcpΔT; coolant inlet 25°C"
        ],
        [
          "Cold plate",
          "220 × 175 × 8 mm; 6061-T6 aluminium; six 6 × 6 mm channels"
        ],
        [
          "Design target",
          "Peak cell temperature ≤ 40°C; not yet achieved"
        ],
        [
          "Tools",
          "SolidWorks · ANSYS Fluent · CFD-Post"
        ]
      ],
      "current": 3,
      "phases": [
        "Thermal sizing and CAD assembly",
        "Conjugate heat-transfer setup and three flow-rate simulations",
        "Temperature and coolant-flow comparison",
        "Mesh and convergence verification; thermal-path refinement"
      ],
      "results": [
        {
          "flow": "1 L/min",
          "outlet": "28.85°C",
          "maxCell": "61.26°C",
          "rise": "3.85°C"
        },
        {
          "flow": "2 L/min",
          "outlet": "26.92°C",
          "maxCell": "61.50°C",
          "rise": "1.92°C",
          "baseline": true
        },
        {
          "flow": "3 L/min",
          "outlet": "26.27°C",
          "maxCell": "60.97°C",
          "rise": "1.27°C"
        }
      ],
      "resultsNote": "25°C coolant inlet; 230 W assumed heat load. Outlet temperatures are mass-weighted averages; peak cell temperatures are volume maxima.",
      "limitations": "Preliminary single-mesh results; continuity residual near 10⁻². The 40°C target remains unmet.",
      "gallery": [
        {
          "src": "img/ev-solidworks-module.png",
          "caption": "SolidWorks assembly development: 46 cylindrical cells positioned above the liquid-cooled base plate."
        },
        {
          "src": "img/ev-temperature-contour.jpg",
          "caption": "ANSYS Fluent temperature contours across the 46-cell module after the steady-state solve."
        },
        {
          "src": "img/ev-cfdpost-flow.jpg",
          "caption": "CFD-Post visualization of the modeled module and coolant-flow result."
        }
      ],
      "video": {
        "src": "img/ev-coolant-animation.mp4",
        "poster": "img/ev-animation-poster.jpg",
        "caption": "CFD-Post coolant-motion visualization over a steady-state temperature field (3 L/min). The moving display illustrates flow; it does not simulate transient heating."
      },
      "downloadsIntro": "Editable CAD, STEP geometry, thermal-design methodology and ANSYS Fluent case/data files.",
      "downloads": [
        {
          "label": "CAD & thermal-design handbook",
          "href": "files/Group11_CAD_Thermal_Modeling_Handbook.pdf",
          "size": "PDF · 2.4 MB"
        },
        {
          "label": "SolidWorks CAD source",
          "href": "files/EV_Battery_SolidWorks_CAD.zip",
          "size": "1.1 MB"
        },
        {
          "label": "Download STEP assembly",
          "href": "files/EV_Battery_Module.step",
          "size": "312 KB"
        },
        {
          "label": "Fluent 2 L/min · baseline",
          "href": "files/EV_Battery_Fluent_2Lmin.zip",
          "size": "15 MB"
        },
        {
          "label": "Fluent 1 L/min · case/data",
          "href": "files/EV_Battery_Fluent_1Lmin.zip",
          "size": "15 MB",
          "minor": true
        },
        {
          "label": "Fluent 3 L/min · case/data",
          "href": "files/EV_Battery_Fluent_3Lmin.zip",
          "size": "15 MB",
          "minor": true
        }
      ]
    },
    {
      "id": "control-arm",
      "title": "Lower Control Arm Design & Analysis",
      "course": "Structural Design · FEA",
      "dates": "Fall 2026",
      "status": "in-progress",
      "award": "9 design iterations",
      "summary": "Designed a BMW E30-inspired lower control arm assembly and evaluated nine web geometries in SolidWorks SimulationXpress. The 24 mm filleted reference reduced peak normal-ride stress by 65.3% and displacement by 76.1% relative to the original 16 mm design. Compared AISI 1045 and 4340 under representative bump loading. Full-assembly contact and fatigue validation remain in progress.",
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
          "Representative loads",
          "Ride: mgβ/2 = 2.99 kN; bump: 5.98 kN. Assumed screening loads."
        ],
        [
          "Bending",
          "σ = Mc/I; I = bt³/12 for a rectangular section."
        ],
        [
          "Best ride result",
          "230.8 MPa · 1.035 mm · yield safety factor 2.30 (AISI 1045)."
        ],
        [
          "Material comparison",
          "Bump yield safety factor: 0.87 (1045) vs 1.17 (4340), below target 2."
        ],
        [
          "Fatigue criterion",
          "Modified Goodman: 1/n = σa/Se + σm/Sut. Target n ≥ 1.5 at 10⁶ cycles; not yet validated."
        ],
        [
          "Tools",
          "SolidWorks · SimulationXpress · hand calculations"
        ]
      ],
      "current": 3,
      "phases": [
        "Parametric CAD and baseline load model",
        "Nine geometry iterations and static web FEA",
        "Material screening and assembly development",
        "Assembly contact, mesh convergence and fatigue validation"
      ],
      "gallery": [
        {
          "src": "img/lca-dec2026/H-ride-stress.webp",
          "caption": "SolidWorks FEA · 2.99 kN normal-ride load · peak von Mises stress 230.8 MPa."
        },
        {
          "src": "img/lca-dec2026/H-ride-displacement.webp",
          "caption": "SolidWorks FEA · maximum resultant displacement 1.035 mm under normal-ride loading."
        }
      ],
      "downloadsIntro": "Native SolidWorks models, STEP assembly, original simulation plots and Excel-ready design data. Assembly-level validation is pending.",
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
