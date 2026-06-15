/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Difficulty } from "../types";

const BASE_COURSES: Course[] = [
  {
    id: "cs-501",
    title: "Advanced Distributed System Architectures",
    department: "Computer Science & Engineering",
    difficulty: Difficulty.Rigorous,
    durationWeeks: 4,
    priceEUR: 2400,
    rating: 4.9,
    enrollmentsCount: 1480,
    shortDescription: "A comprehensive investigation into consensus protocols, vector clocks, Byzantine fault tolerance, and high-performance transactional stores.",
    longDescription: "This advanced syllabus explores the structural paradigms of truly distributed computations. Moving beyond theoretical consensus, students will engage in design calculations for modern decentralized fabrics. We will dissect Paxos, Raft, multi-leader replications, and modern distributed clock schemas, focusing on mathematical bounds on availability and consistency.",
    learningOutcomes: [
      "Prove correctness bounds for FLP impossibility and CAP constraints under high-latency network partitions.",
      "Design formal consensus layers using Paxos and Raft mechanics with active log compaction.",
      "Analyze conflict-free replicated data types (CRDTs) and design appropriate transactional guarantees.",
      "Formulate active multi-version concurrency control (MVCC) structures in distributed database clusters."
    ],
    prerequisites: [
      "CS-301: Concurrent Operating Systems",
      "MTH-204: Discrete Mathematics & Group Theory",
      "Proficiency in Systems-level programming (Go, Rust, or C++)"
    ],
    estimatedWorkloadHoursPerWeek: 16,
    hasCertificate: true,
    instructor: {
      id: "prof-milenov",
      name: "Dr. Alistair Milenov",
      title: "Chair of Systems Infrastructure Research",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      bio: "Dr. Alistair Milenov holds a Ph.D. from ETH Zürich. His research focuses on non-blocking synchronizations and high-throughput lock-free networking queues. Formerly Principal Infrastructure Architect at CERN.",
      department: "Computer Science"
    },
    reviews: [
      {
        id: "rev-1",
        studentName: "Elena Rostova",
        rating: 5,
        comment: "Astonishingly rigorous. There are no hand-wavy lectures. The consensus quiz is a hard test of detail.",
        date: "2026-04-12"
      },
      {
        id: "rev-2",
        studentName: "Marc-Antoine Dubois",
        rating: 4,
        comment: "Excellent proofs. It took me three attempts to pass the final exam, but it was worth every hour.",
        date: "2026-05-20"
      }
    ],
    syllabus: [
      {
        week: 1,
        topic: "Synchrony and Vector Logical Clocks",
        description: "Limits of physical time coordination. Lamport timestamps, logical drift, causal order tracking, and vector clock structures.",
        lessons: [
          {
            id: "l-101",
            title: "Physical Clocks and Cristians Algorithm Limits",
            duration: "25m",
            type: "lecture_transcript",
            readTime: "15 min",
            content: "In asynchronous networks, physical clocks can drift arbitrarily. Dr. Milenov analyzes clock synchronization protocols, NTP skew parameters, and why physical timestamps are hazardous for strict serialization. Vector clocks provide strict partial ordering which represents causality directly without relying on server crystal oscillators."
          },
          {
            id: "l-102",
            title: "Mathematical Foundations of Vector Causality",
            duration: "30m",
            type: "case_study",
            readTime: "20 min",
            content: "Analysis of causality relations: if event A leads to B, the causal vector V(A) is strictly less than V(B). We investigate state transitions where concurrent operations do not have causal ordering, showing how Dynamo-style systems utilize vector clocks to flag concurrent conflicts."
          }
        ],
        reading: {
          title: "Time, Clocks, and the Ordering of Events in a Distributed System",
          author: "Leslie Lamport",
          pages: "pp. 558–565"
        }
      },
      {
        week: 2,
        topic: "The Byzantine Generals Problem and Consensus Foundations",
        description: "Impossibility theorems under asynchronous networks. Implementing Paxos state-machines under crash-stop models.",
        lessons: [
          {
            id: "l-103",
            title: "Paxos Protocol: Proposer, Acceptor, and Learner State Systems",
            duration: "40m",
            type: "lecture_transcript",
            readTime: "25 min",
            content: "Paxos requires consensus among a quorum. Learn how proposals are numbered, how acceptors commit to proposal numbers, and how two-phase agreements prevent dual-leader states. The lecture details the Phase 1a, 1b, 2a, and 2b messages step-by-step."
          }
        ],
        reading: {
          title: "Paxos Made Simple",
          author: "Leslie Lamport",
          pages: "pp. 1–14"
        }
      },
      {
        week: 3,
        topic: "Practical Consensus: Raft Leadership and Log Replications",
        description: "Leader election, log matching invariants, term numbers, and handling partitioned cluster components.",
        lessons: [
          {
            id: "l-104",
            title: "Raft Safety and Log Consistency Proofs",
            duration: "35m",
            type: "lecture_transcript",
            readTime: "18 min",
            content: "To guarantee log replication safety, Raft ensures that a candidate can only get elected if its log is at least as up-to-date as any other voting member. We discuss how term numbers force split-brain configurations to resolve cleanly with zero duplicate commits."
          }
        ],
        reading: {
          title: "In Search of an Understandable Consensus Algorithm",
          author: "Diego Ongaro & John Ousterhout",
          pages: "pp. 305–319"
        }
      },
      {
        week: 4,
        topic: "High-Performance Transactional Engines and Architectural Midterms",
        description: "Multi-version concurrency control (MVCC), linearizability, serializability, and review of final projects.",
        lessons: [
          {
            id: "l-105",
            title: "Strict Serializability and Spanner Design Architecture",
            duration: "45m",
            type: "case_study",
            readTime: "30 min",
            content: "Google Spanner achieves global scale consistent transactions through GPS and atomic clocks (TrueTime API). We investigate how committing with a bounded TrueTime error interval ensures strict linearizability across physically separate data centers."
          }
        ],
        reading: {
          title: "Spanner: Google's Globally-Distributed Database",
          author: "James C. Corbett et al.",
          pages: "pp. 1–16"
        }
      }
    ],
    assessments: {
      quiz: {
        id: "q-cs-501",
        title: "Consensus Mechanics & Vector Clocks",
        timeLimitMinutes: 10,
        questions: [
          {
            id: "q1",
            question: "In standard vector clocks, if node A receives a system event with vector [2, 1, 0] while its internal clock is [2, 0, 3], what indicates the causally concurrent relationship?",
            options: [
              "The internal clock matches because index 0 is equal",
              "The event is causally earlier than the internal local state",
              "Both states are concurrent because at least one index is greater in each clock",
              "The transaction is invalid and must trigger Paxos resolution"
            ],
            correctIndex: 2,
            explanation: "Two vector clocks V1 and V2 are concurrent if neither V1 <= V2 nor V2 <= V1. Here, 1 > 0 at index 1 of the event, but 3 > 0 at index 2 of the internal clock."
          }
        ]
      },
      midterm: {
        id: "m-cs-501",
        title: "FLP Impossibility & Paxos Quorum Validity",
        timeLimitMinutes: 15,
        questions: [
          {
            id: "q2",
            question: "What is the primary conclusion of the Fischer-Lynch-Paterson (FLP) Impossibility Theorem?",
            options: [
              "Consensus is impossible in synchronous networks when more than half of the nodes fail",
              "In an asynchronous network, no deterministic consensus protocol can guarantee liveness if even a single process is subject to unannounced crash failures",
              "Byzantine faults can only be countered with a 5-step commitment mesh",
              "Security keys must rotate with logical clock ticks"
            ],
            correctIndex: 1,
            explanation: "FLP impossibility proves that in a fully asynchronous system, there is no deterministic protocol that guarantees both safety and liveness (termination) if a single node can fail."
          }
        ]
      },
      finalExam: {
        id: "f-cs-501",
        title: "Formal Examination of Distributed Transactional Invariants",
        timeLimitMinutes: 20,
        questions: [
          {
            id: "q3",
            question: "How does the TrueTime API in Google Spanner prevent serializability anomalies without locking resources indefinitely?",
            options: [
              "By utilizing central clock coordinator servers located in a single master timezone",
              "By guaranteeing timezone error uncertainty is bounded by the 'epsilon' parameter, ensuring any commit timestamp is strictly greater than the actual real-world start time",
              "By deploying an in-memory blockchain consensus model with high-speed proof cycles",
              "By routing all operations through a single-leader sequence"
            ],
            correctIndex: 1,
            explanation: "TrueTime returns a time interval [earliest, latest] with an uncertainty error epsilon. By delaying transaction commits until 2*epsilon has passed, Spanner guarantees absolute temporal ordering."
          }
        ]
      }
    }
  },
  {
    id: "mth-602",
    title: "Advanced Statistics and Stochastic Modeling",
    department: "Mathematics & Statistics",
    difficulty: Difficulty.Rigorous,
    durationWeeks: 4,
    priceEUR: 1950,
    rating: 4.8,
    enrollmentsCount: 890,
    shortDescription: "A deep mathematical exploration of Markov Chains, Poisson processes, Martingales, and Stochastic Calculus foundations.",
    longDescription: "This course presents a rigorous foundation in stochastic analysis. Intended for mathematicians, academic economists, and advanced analysts, it demands comfortable knowledge of measure theory and real analysis. We will prove convergence characteristics of Markov processes and derive the stochastic integral.",
    learningOutcomes: [
      "Prove the Martingale Convergence Theorem under probability bounds.",
      "Solve advanced Kolmogorov backward and forward differentials for multi-state Markov chains.",
      "Construct Ito integrals and apply Itô's Lemma to non-linear Stochastic Differential Equations.",
      "Synthesize real-world queue networks and model multi-agent random walk dynamics."
    ],
    prerequisites: [
      "MTH-401: Measure Theoretic Probability",
      "MTH-302: Advanced Real Analysis"
    ],
    estimatedWorkloadHoursPerWeek: 18,
    hasCertificate: true,
    instructor: {
      id: "prof-manning",
      name: "Dr. Evelyn Manning",
      title: "Professor of Mathematical Physics & Probability",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
      bio: "Dr. Evelyn Manning received her PhD in Statistics from Princeton University. Her research focuses on stochastic differential games and random matrix configurations.",
      department: "Mathematics"
    },
    reviews: [
      {
        id: "rev-3",
        studentName: "Lucas van der Meer",
        rating: 5,
        comment: "Excellent lectures on Itô's Lemma. The derivations are incredibly clean and detailed.",
        date: "2026-03-30"
      }
    ],
    syllabus: [
      {
        week: 1,
        topic: "Measure Theory and Probability Basics",
        description: "Sigma-algebras, Borel sets, Lebesgue measurement, Radon-Nikodym derivatives, and conditional expectation under filtration structures.",
        lessons: [
          {
            id: "l-201",
            title: "Conditional Expectation and Sigma-Algebras",
            duration: "30m",
            type: "lecture_transcript",
            readTime: "20 min",
            content: "We define conditional expectation mathematically as a projection onto a sub-sigma-algebra of the main probability space. Dr. Manning details how this forms the foundation of modern Martingale models."
          }
        ],
        reading: {
          title: "Probability and Measure",
          author: "Patrick Billingsley",
          pages: "pp. 420–445"
        }
      },
      {
        week: 2,
        topic: "Markov Chains and Transition Matrices",
        description: "State classifications, irreducibility, stationary distributions, and transient characteristics.",
        lessons: [
          {
            id: "l-202",
            title: "Perron-Frobenius Theorem and Ergodicity",
            duration: "35m",
            type: "lecture_transcript",
            readTime: "18 min",
            content: "A detailed analysis of transition matrices. We prove that a finite state Markov chain that is irreducible and aperiodic possesses a unique stationary distribution vector equal to the primary eigenvector."
          }
        ],
        reading: {
          title: "Markov Chains and Mixing Times",
          author: "David A. Levin et al.",
          pages: "pp. 10–25"
        }
      },
      {
        week: 3,
        topic: "Martingales and Stopped Random Walks",
        description: "Filtrations, stopping times, Doob's Optional Stopping Theorem, and Martingale Convergence properties.",
        lessons: [
          {
            id: "l-203",
            title: "Doob's Martingale Inequality and Proof",
            duration: "40m",
            type: "lecture_transcript",
            readTime: "22 min",
            content: "Deriving bound estimates on random paths. Dr. Manning details how stopping times model insurance solvency claims and options mechanics."
          }
        ],
        reading: {
          title: "Martingales with Applications",
          author: "R. J. Adler",
          pages: "pp. 85–112"
        }
      },
      {
        week: 4,
        topic: "Introduction to Stochastic Integrals",
        description: "Wiener processes, constructing the Ito integral, and proving Itô's Lemma.",
        lessons: [
          {
            id: "l-204",
            title: "Deriving Itô's Lemma",
            duration: "50m",
            type: "case_study",
            readTime: "28 min",
            content: "Itô's Lemma is the stochastic analogue of the Taylor expansion chain rule. We walk through why the second-order derivative term does not vanish because dW^2 equals dt under expectation bounds."
          }
        ],
        reading: {
          title: "Stochastic Differential Equations",
          author: "Bernt Øksendal",
          pages: "pp. 43–66"
        }
      }
    ],
    assessments: {
      quiz: {
        id: "q-mth-602",
        title: "Stationary Distribution Analysis",
        timeLimitMinutes: 10,
        questions: [
          {
            id: "qm1",
            question: "A Markov chain transition list has a unique stationary state. When combined with which of the following properties is absolute stationary convergence guaranteed?",
            options: [
              "The system must be periodic and reducible",
              "The system must be aperiodic and irreducible",
              "It must contain at least three absorbing configurations",
              "It must follow continuous-time Poisson steps"
            ],
            correctIndex: 1,
            explanation: "Irreducible and aperiodic finite state Markov chains are ergodic and possess a guaranteed, stable unique convergence distribution."
          }
        ]
      },
      midterm: {
        id: "m-mth-602",
        title: "Optional Stopping Theory Assessment",
        timeLimitMinutes: 15,
        questions: [
          {
            id: "qm2",
            question: "According to Doob's Optional Stopping Theorem, under what conditions does the expected value of a Martingale at a stopping time T equal its initial expected value?",
            options: [
              "The stopping time T is bounded, or the process is uniformly integrable up to T",
              "Only when the step sizes are independent normal variables",
              "When the system lacks continuous path properties",
              "Always, without exception"
            ],
            correctIndex: 0,
            explanation: "The expected value matches if the stopping time T is almost surely bounded, or the martingale is uniformly integrable, or the increments are bounded."
          }
        ]
      },
      finalExam: {
        id: "f-mth-602",
        title: "Stochastic Calculus & Integral Theory",
        timeLimitMinutes: 20,
        questions: [
          {
            id: "qm3",
            question: "If X_t is a driftless Ito process defined by dX_t = sigma * dW_t, what is the correct representation of d(X_t^2) using Itô's Lemma?",
            options: [
              "d(X_t^2) = 2 * X_t * sigma * dW_t",
              "d(X_t^2) = 2 * X_t * sigma * dW_t + sigma^2 * dt",
              "d(X_t^2) = 2 * X_t * dt",
              "d(X_t^2) = sigma * dt"
            ],
            correctIndex: 1,
            explanation: "By Itô's Lemma, for f(x) = x^2, df = f'(x) dX_t + 1/2 * f''(x) (dX_t)^2. Since f'(x)=2x and f''(x)=2, and (dX_t)^2 = sigma^2 dt, we get df = 2 * X_t * sigma * dW_t + sigma^2 dt."
          }
        ]
      }
    }
  },
  {
    id: "eco-803",
    title: "Advanced Microeconomic Equilibrium Theory",
    department: "Economics & Finance",
    difficulty: Difficulty.Advanced,
    durationWeeks: 4,
    priceEUR: 2800,
    rating: 4.7,
    enrollmentsCount: 720,
    shortDescription: "A core graduate program investigating general equilibrium frameworks, Nash equilibria, Arrow-Debreu proofs, and mechanism design.",
    longDescription: "This rigorous academic course covers advanced topics in consumer optimization, mathematical welfare theorems, and strategic equilibrium concepts. We dissect the mathematical models behind economic structures, general multi-market allocations, and incomplete market frameworks.",
    learningOutcomes: [
      "Prove the existence of general equilibrium under standard Arrow-Debreu conditions.",
      "Solve competitive models involving incomplete information and asymmetric information bounds.",
      "Construct direct and indirect utility maximization systems with duality proofs.",
      "Design optimal auctions using mechanism design and the Revelation Principle."
    ],
    prerequisites: [
      "ECO-301: Intermediate Microeconomics",
      "MTH-201: Calculus of Several Variables"
    ],
    estimatedWorkloadHoursPerWeek: 14,
    hasCertificate: true,
    instructor: {
      id: "prof-stiglitz",
      name: "Dr. Arthur Vance",
      title: "Senior Professor of Mathematical Economics",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
      bio: "Dr. Arthur Vance has spent over three decades modeling financial equilibria. He received his PhD from the London School of Economics and sits on the editorial board of the Journal of Economic Theory.",
      department: "Economics"
    },
    reviews: [
      {
        id: "rev-4",
        studentName: "Amira El-Amin",
        rating: 4,
        comment: "The Arrow-Debreu mathematical proofs are outstanding. Highly theoretical, which is exactly why I enrolled.",
        date: "2026-05-10"
      }
    ],
    syllabus: [
      {
        week: 1,
        topic: "Consumer Preferences and Utility Maximization",
        description: "Axioms of utility. The Marshallian and Hicksian demand systems. Duality, Slutsky equation, and indirect utility mechanics.",
        lessons: [
          {
            id: "l-301",
            title: "Analytical Duality in Demand Systems",
            duration: "35m",
            type: "lecture_transcript",
            readTime: "18 min",
            content: "We contrast Marshallian demand (utility maximization subject to budget) and Hicksian demand (expenditure minimization subject to target utility). Proving Roy's Identity and Shephard's Lemma."
          }
        ],
        reading: {
          title: "Microeconomic Theory",
          author: "Andreu Mas-Colell et al.",
          pages: "pp. 17–45"
        }
      },
      {
        week: 2,
        topic: "General Equilibrium and the Arrow-Debreu Proofs",
        description: "The mathematical proof of Pareto efficiency and competitiveness. The First and Second Welfare Theorems.",
        lessons: [
          {
            id: "l-302",
            title: "Kakutanis Fixed Point Theorem and Equilibrium",
            duration: "40m",
            type: "case_study",
            readTime: "24 min",
            content: "How Kakutani's logical fixed points allow economists to guarantee the set of prices where supply matches demand across all markets is non-empty."
          }
        ],
        reading: {
          title: "Existence of an Equilibrium for a Competitive Economy",
          author: "Kenneth J. Arrow & Gerard Debreu",
          pages: "pp. 265–290"
        }
      },
      {
        week: 3,
        topic: "Asymmetric Information & Principal-Agent Models",
        description: "Moral hazard, adverse selection, signaling mechanics, and optimal screening contracts.",
        lessons: [
          {
            id: "l-303",
            title: "Spences Signaling and Higher Education Equilibria",
            duration: "30m",
            type: "lecture_transcript",
            readTime: "15 min",
            content: "How costly, non-productive indicators (like expensive education credentials) can resolve informational asymmetry in hiring models."
          }
        ],
        reading: {
          title: "Job Market Signaling",
          author: "Michael Spence",
          pages: "pp. 355–374"
        }
      },
      {
        week: 4,
        topic: "Mechanism Design and Auction Theory",
        description: "Social choice functions, the Revelation Principle, Vickrey-Clarke-Groves mechanisms, and optimal auction bounds.",
        lessons: [
          {
            id: "l-304",
            title: "The Revelation Principle Demystified",
            duration: "45m",
            type: "lecture_transcript",
            readTime: "22 min",
            content: "Any social allocation that can be stably resolved by any game configuration can also be stably resolved by a direct mechanism where agents reveal their true preferences."
          }
        ],
        reading: {
          title: "Economics and Consumer Behavior",
          author: "Angus Deaton & John Muellbauer",
          pages: "pp. 120–145"
        }
      }
    ],
    assessments: {
      quiz: {
        id: "q-eco-803",
        title: "Consumer Demand Optimization Quiz",
        timeLimitMinutes: 10,
        questions: [
          {
            id: "qe1",
            question: "The Slutsky Equation mathematically separates the change in quantity demanded for a price variation into what two distinct components?",
            options: [
              "The marginal utility and the elastic scale",
              "The substitution effect and the income effect",
              "The nominal asset price and the real wealth index",
              "The market aggregate supply and the local firm costs"
            ],
            correctIndex: 1,
            explanation: "The Slutsky equation decomposes price-changes into: dx_i/dp_j = dh_i/dp_j - x_j * dx_i/dw. The first term represents Hicksian substitution; the second represents Marshallian income effects."
          }
        ]
      },
      midterm: {
        id: "m-eco-803",
        title: "Arrow-Debreu General Equilibrium Assessment",
        timeLimitMinutes: 15,
        questions: [
          {
            id: "qe2",
            question: "Which of the following describes the core assertion of the First Fundamental Theorem of Welfare Economics?",
            options: [
              "Any Pareto efficient allocation can be stably supported as a competitive equilibrium given proper wealth redistribution",
              "Any competitive equilibrium is Pareto efficient, under complete markets and local non-satiated consumer utility",
              "Governments must regulate prices to prevent structural oligopolies",
              "Taxation on luxury assets is welfare neutral"
            ],
            correctIndex: 1,
            explanation: "The First welfare theorem states that under mild assumptions (including complete markets and non-satiated preferences), competitive market equilibria are Pareto optimal."
          }
        ]
      },
      finalExam: {
        id: "f-eco-803",
        title: "Stochastic Microeconomic Optimization Final",
        timeLimitMinutes: 20,
        questions: [
          {
            id: "qe3",
            question: "Why does the Vickrey-Clarke-Groves (VCG) mechanism implement truthful revelation of valuations as a dominant strategy?",
            options: [
              "Because it forces all bidders to pay their own bid plus safety premiums",
              "Because each agent's payment relies on the externality they impose on other agents rather than direct bid values, making bidding true values risk-free and optimal",
              "Because it strictly punishes non-linear valuations",
              "Because audits are integrated using random lottery sweeps"
            ],
            correctIndex: 1,
            explanation: "In VCG auctions, each bidder's fee is designed to match the marginal loss their presence inflicts on other bidders. This makes truthful bidding a dominant strategy."
          }
        ]
      }
    }
  },
  {
    id: "law-704",
    title: "International Commercial Treaty Arbitration",
    department: "Law & Jurisprudence",
    difficulty: Difficulty.Advanced,
    durationWeeks: 4,
    priceEUR: 3200,
    rating: 4.9,
    enrollmentsCount: 540,
    shortDescription: "An intensive study of bilateral investment treaties, ICSID tribunals, jurisdictional thresholds, and enforcement under the New York Convention.",
    longDescription: "Designed for advanced legal practitioners, this judicial program details the architecture of transnational investment disputes. We cover structural treaty legal mechanisms, procedural aspects of panel appointments, jurisdictional competence, and standard defense arguments.",
    learningOutcomes: [
      "Interpret jurisdictional thresholds under Bilateral Investment Treaties (BITs).",
      "Apply procedural mechanics of the New York Convention on Foreign Arbitral Awards.",
      "Formulate standard defense claims (e.g., Fair and Equitable Treatment breaches).",
      "Draft concise jurisdictional objections for state sovereign entities."
    ],
    prerequisites: [
      "LAW-401: Public International Law",
      "LAW-302: Transnational Contractual Doctrine"
    ],
    estimatedWorkloadHoursPerWeek: 12,
    hasCertificate: true,
    instructor: {
      id: "prof-steele",
      name: "Dr. Richard Steele, KC",
      title: "Senior Professor of Comparative Jurisprudence",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
      bio: "Dr. Richard Steele, KC, represents sovereigns in global investor-state panels. An international arbitrator with 25 years of tenure in treaty conflicts.",
      department: "Law"
    },
    reviews: [
      {
        id: "rev-5",
        studentName: "Sofia de Sousa",
        rating: 5,
        comment: "Excellent practical focus on ICSID Article 25. Extremely detailed cases. A masterful, non-diluted syllabus.",
        date: "2026-05-14"
      }
    ],
    syllabus: [
      {
        week: 1,
        topic: "Consent and ICSID Jurisdictional Boundaries",
        description: "ICSID Convention Article 25. Defining 'investment' under treaty frameworks and the Salini criteria.",
        lessons: [
          {
            id: "l-401",
            title: "The Salini Test: Defining a Legal Investment",
            duration: "30m",
            type: "lecture_transcript",
            readTime: "18 min",
            content: "To trigger ICSID jurisdiction, a capital project must generally show: substantial contribution, certain duration, risk, and a contribution to the host state's development."
          }
        ],
        reading: {
          title: "The ICSID Convention: A Commentary",
          author: "Christoph Schreuer",
          pages: "pp. 120–145"
        }
      },
      {
        week: 2,
        topic: "Bilateral Investment Treaties (BITs)",
        description: "Standard protections: Fair and Equitable Treatment (FET), Most-Favored-Nation (MFN) clauses, expropriations, and umbrella structures.",
        lessons: [
          {
            id: "l-402",
            title: "Fair and Equitable Treatment (FET) Thresholds",
            duration: "35m",
            type: "case_study",
            readTime: "20 min",
            content: "How courts define stable regulatory expectations under FET, avoiding national bias while preserving state sovereignty to legislate for public welfare."
          }
        ],
        reading: {
          title: "Bilateral Investment Treaties",
          author: "Rudolf Dolzer & Christoph Schreuer",
          pages: "pp. 92–115"
        }
      },
      {
        week: 3,
        topic: "The New York Convention Core Exceptions",
        description: "Enforcing arbitral awards under Article V. Proving procedural corruption, public policy exceptions, or excessive scope of authority.",
        lessons: [
          {
            id: "l-403",
            title: "Article V Exceptions: The Narrow Window",
            duration: "40m",
            type: "lecture_transcript",
            readTime: "22 min",
            content: "Exploring the narrow scope courts globally use to refuse enforcement under Article V of the 1958 New York Convention."
          }
        ],
        reading: {
          title: "A Guide to the NY Convention",
          author: "Albert Jan van den Berg",
          pages: "pp. 200–225"
        }
      },
      {
        week: 4,
        topic: "Mock Dispute Execution",
        description: "Synthesizing case records, compiling sovereign jurisdictional arguments, and studying legal defense precedents.",
        lessons: [
          {
            id: "l-404",
            title: "Drafting the Statement of Claim and Objections",
            duration: "45m",
            type: "case_study",
            readTime: "25 min",
            content: "Review of high-profile investment claims. Dr. Steele reviews how to properly construct sovereignty objections, detailing real-world outcomes from arbitral grids."
          }
        ],
        reading: {
          title: "Redfern and Hunter on International Arbitration",
          author: "Nigel Blackaby et al.",
          pages: "pp. 310–335"
        }
      }
    ],
    assessments: {
      quiz: {
        id: "q-law-704",
        title: "Salini Test Jurisdictional Quiz",
        timeLimitMinutes: 10,
        questions: [
          {
            id: "ql1",
            question: "Under ICSID Convention Article 25, which of the following represents the consensus core elements of the 'Salini Test'?",
            options: [
              "Local registry, corporate tax clearance, and a minimum of 100 local workers",
              "Contribution of assets, certain duration of performance, assumption of commercial risk, and contribution to host state development",
              "Bilateral diplomatic exchange, trade delegation visits, and sovereign currency guarantees",
              "Sovereign immunity waiver, and explicit registration under GATT treaty appendices"
            ],
            correctIndex: 1,
            explanation: "The Salini criteria are standard indicators used by ICSID tribunals to confirm if an enterprise qualifies as a physical 'investment' under ICSID Article 25."
          }
        ]
      },
      midterm: {
        id: "m-law-704",
        title: "Bilateral Treaty Protections Midterm",
        timeLimitMinutes: 15,
        questions: [
          {
            id: "ql2",
            question: "How operates an 'Umbrella Clause' inside a Bilateral Investment Treaty?",
            options: [
              "It shields the investor from all municipal tax liabilities indefinitely",
              "It elevates local contractual breaches by the host state into treaty violations, bringing them under the arbitral panel's jurisdiction",
              "It aggregates all trade protocols with neighbor countries into a single regional trade group",
              "It covers natural disaster liabilities using sovereign funds"
            ],
            correctIndex: 1,
            explanation: "An umbrella clause adds contractual commitments directly under BIT coverage, making contract breaches structural treaty claims."
          }
        ]
      },
      finalExam: {
        id: "f-law-704",
        title: "New York Convention Article V Exam",
        timeLimitMinutes: 20,
        questions: [
          {
            id: "ql3",
            question: "Under Article V(2)(b) of the 1958 New York Convention, a court may refuse to enforce an arbitral reward if:",
            options: [
              "The arbitrator used a different valuation methodology than the domestic court preferred",
              "The arbitral panel has even numbers of members",
              "The recognition or enforcement of the award would be contrary to the public policy of that host country",
              "The state sovereign entity files an appeal in local appellate jurisdictions"
            ],
            correctIndex: 2,
            explanation: "Article V(2)(b) allows domestic courts to refuse enforcement of foreign awards if they violate the fundamental 'public policy' of the enforcing sovereign jurisdiction."
          }
        ]
      }
    }
  },
  {
    id: "arc-605",
    title: "Symmetry, Proportion, and Classical Architecture",
    department: "Architecture & Structural Design",
    difficulty: Difficulty.Intermediate,
    durationWeeks: 4,
    priceEUR: 1600,
    rating: 4.8,
    enrollmentsCount: 420,
    shortDescription: "A geometric and structural exploration of standard classical design rules, focusing on Vitruvian paradigms, Italian Renaissance facades, and modern mathematical proportions.",
    longDescription: "Understanding architecture through classical metrics. This intermediate academic course investigates structural symmetry and scale calculations. We examine Vitruvian principles, Renaissance masters (Palladio, Alberti), and mathematically analytical grids in classicism.",
    learningOutcomes: [
      "Calculate geometric layout schedules based on classical Orders and Vitruvian ratios.",
      "Analyze structural facades of structural historical churches using golden ratio partitions.",
      "Implement design principles tracking modular tension structures.",
      "Develop high-fidelity orthographic layouts demonstrating classical proportions."
    ],
    prerequisites: [
      "ARC-201: Introduction to Spatial Form",
      "MTH-102: Analytical Trigonometry and Form"
    ],
    estimatedWorkloadHoursPerWeek: 10,
    hasCertificate: true,
    instructor: {
      id: "prof-rossi",
      name: "Dr. Stefano Rossi",
      title: "Tenured Professor of Classical Architectural Geometry",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
      bio: "Dr. Stefano Rossi obtained his Doctor of Architecture from Sapienza Università di Roma. His research tracks the geometric relationships in Renaissance facades.",
      department: "Architecture"
    },
    reviews: [
      {
        id: "rev-6",
        studentName: "Isabella Moretti",
        rating: 5,
        comment: "Exquisite lectures. The integration of trigonometry with marble architectural forms is beautiful.",
        date: "2026-04-18"
      }
    ],
    syllabus: [
      {
        week: 1,
        topic: "The Vitruvian Triad and Greek Orders",
        description: "Firmitas, Utilitas, and Venustas. Defining structural column geometry in Doric, Ionic, and Corinthian systems.",
        lessons: [
          {
            id: "l-501",
            title: "Column Mechanics and Tectonic Proportions",
            duration: "25m",
            type: "lecture_transcript",
            readTime: "12 min",
            content: "Explore the structural logic behind ancient proportions. Column diameters dictate base offsets, architrave depths, and triglyph patterns across classical temple facades."
          }
        ],
        reading: {
          title: "Ten Books on Architecture",
          author: "Vitruvius",
          pages: "pp. 15–40"
        }
      },
      {
        week: 2,
        topic: "Alberti, Palladio and the Golden Ratio",
        description: "Geometrical analyses of 15th-century Italian villas. Symmetry arrays and musical ratio coordinates.",
        lessons: [
          {
            id: "l-502",
            title: "Palladian Villas: Harmonic Floorplan Ratios",
            duration: "30m",
            type: "case_study",
            readTime: "15 min",
            content: "How Andrea Palladio utilized musical chord structures (1:2, 2:3, 3:4) to design floorplans with integrated spatial harmony."
          }
        ],
        reading: {
          title: "The Four Books of Architecture",
          author: "Andrea Palladio",
          pages: "pp. 55–80"
        }
      },
      {
        week: 3,
        topic: "Enclosure, Mass, and Void Ratios",
        description: "Calculating mass-to-void metrics on classical facades. Rhythms of fenestrations and pilasters.",
        lessons: [
          {
            id: "l-503",
            title: "Typologies of Classicist Fenestration Layouts",
            duration: "35m",
            type: "lecture_transcript",
            readTime: "16 min",
            content: "Mathematical treatment of shadows, projections, and structural recesses to establish depth and elegance on stonework structures."
          }
        ],
        reading: {
          title: "Architectural Principles in the Age of Humanism",
          author: "Rudolf Wittkower",
          pages: "pp. 101–125"
        }
      },
      {
        week: 4,
        topic: "Modern Classical Transitions",
        description: "Analyzing the transition of symmetric geometries into neoclassical and modern municipal civic spaces.",
        lessons: [
          {
            id: "l-504",
            title: "Neoclassicism and Municipal Power Projections",
            duration: "40m",
            type: "lecture_transcript",
            readTime: "20 min",
            content: "Why public supreme architectural bodies across history preferred strict symmetrical frameworks, and how geometry creates authority."
          }
        ],
        reading: {
          title: "The Classical Language of Architecture",
          author: "John Summerson",
          pages: "pp. 40–62"
        }
      }
    ],
    assessments: {
      quiz: {
        id: "q-arc-605",
        title: "Classical Column Orders Quiz",
        timeLimitMinutes: 10,
        questions: [
          {
            id: "qa1",
            question: "Which column order features a complex capital incorporating both acanthus leaves and volutes?",
            options: [
              "The Doric order",
              "The Tuscan order",
              "The Composite/Corinthian style",
              "The Modernist Pillar"
            ],
            correctIndex: 2,
            explanation: "The Corinthian and subsequent Composite orders utilize detailed acanthus leaf carvings, combined sometimes with Ionic volutes (scrolls), representing natural growth patterns."
          }
        ]
      },
      midterm: {
        id: "m-arc-605",
        title: "Harmonic Proportions Assessment",
        timeLimitMinutes: 15,
        questions: [
          {
            id: "qa2",
            question: "How did Leon Battista Alberti design spatial room transitions in classicist layouts?",
            options: [
              "By using random freeform curves to simulate natural rivers",
              "By applying harmonic musical proportions, translating intervals of thirds, fifths, and octaves into dimensional ratios",
              "By standardizing all rooms to match 10x10 squares",
              "By calculating structural thermal transfers"
            ],
            correctIndex: 1,
            explanation: "Alberti and Renaissance architects believed that proportions that create pleasant musical harmonies also produce visual spatial harmony when built as spatial ratios."
          }
        ]
      },
      finalExam: {
        id: "f-arc-605",
        title: "Symmetry Facade Calculus Final",
        timeLimitMinutes: 20,
        questions: [
          {
            id: "qa3",
            question: "Vitruvius' parameter 'Venustas' primarily tracks which qualitative value of a structure?",
            options: [
              "Its load durability and material safety margins",
              "Its practical structural utility and space efficiency",
              "Its aesthetic beauty, generated through proportion, symmetry, and harmonic scaling",
              "Its cost economics and ease of assembly"
            ],
            correctIndex: 2,
            explanation: "The Vitruvian triad consists of 'Firmitas' (strength), 'Utilitas' (utility), and 'Venustas' (beauty/aesthetic proportion)."
          }
        ]
      }
    }
  },
  {
    id: "med-901",
    title: "Molecular Oncology and Therapeutic Paradigms",
    department: "Medicine & Clinical Science",
    difficulty: Difficulty.Advanced,
    durationWeeks: 4,
    priceEUR: 4800,
    rating: 4.9,
    enrollmentsCount: 610,
    shortDescription: "A clinical and molecular analysis of cell mutations, signaling pathways, immunological responses, and targeted monoclonal antibody therapeutics.",
    longDescription: "Intended for medical practitioners and clinical researchers, this course explores the clinical pathways underlying oncogenesis. We analyze cellular mutations, tyrosine kinase inhibitors, checkpoint blockades, and car-T setups, insisting on strict biochem tracking.",
    learningOutcomes: [
      "Map mutational cascades in MAP-kinase and PI3K/Akt intracellular grids.",
      "Calculate pharmacodynamic thresholds for targeted antibody interventions.",
      "Apply immunology protocols to design custom immune checkpoint blockades.",
      "Formulate patient drug-resistance risk parameters from genomic profiles."
    ],
    prerequisites: [
      "MED-301: Cellular Biochemistry",
      "MED-402: Clinical Genetics and Pathology"
    ],
    estimatedWorkloadHoursPerWeek: 20,
    hasCertificate: true,
    instructor: {
      id: "prof-sinclair",
      name: "Dr. Evelyn Sinclair, MD",
      title: "Director of Molecular Oncology Therapeutics",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200",
      bio: "Dr. Evelyn Sinclair, MD, PhD, is a clinical oncologist researching epigenetic modifications. Over 80 published studies in cell mutations and cancer pharmacology.",
      department: "Medicine"
    },
    reviews: [
      {
        id: "rev-7",
        studentName: "Dr. Julian Park, MD",
        rating: 5,
        comment: "The lectures on PD-L1 check blockades are incredibly accurate. Must-enroll for practicing medical fellows.",
        date: "2026-05-01"
      }
    ],
    syllabus: [
      {
        week: 1,
        topic: "Signal Cascades and Oncogenes",
        description: "The Hallmarks of Cancer. EGFR pathways, G-protein mutations, and nuclear replication checkpoints.",
        lessons: [
          {
            id: "l-601",
            title: "EGFR Mutation and Tyrosine Kinase Activation",
            duration: "35m",
            type: "lecture_transcript",
            readTime: "18 min",
            content: "Investigate how mutated EGFR leads to constitutive signaling in lung adenocarcinomas, forcing continuous division signaling without ligand attachment."
          }
        ],
        reading: {
          title: "The Hallmarks of Cancer",
          author: "Douglas Hanahan & Robert A. Weinberg",
          pages: "pp. 57–88"
        }
      },
      {
        week: 2,
        topic: "Tumor Suppressor Deficiencies",
        description: "The p53 network, Rb pathways, and DNA mismatch repair loss landscapes.",
        lessons: [
          {
            id: "l-602",
            title: "p53-Induced Apoptotic Execution Invariants",
            duration: "30m",
            type: "case_study",
            readTime: "16 min",
            content: "How p53 detects double-strand DNA damage, halts the cell cycle via p21, and executes apoptosis via Bax activation if repairs fail."
          }
        ],
        reading: {
          title: "The p53 Tumor Suppressor",
          author: "Arnold J. Levine",
          pages: "pp. 120–135"
        }
      },
      {
        week: 3,
        topic: "Cancer Immunology and Checkpoints",
        description: "T-cell activation dynamics. Exploring PD-1/PD-L1 and CTLA-4 receptor interactions in tumor microenvironments.",
        lessons: [
          {
            id: "l-603",
            title: "CTLA-4 vs. CD28 Co-Stimulatory Competitions",
            duration: "40m",
            type: "lecture_transcript",
            readTime: "22 min",
            content: "We contrast CD28 signals that activate T-cells with CTLA-4 structures that dampen immune responses to preserve cell safety."
          }
        ],
        reading: {
          title: "Cancer Immunotherapy Principles",
          author: "Thomas F. Gajewski",
          pages: "pp. 410–435"
        }
      },
      {
        week: 4,
        topic: "Targeted Pharmacotherapy & Resistance",
        description: "Small-molecule drug constraints, monoclonal antibody design, and secondary mutation-induced resistance.",
        lessons: [
          {
            id: "l-604",
            title: "T790M Mutations and Third-Generation TKI Designs",
            duration: "45m",
            type: "case_study",
            readTime: "24 min",
            content: "Analysis of how therapeutic selective pressure results in secondary gatekeeper mutations in cancer cells, necessitating covalent-inhibitor upgrades."
          }
        ],
        reading: {
          title: "Molecular Biology of the Cell",
          author: "Bruce Alberts et al.",
          pages: "pp. 950–982"
        }
      }
    ],
    assessments: {
      quiz: {
        id: "q-med-901",
        title: "Oncogenic Signaling Pathways Quiz",
        timeLimitMinutes: 10,
        questions: [
          {
            id: "qmd1",
            question: "Which of the following describes the mechanism of Tyrosine Kinase active-site inhibitors?",
            options: [
              "They degrade cytoplasmic ribozymes",
              "They competitively bind to the ATP-binding pocket of the kinase, preventing self-phosphorylation and downstream cascades",
              "They actively rewrite somatic nuclear DNA sequences",
              "They generate toxic hydrogen peroxide inside the mitochondria"
            ],
            correctIndex: 1,
            explanation: "TKIs target the intracellular ATP-binding domain of the selected kinase, locking the enzyme in an inactive conformation and silencing signal transcripts."
          }
        ]
      },
      midterm: {
        id: "m-med-901",
        title: "Tumor Suppression and p53 Function",
        timeLimitMinutes: 15,
        questions: [
          {
            id: "qmd2",
            question: "How does MDM2 regulate the active levels of p53 in healthy eukaryotic cells?",
            options: [
              "By translating p53 into mitochondrial structural membranes",
              "By acting as an E3 ubiquitin ligase that targets p53 for proteasomal degradation, keeping levels low until damage signals occur",
              "By phosphorylating p53's nuclear-import sequences",
              "By blocking the physical translation of TP53 mRNA"
            ],
            correctIndex: 1,
            explanation: "MDM2 binds to p53, promoting its polyubiquitination and subsequent degradation in proteasomes. Cell stress disrupts this bond, stabilizing p53 levels."
          }
        ]
      },
      finalExam: {
        id: "f-med-901",
        title: "Clinical Checkpoint Blockade Final",
        timeLimitMinutes: 20,
        questions: [
          {
            id: "qmd3",
            question: "What is the primary action of anti-PD-1 monoclonal antibodies in clinical oncology?",
            options: [
              "They activate toxic cell lysis via complement cascades",
              "They physically block the inhibitory engagement of PD-1 with PD-L1, restoring antitumor T-cell cytotoxicity",
              "They suppress the replication of regulatory T-cells in bone tissues",
              "They reduce global white blood counts to mitigate swelling"
            ],
            correctIndex: 1,
            explanation: "By blocking PD-1/PD-L1 binding, these therapeutics rescue exhausted cytotoxic T-lymphocytes from tumor-induced silencing, allowing clinical target clearance."
          }
        ]
      }
    }
  },
  {
    id: "phl-501",
    title: "Epistemological Foundations of Objective Reality",
    department: "Philosophy & Intellectual History",
    difficulty: Difficulty.Introductory,
    durationWeeks: 4,
    priceEUR: 800,
    rating: 4.8,
    enrollmentsCount: 310,
    shortDescription: "A review of foundational skepticism, Cartesian doubt, Kantian Transcendental Idealism, and modern logical positivism.",
    longDescription: "How do we claim access to objective truths? This introductory course interrogates the limits of human knowledge. Students will read classics in logic, investigating the gaps between sensory perceptions, linguistic logic constructs, and external reality models.",
    learningOutcomes: [
      "Deconstruct Cartesian skepticism arguments from first logical principles.",
      "Analyze the synthetic-a-priori dichotomy under Kantian Transcendental Idealism.",
      "Contrast empirical verification models under Logical Positivism with Popperian falsifiability.",
      "Formulate precise epistemological positions on the realism/anti-realism debate."
    ],
    prerequisites: [
      "Comfort reading complex primary source philosophical treatises"
    ],
    estimatedWorkloadHoursPerWeek: 8,
    hasCertificate: true,
    instructor: {
      id: "prof-hart",
      name: "Dr. Nicholas Hart",
      title: "Chair of Metaphysical Philosophy",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
      bio: "Dr. Nicholas Hart is a scholar of Continental Metaphysics. He completed his postgraduate academic tenure at Oxford. Author of 'The Shadows of Reason'.",
      department: "Philosophy"
    },
    reviews: [
      {
        id: "rev-8",
        studentName: "Jonathan Wright",
        rating: 4,
        comment: "Extremely clean arguments. Reading Kant's Prolegomena was tough, but Dr. Hart's outlines make it incredibly clear.",
        date: "2026-02-15"
      }
    ],
    syllabus: [
      {
        week: 1,
        topic: "Cartesian Doubt and Foundational Certainty",
        description: "The method of doubt, Cogito Ergo Sum, and the reconstruction of external reality under rationalism.",
        lessons: [
          {
            id: "l-701",
            title: "Descartes' Dream Scenario: Challenging Sensation",
            duration: "25m",
            type: "lecture_transcript",
            readTime: "12 min",
            content: "Descartes asks: If dreams feel indistinguishable from wakeful states, what guarantees that our immediate surroundings are not sensory illusions? We outline Cartesian rationalism."
          }
        ],
        reading: {
          title: "Meditations on First Philosophy",
          author: "René Descartes",
          pages: "pp. 12–28"
        }
      },
      {
        week: 2,
        topic: "Hume's Radical empiricism and the Problem of Induction",
        description: "Impressions vs. ideas, the logical critique of cause and effect, and why induction cannot be proven without circular arguments.",
        lessons: [
          {
            id: "l-702",
            title: "Humes Billiard Balls: Causation as Habit",
            duration: "30m",
            type: "case_study",
            readTime: "15 min",
            content: "We never observe physical causation, only local constant conjunctions. If ball A hits B, we see motion, not the secret force linking them."
          }
        ],
        reading: {
          title: "An Enquiry Concerning Human Understanding",
          author: "David Hume",
          pages: "pp. 35–58"
        }
      },
      {
        week: 3,
        topic: "Kantian Synthesis and Cosmic Idealism",
        description: "Transcendental structures of space and time. Proving space and time are properties of our perception engines, not external shells.",
        lessons: [
          {
            id: "l-703",
            title: "The Noumenal vs. the Phenomenal Divide",
            duration: "35m",
            type: "lecture_transcript",
            readTime: "18 min",
            content: "We can only know things as they appear to us (phenomena), never things as they exist in themselves (noumena). Kant's profound Copernican turn."
          }
        ],
        reading: {
          title: "Critique of Pure Reason",
          author: "Immanuel Kant",
          pages: "pp. 80–105"
        }
      },
      {
        week: 4,
        topic: "Logical Positivism, Falsification and Beyond",
        description: "The Vienna Circle, AJ Ayer's verification principle, Popper's crucial leap of falsifiability, and Quine's dogmas.",
        lessons: [
          {
            id: "l-704",
            title: "Poppers Criterion: Falsification as Scientific Truth Finder",
            duration: "40m",
            type: "lecture_transcript",
            readTime: "20 min",
            content: "An idea is only scientifically useful if we can imagine an experiment that proves it false. Why verification can be dangerously pseudo-scientific."
          }
        ],
        reading: {
          title: "Conjectures and Refutations",
          author: "Karl Popper",
          pages: "pp. 33–59"
        }
      }
    ],
    assessments: {
      quiz: {
        id: "q-phl-501",
        title: "Cartesian Skepticism Quiz",
        timeLimitMinutes: 10,
        questions: [
          {
            id: "qph1",
            question: "Why does René Descartes claim 'I am, I exist' is immune to the deception of an all-powerful, malicious demon?",
            options: [
              "Because the scriptures guarantee human safety",
              "Because even to be deceived, there must be a subject undergoing the deception, confirming active thought exists",
              "Because physical sensations are verified by solid calculations",
              "Because other people see him"
            ],
            correctIndex: 1,
            explanation: "Descartes proves that even if a demon is actively deconstructing his beliefs, the action of deconstructing/doubting proves the existence of the dynamic self performing the doubt."
          }
        ]
      },
      midterm: {
        id: "m-phl-501",
        title: "Humean Induction Assessment",
        timeLimitMinutes: 15,
        questions: [
          {
            id: "qph2",
            question: "According to David Hume, why which of the following is true about inductive arguments?",
            options: [
              "They are mathematically certain under calculus conditions",
              "They cannot be proven without circular reasoning, relying on the unprovable assumption that the future must mimic the past",
              "They represent direct sensory impressions of cause forces",
              "They are the only valid foundation for legal law"
            ],
            correctIndex: 1,
            explanation: "Hume points out that we cannot prove the uniformity of nature using induction (as that assumes uniformity), nor using deduction (which does not permit contingent extrapolations)."
          }
        ]
      },
      finalExam: {
        id: "f-phl-501",
        title: "Epistemological Synthesis Final",
        timeLimitMinutes: 20,
        questions: [
          {
            id: "qph3",
            question: "What is the critical distinction between AJ Ayer's Logical Positivism and Karl Popper's Critical Rationalism?",
            options: [
              "Ayer emphasizes empirical verification of meaning, while Popper insists scientific theories must be falsifiable",
              "Ayer believes in Cartesian certainty; Popper believes in divine revelation",
              "Popper favors subjective poetry; Ayer dismisses economics",
              "They share the exact same view on analytical constructs"
            ],
            correctIndex: 0,
            explanation: "Logical positivists claimed meaningful statements must be empirically verifiable. Popper rejected this, stating verification is impossible and that scientific propositions must be falsifiable instead."
          }
        ]
      }
    }
  },
  {
    id: "sec-702",
    title: "Cryptographic Engineering and Network Security",
    department: "Computer Science & Engineering",
    difficulty: Difficulty.Rigorous,
    durationWeeks: 4,
    priceEUR: 2600,
    rating: 4.9,
    enrollmentsCount: 1100,
    shortDescription: "A deep dive into RSA, Elliptic Curve Cryptography (ECC), zero-knowledge proofs, and practical key exchange structures.",
    longDescription: "Understanding active cryptosystems. This rigorous postgraduate syllabus requires discrete logic and algebra competencies. We construct practical cipher operations, proving algebraic security guarantees while building modern key networks.",
    learningOutcomes: [
      "Formulate formal proofs for RSA modular exponentiations and ECC bindings.",
      "Solve private key derivations under public network interception fields.",
      "Construct zero-knowledge verification systems (ZKPs) for decentralized systems.",
      "Compare post-quantum lattice geometries against current asymmetric structures."
    ],
    prerequisites: [
      "CS-102: Algorithms and Complexity",
      "MTH-204: Number Theory and Ring Algebra"
    ],
    estimatedWorkloadHoursPerWeek: 16,
    hasCertificate: true,
    instructor: {
      id: "prof-keller",
      name: "Dr. Marcus Keller",
      title: "Senior Cybersecurity Lead & Cryptographer",
      avatar: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=200",
      bio: "Dr. Marcus Keller is a systems cryptanalyst with a PhD from MIT. His primary patents involve adaptive lattice exchange structures for military networks.",
      department: "Computer Science"
    },
    reviews: [
      {
        id: "rev-9",
        studentName: "Amelia Dupont",
        rating: 5,
        comment: "Excellent practical security setups. Proving the ECC point doubling mechanics was highly educational.",
        date: "2026-04-05"
      }
    ],
    syllabus: [
      {
        week: 1,
        topic: "Modular Math and Symmetric Ciphers",
        description: "Euclidean algorithm, Euler's totient function, Chinese Remainder Theorem, AES design, and block modes.",
        lessons: [
          {
            id: "l-801",
            title: "Euclidean Greatest Common Divisor Calculations",
            duration: "30m",
            type: "lecture_transcript",
            readTime: "15 min",
            content: "Understand modular inverses. We prove how the extended Euclidean algorithm locates integer coordinates x and y such that ax + by = gcd(a,b), generating private modular decryption key keys."
          }
        ],
        reading: {
          title: "Applied Cryptography",
          author: "Bruce Schneier",
          pages: "pp. 235–258"
        }
      },
      {
        week: 2,
        topic: "Asymmetric Systems: RSA and Diffie-Hellman",
        description: "Prime generation, trapdoor functions, modular exponentiation, DH key exchange challenges, and man-in-the-middle mitigations.",
        lessons: [
          {
            id: "l-802",
            title: "The Computational Complexity of Prime Factorizations",
            duration: "35m",
            type: "case_study",
            readTime: "18 min",
            content: "What forms the trapdoor of RSA? We map why multiplying prime numbers runs instantly, while factoring large RSA products requires centuries of calculations."
          }
        ],
        reading: {
          title: "A Method for Obtaining Digital Signatures",
          author: "R. Rivest, A. Shamir & L. Adleman",
          pages: "pp. 120–126"
        }
      },
      {
        week: 3,
        topic: "Elliptic Curve Cryptography (ECC)",
        description: "Weierstrass elliptic coordinates, point addition, point doubling operations, ECDH exchanges, and ECDSA signature creation.",
        lessons: [
          {
            id: "l-803",
            title: "ECC Geometric Group Operations Proofs",
            duration: "40m",
            type: "lecture_transcript",
            readTime: "22 min",
            content: "By defining a group operation on a cubic curve over finite fields, ECC achieves identical security parameters to RSA with small keys."
          }
        ],
        reading: {
          title: "Guide to Elliptic Curve Cryptography",
          author: "Darrel Hankerson et al.",
          pages: "pp. 75–98"
        }
      },
      {
        week: 4,
        topic: "Zero-Knowledge Protocols and Lattice Security Foundations",
        description: "Interactive zero-knowledge proofs (Fiat-Shamir heuristics), and introduction to fully homomorphic cryptosystems.",
        lessons: [
          {
            id: "l-804",
            title: "Zero Knowledge Proofs and Cave Analogy Proofs",
            duration: "45m",
            type: "case_study",
            readTime: "25 min",
            content: "Investigate how an agent can verify knowledge of a secret without sharing the secret. Dr. Keller charts how this underpins privacy structures."
          }
        ],
        reading: {
          title: "The Knowledge Complexity of Interactive Proof Systems",
          author: "S. Goldwasser, S. Micali & C. Rackoff",
          pages: "pp. 86–105"
        }
      }
    ],
    assessments: {
      quiz: {
        id: "q-sec-702",
        title: "Modular Inverses Quiz",
        timeLimitMinutes: 10,
        questions: [
          {
            id: "qsc1",
            question: "Under modular arithmetic modulo 11, what is the multiplicative inverse of the prime integer 3?",
            options: [
              "3",
              "4",
              "7",
              "9"
            ],
            correctIndex: 1,
            explanation: "Since (3 * 4) mod 11 = 12 mod 11 = 1, then 4 is the multiplicative inverse of 3 modulo 11."
          }
        ]
      },
      midterm: {
        id: "m-sec-702",
        title: "RSA Trapdoor Mechanics",
        timeLimitMinutes: 15,
        questions: [
          {
            id: "qsc2",
            question: "In the RSA encryption scheme, what represents the critical 'trapdoor' mathematical property?",
            options: [
              "The speed of network transmissions",
              "The absolute physical difficulty of counting odd vectors",
              "Euler's totient function phi(N), which requires prime factor information to compute efficiently",
              "The physical safety of absolute master server keys"
            ],
            correctIndex: 2,
            explanation: "While anyone can encrypt using the public exponent and N, calculating the modular decryption exponent d requires knowing phi(N), which requires the prime factors p and q."
          }
        ]
      },
      finalExam: {
        id: "f-sec-702",
        title: "Elliptic Algebraic Geometry Exam",
        timeLimitMinutes: 20,
        questions: [
          {
            id: "qsc3",
            question: "Why are Elliptic Curve Cryptosystems increasingly preferred over standard RSA in server architectures?",
            options: [
              "They do not rely on modular arithmetic systems",
              "They offer comparable security properties to RSA with exponentially smaller key sizes (e.g., 256-bit ECC matches 3072-bit RSA), reducing CPU limits",
              "They prevent physical network connection snooping entirely",
              "They do not require certificates are compiled"
            ],
            correctIndex: 1,
            explanation: "ECC offers high algebraic complexity, enabling short keys. This means less data transferred and faster cryptographic computations."
          }
        ]
      }
    }
  },
  {
    id: "sci-505",
    title: "Thermodynamics and Quantum Kinematics",
    department: "Physics & Chemistry",
    difficulty: Difficulty.Advanced,
    durationWeeks: 4,
    priceEUR: 2100,
    rating: 4.8,
    enrollmentsCount: 380,
    shortDescription: "A rigor-bound investigation into statistical mechanics, wave-particle dualities, Schrödinger equation proofs, and thermal interactions.",
    longDescription: "An advanced study of physical nature. This course tracks quantum mechanical transitions, statistical thermodynamics, and atomic integrations, insisting on rigorous physical proofs.",
    learningOutcomes: [
      "Prove eigenstates configurations of the 1D Schrödinger boundary.",
      "Calculate entropy coefficients under Bose-Einstein and Fermi-Dirac statistics.",
      "Resolve exact quantum spin-state matrices under magnetic pressures.",
      "Formulate thermal transition schedules in gaseous matrix reactors."
    ],
    prerequisites: [
      "MTH-301: Differential Equations",
      "SCI-202: General Quantum Physics"
    ],
    estimatedWorkloadHoursPerWeek: 15,
    hasCertificate: true,
    instructor: {
      id: "prof-clarke",
      name: "Dr. Rachel Clarke",
      title: "Senior Scholar of Theoretical Chemistry",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
      bio: "Dr. Rachel Clarke holds a chair in Chemical Physics at Cambridge. Her focus is structural simulation of multi-fermion geometries. 2024 Nobel Laureate nominee.",
      department: "Physics"
    },
    reviews: [
      {
        id: "rev-10",
        studentName: "Maximilian Schulz",
        rating: 5,
        comment: "Excellent statistical mechanics explanations. Very rigorous, and very satisfying.",
        date: "2026-05-25"
      }
    ],
    syllabus: [
      {
        week: 1,
        topic: "Statistical mechanics and Entropy Calculations",
        description: "The microcanonical ensemble, partition functions, and Gibbs free energy differentials.",
        lessons: [
          {
            id: "l-901",
            title: "Deriving the Maxwell-Boltzmann Distribution",
            duration: "30m",
            type: "lecture_transcript",
            readTime: "15 min",
            content: "Using Lagrange multipliers to locate the state distribution that maximizes thermodynamic entropy under system energy constraints."
          }
        ],
        reading: {
          title: "Statistical Mechanics",
          author: "Kerson Huang",
          pages: "pp. 80–112"
        }
      },
      {
        week: 2,
        topic: "The Schrodinger Wave Mechanics",
        description: "Eigenvalues, 1D infinity potential wells, and proving wave function probability densities.",
        lessons: [
          {
            id: "l-902",
            title: "The Wave Function and Born Probability Rule",
            duration: "35m",
            type: "case_study",
            readTime: "18 min",
            content: "We prove why the square of the absolute physical wave amplitude represents the exact local probability density of finding a particle in space."
          }
        ],
        reading: {
          title: "Introduction to Quantum Mechanics",
          author: "David J. Griffiths",
          pages: "pp. 1–25"
        }
      },
      {
        week: 3,
        topic: "Fermions, Bosons and Statistical Models",
        description: "Symmetry requirements, Pauli exclusions, Fermi-Dirac gas lattices, and Bose-Einstein condensation phenomena.",
        lessons: [
          {
            id: "l-903",
            title: "Pauli Exclusions and Atomic Shell Formulas",
            duration: "40m",
            type: "lecture_transcript",
            readTime: "20 min",
            content: "How anti-symmetric wave functions force state exclusions, driving chemical bonds and stability behaviors."
          }
        ],
        reading: {
          title: "Quantum Physics",
          author: "Stephen Gasiorowicz",
          pages: "pp. 145–168"
        }
      },
      {
        week: 4,
        topic: "Thermal Dynamics calculations in Gas Reactors",
        description: "Synthesizing partition laws, calculating micro-state limits, and analyzing chemical reaction speeds.",
        lessons: [
          {
            id: "l-904",
            title: "Clausius-Clapeyron Phase Transition Derivatives",
            duration: "45m",
            type: "case_study",
            readTime: "24 min",
            content: "Calculations of latent heat and slope angles during transition phases. Proving that chemical potential matches across interfaces."
          }
        ],
        reading: {
          title: "Thermal Physics",
          author: "Charles Kittel & Herbert Kroemer",
          pages: "pp. 200–235"
        }
      }
    ],
    assessments: {
      quiz: {
        id: "q-sci-505",
        title: "Entropy Partition Quiz",
        timeLimitMinutes: 10,
        questions: [
          {
            id: "qsz1",
            question: "For a system partition function Z, how is the average internal system energy U mathematically calculated?",
            options: [
              "U = d(ln Z)/d(1/kT)",
              "U = k * T * ln Z",
              "U = dZ/dT",
              "U = Z^2 * e^(-E/kT)"
            ],
            correctIndex: 0,
            explanation: "The internal energy U is related to the partition function by the derivative: U = - d(ln Z)/d(beta), where beta = 1/kT."
          }
        ]
      },
      midterm: {
        id: "m-sci-505",
        title: "Wave Mechanics Midterm",
        timeLimitMinutes: 15,
        questions: [
          {
            id: "qsz2",
            question: "What does the normalization of a particle's physical wave function mathematically guarantee?",
            options: [
              "The wave frequency never shifts",
              "The total integration of its squared wave probability across all space must equal exactly 1, representing absolute existence",
              "The particle possesses zero spin coefficients",
              "The energy remains perfectly static"
            ],
            correctIndex: 1,
            explanation: "Since the particle must exist somewhere in the universe, the integral of |psi|^2 dx over all space must equal 1."
          }
        ]
      },
      finalExam: {
        id: "f-sci-505",
        title: "Micro-State Thermodynamic Final",
        timeLimitMinutes: 20,
        questions: [
          {
            id: "qsz3",
            question: "Under Fermi-Dirac statistics, what happens to state occupancy levels when temperature approaches absolute zero?",
            options: [
              "Every single energy state is randomly emptied",
              "All states below the Fermi energy are completely filled (occupancy 1), while all states above it are empty (occupancy 0)",
              "All particles condense into the lowest state",
              "The entropy becomes infinite"
            ],
            correctIndex: 1,
            explanation: "At T=0, fermions fill all available energy levels from the lowest up to the Fermi energy level due to the Pauli Exclusion principle."
          }
        ]
      }
    }
  }
];

// ----------------------------------------------------
// DYNAMIC UNIVERSITY PROGRAM DEVELOPMENT (300+ COURSES)
// ----------------------------------------------------

const GENERAL_DEPARTMENTS = [
  "Computer Science",
  "Artificial Intelligence",
  "Machine Learning",
  "Cybersecurity",
  "Software Engineering",
  "Cloud Computing",
  "Business & Management",
  "Finance",
  "Economics",
  "Law & Jurisprudence",
  "Political Science",
  "Medicine & Surgery",
  "Psychology",
  "History",
  "Philosophy",
  "Engineering",
  "Architecture",
  "Statistics",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Languages & Linguistics",
  "Marketing",
  "UX Design",
  "Graphic Design",
  "Data Science",
  "Blockchain & Ledger Systems"
];

const DEPT_PREFIXES = [
  "cs", "ai", "ml", "sec", "se", "cc", "bus", "fin", "eco", "law",
  "pol", "med", "psy", "his", "phl", "eng", "arc", "sta", "mth", "phy",
  "chm", "bio", "lng", "mkt", "uxd", "grd", "dsc", "blk"
];

const FIRST_NAMES = ["Gabriel", "Sophia", "Marcus", "Evelyn", "Alistair", "Clarissa", "Julian", "Seraphina", "Elena", "Dieter", "Hiroshi", "Santiago", "Amara", "Leila", "Dimitri", "Astrid"];
const LAST_NAMES = ["Kovach", "Montague", "Sterling", "Hawthorne", "Kuroshio", "Mendoza", "Lindqvist", "Ndiaye", "Sokolov", "Vance", "Zhao", "Gautam", "Barros", "O'Connor", "Kaufman"];

const ACADEMIC_TITLES = [
  "Foundations of {dept} Theory",
  "Advanced {dept} Methodologies",
  "Critical Issues in Comparative {dept}",
  "Strategic Implementation of {dept}",
  "{dept} Research Seminar & Case Analysis",
  "Synthesizing Modern {dept} Systems",
  "Quantitative Approaches to {dept}",
  "Clinical Perspectives in Contemporary {dept}",
  "{dept} and Global Policy Frameworks",
  "{dept}: Advanced Specializations & Design",
  "Honors Core: The Philosophy of Modern {dept}"
];

const GENERATED_COURSES: Course[] = [];

GENERAL_DEPARTMENTS.forEach((dept, deptIdx) => {
  const prefix = DEPT_PREFIXES[deptIdx];
  for (let i = 1; i <= 11; i++) {
    const courseId = `${prefix}-${200 + i * 20}`;
    
    // Skip if base courses already have a course with this ID to prevent duplicate key errors
    if (BASE_COURSES.some(bc => bc.id === courseId)) {
      continue;
    }

    const title = ACADEMIC_TITLES[i - 1].replace(/{dept}/g, dept);
    const difficultyVal = 
      i % 4 === 1 ? Difficulty.Introductory :
      i % 4 === 2 ? Difficulty.Intermediate :
      i % 4 === 3 ? Difficulty.Advanced :
      Difficulty.Rigorous;

    const shortDescription = `A rigorous academic exploration of high-level concepts and modern methodologies in ${dept}.`;
    const longDescription = `This course provides a comprehensive graduate-level foundation in ${dept}. Through structured weekly curricula, analytical reading assignments, and multi-layered assessments, scholars will engage with foundational paradigms, risk-factor edge cases, and advanced synthesis methodologies to earn verifiable digital credentials.`;

    const teacherName = `Dr. ${FIRST_NAMES[(deptIdx + i) % FIRST_NAMES.length]} ${LAST_NAMES[(deptIdx * i) % LAST_NAMES.length]}`;
    const price = 950 + ((deptIdx * 75 + i * 140) % 2200);
    const rating = parseFloat((4.5 + (((deptIdx * 3 + i * 7) % 5) * 0.1)).toFixed(2));
    const enrollments = 350 + ((deptIdx * 45 + i * 85) % 1500);

    const learningOutcomes = [
      `Formulate and analyze advanced structural proofs within ${dept}.`,
      `Evaluate complex case paradigms and solve mathematical derivations of ${dept} systems.`,
      `Design and deploy robust ${dept} strategies to address contemporary industry problems.`,
      `Synthesize theoretical literature and defend critical hypotheses in advanced ${dept} forums.`
    ];

    const reviews = [
      {
        id: `rev-gen-${deptIdx}-${i}-1`,
        studentName: `Scholar ${FIRST_NAMES[(i) % FIRST_NAMES.length]} ${LAST_NAMES[(deptIdx) % LAST_NAMES.length].slice(0,1)}.`,
        rating: 5,
        comment: `Excellent study in ${dept}. The weekly assignments pushed my analytical understanding to a new level. Truly professional syllabus!`,
        date: "2026-05-18"
      },
      {
        id: `rev-gen-${deptIdx}-${i}-2`,
        studentName: `Scholar ${FIRST_NAMES[(i + 2) % FIRST_NAMES.length]} ${LAST_NAMES[(deptIdx + 1) % LAST_NAMES.length].slice(0,1)}.`,
        rating: 4,
        comment: `The depth of this course is impressive. Highly structured lectures and clear academic reading lists.`,
        date: "2026-06-02"
      }
    ];

    const syllabus = [
      {
        week: 1,
        topic: `Foundational Paradigm of ${dept}`,
        description: `Dissecting the high-level theoretical underpinnings and core academic foundations of ${dept}.`,
        lessons: [
          {
            id: `l-gen-${deptIdx}-w1-1`,
            title: `Structural Frameworks of ${dept}`,
            duration: "30m",
            type: "lecture_transcript" as const,
            readTime: "15 min",
            content: `This week, we analyze the architectural axioms of ${dept}. Topics include historic paradigms, modern methodologies, and a deep-dive into mathematical bounds for the current model.`
          }
        ],
        reading: {
          title: `Axioms of Contemporary ${dept}`,
          author: `${LAST_NAMES[(deptIdx + 1) % LAST_NAMES.length]}, ${FIRST_NAMES[0].slice(0,1)}.`,
          pages: "pp. 14–45"
        }
      },
      {
        week: 2,
        topic: `Analytical Architectures for ${dept}`,
        description: `Deep theoretical exploration of systems design patterns, structural invariants, and modeling equations.`,
        lessons: [
          {
            id: `l-gen-${deptIdx}-w2-1`,
            title: `Mathematical Modeling of ${dept} Dynamics`,
            duration: "40m",
            type: "case_study" as const,
            readTime: "20 min",
            content: `Reviewing empirical results on ${dept} executions. We examine system constraints, boundary conditions, and model validation procedures.`
          }
        ],
        reading: {
          title: `Quantitative Analysis in ${dept} Systems`,
          author: `${LAST_NAMES[(deptIdx + 3) % LAST_NAMES.length]}, ${FIRST_NAMES[2].slice(0,1)}.`,
          pages: "pp. 110–145"
        }
      },
      {
        week: 3,
        topic: `Advanced Synthesis and Specialized Implementation`,
        description: `Complex case study reviews, critical design calculations, and simulation analyses.`,
        lessons: [
          {
            id: `l-gen-${deptIdx}-w3-1`,
            title: `Critical Edge Cases and Risk Factors in ${dept}`,
            duration: "35m",
            type: "lecture_transcript" as const,
            readTime: "18 min",
            content: `How system anomalies compromise stability. This lecture presents formal proofs for handling edge-cases and structural failures inside the core ${dept} paradigm.`
          }
        ],
        reading: {
          title: `Structural Failures and Recovery in modern ${dept}`,
          author: `Sterling, C. & ${LAST_NAMES[(deptIdx + 5) % LAST_NAMES.length]}`,
          pages: "pp. 202–245"
        }
      },
      {
        week: 4,
        topic: `Honors Evaluation and Seminar Synthesis`,
        description: `Synthesizing historic milestones, contemporary developments, and review of final projects.`,
        lessons: [
          {
            id: `l-gen-${deptIdx}-w4-1`,
            title: `The Future Paradigm of ${dept} Research`,
            duration: "45m",
            type: "case_study" as const,
            readTime: "25 min",
            content: `An examination of next-generation advancements in ${dept}. Analyzing potential shifts, technology alignments, and open consensus limits.`
          }
        ],
        reading: {
          title: `${dept}: The Next Academic Generation`,
          author: `${LAST_NAMES[(deptIdx + 7) % LAST_NAMES.length]}, ${FIRST_NAMES[4].slice(0,1)}.`,
          pages: "pp. 510–550"
        }
      }
    ];

    const assessments = {
      quiz: {
        id: `q-gen-${prefix}-${i}`,
        title: `${dept} Axioms Quiz`,
        timeLimitMinutes: 10,
        questions: [
          {
            id: `qq-gen-${prefix}-${i}-1`,
            question: `Which fundamental principle is the primary cornerstone of modern analytical systems in ${dept}?`,
            options: [
              `The invariant temporal synchronization constraint`,
              `The structural validation convergence axiom`,
              `The passive entropy translation limit`,
              `The state compilation exclusion protocol`
            ],
            correctIndex: 1,
            explanation: `The structural validation convergence axiom provides the mathematical framework for verifying operational consistency across complex ${dept} models.`
          }
        ]
      },
      midterm: {
        id: `m-gen-${prefix}-${i}`,
        title: `${dept} Intermediate Midterm`,
        timeLimitMinutes: 15,
        questions: [
          {
            id: `qq-gen-${prefix}-${i}-2`,
            question: `How fits the optimal scaling paradigm when managing system bounds within a certified ${dept} model?`,
            options: [
              `By isolating asynchronous sub-systems under a static scheduler`,
              `By applying deterministic scaling parameters across bounded variables`,
              `By introducing stochastic noise to increase model entropy`,
              `By reverting transactions to pre-consensus states`
            ],
            correctIndex: 1,
            explanation: `Deterministic scaling parameters ensure bounded variables do not violate structural safety limits established in the core thesis.`
          }
        ]
      },
      finalExam: {
        id: `f-gen-${prefix}-${i}`,
        title: `${dept} Departmental final Exam`,
        timeLimitMinutes: 20,
        questions: [
          {
            id: `qq-gen-${prefix}-${i}-3`,
            question: `In a fully verified Honors evaluation, which metric certifies correct system outcomes for ${dept}?`,
            options: [
              `Total latency overhead constraints`,
              `Average verification passing score of 80% with logical proof validation`,
              `Minimum compilation size limit`,
              `Static user registration database check`
            ],
            correctIndex: 1,
            explanation: `Our academic integrity rules require passing both multiple-choice assessments and essays with an average of 80% to achieve honors certification.`
          }
        ]
      }
    };

    GENERATED_COURSES.push({
      id: courseId,
      title,
      department: deptIdx < 2 ? `${dept} Engineering` : dept,
      difficulty: difficultyVal,
      durationWeeks: 4,
      priceEUR: price,
      rating,
      enrollmentsCount: enrollments,
      shortDescription,
      longDescription,
      instructor: {
        id: `prof-gen-${deptIdx}-${i}`,
        name: teacherName,
        title: i % 2 === 0 ? `Senior Scholar of ${dept}` : `Chair Professor of ${dept}`,
        avatar: `https://images.unsplash.com/photo-${1500000000000 + (deptIdx * 45000 + i * 25000)}?auto=format&fit=crop&q=80&w=200`,
        bio: `${teacherName} holds a Ph.D. from a leading research group. Focuses on core computational designs and publication criteria in the field of ${dept}.`,
        department: dept
      },
      learningOutcomes,
      prerequisites: [`Foundational understanding of advanced ${dept} methodologies or equivalent practical projects.`],
      estimatedWorkloadHoursPerWeek: 12 + (i % 6),
      hasCertificate: true,
      reviews,
      syllabus,
      assessments
    });
  }
});

export const COURSES: Course[] = [...BASE_COURSES, ...GENERATED_COURSES];
