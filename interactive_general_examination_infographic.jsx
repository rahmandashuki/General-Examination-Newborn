import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Baby,
  HeartPulse,
  Lungs,
  Brain,
  Bone,
  Eye,
  Stethoscope,
  Search,
  AlertTriangle,
  ChevronRight,
  Activity,
  ShieldCheck,
  ClipboardCheck,
  Sparkles,
  Clock,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const sections = [
  {
    id: "colour",
    title: "Colour",
    icon: Eye,
    theme: "Assessment clue",
    summary: "Rapid visual screening for oxygenation, perfusion, haemoglobin status and bilirubin level.",
    checks: [
      { item: "Pallor", meaning: "Low haemoglobin or shock" },
      { item: "Cyanosis", meaning: "Possible hypoxaemia" },
      { item: "Plethora", meaning: "Possible polycythaemia" },
      { item: "Jaundice", meaning: "Elevated bilirubin" },
    ],
    redFlags: ["Central cyanosis", "Marked pallor", "Deep jaundice", "Poor perfusion"],
  },
  {
    id: "skin",
    title: "Skin",
    icon: Sparkles,
    theme: "Surface signs",
    summary: "Inspect for normal neonatal findings and signs of bleeding, oedema or abnormal skin covering.",
    checks: [
      { item: "Purpura / ecchymosis", meaning: "Bleeding tendency or birth trauma" },
      { item: "Mottling", meaning: "Temperature instability or perfusion issue" },
      { item: "Vernix caseosa", meaning: "Common protective newborn coating" },
      { item: "Oedema", meaning: "Generalised or local swelling" },
      { item: "Mongolian spots", meaning: "Benign congenital dermal melanocytosis" },
      { item: "Collodion infant", meaning: "Tight shiny membrane; needs specialist review" },
    ],
    redFlags: ["Widespread purpura", "Severe oedema", "Skin infection", "Collodion membrane"],
  },
  {
    id: "rashes",
    title: "Rashes",
    icon: ShieldCheck,
    theme: "Differentiate benign vs serious",
    summary: "Identify common neonatal rashes while recognising infection or lesions needing treatment.",
    checks: [
      { item: "Milia", meaning: "Small benign white papules" },
      { item: "Erythema toxicum", meaning: "Common benign newborn rash" },
      { item: "Bullous impetigo", meaning: "Infective blistering lesion" },
      { item: "Diaper rash", meaning: "Irritant or candidal rash" },
      { item: "Nevi", meaning: "Pigmented or vascular birth marks" },
    ],
    redFlags: ["Bullae", "Fever with rash", "Extensive peeling", "Rapidly spreading lesion"],
  },
  {
    id: "headneck",
    title: "Head & Neck",
    icon: Baby,
    theme: "Craniofacial screening",
    summary: "Assess skull shape, fontanelles and structures from eyes to neck for congenital or birth-related abnormalities.",
    checks: [
      { item: "Skull", meaning: "Shape, swelling, moulding or trauma" },
      { item: "Anterior / posterior fontanelle", meaning: "Size, tension and patency" },
      { item: "Eyes", meaning: "Appearance, symmetry and red reflex when appropriate" },
      { item: "Ears", meaning: "Position, shape and patency" },
      { item: "Nose", meaning: "Patency and breathing" },
      { item: "Mouth", meaning: "Cleft palate, tongue, mucosa" },
      { item: "Neck", meaning: "Mass, webbing, movement" },
    ],
    redFlags: ["Bulging fontanelle", "Absent red reflex", "Cleft palate", "Neck mass"],
  },
  {
    id: "msk",
    title: "Musculoskeletal",
    icon: Bone,
    theme: "Limb and joint integrity",
    summary: "Inspect the limbs and joints for injuries, congenital differences and alignment abnormalities.",
    checks: [
      { item: "Fractures", meaning: "Birth trauma or fragility" },
      { item: "Dislocation", meaning: "Joint malposition" },
      { item: "Polydactyly", meaning: "Extra digits" },
      { item: "Syndactyly", meaning: "Fused digits" },
      { item: "Deformities", meaning: "Limb shape or positional abnormality" },
    ],
    redFlags: ["Reduced limb movement", "Swelling over bone", "Asymmetrical movement", "Pain on handling"],
  },
  {
    id: "spinehips",
    title: "Spine & Hips",
    icon: Activity,
    theme: "Back and hip stability",
    summary: "Inspect the back and evaluate for developmental dysplasia or spinal defects.",
    checks: [
      { item: "Back inspection", meaning: "Look for meningocele or spinal defect" },
      { item: "Skin fold symmetry", meaning: "Asymmetry may suggest hip dislocation" },
      { item: "Leg length", meaning: "Shortening of affected leg can suggest dislocation" },
    ],
    redFlags: ["Meningocele", "Asymmetric thigh folds", "Shortened leg", "Limited hip abduction"],
  },
  {
    id: "chest",
    title: "Chest & Lungs",
    icon: Lungs,
    theme: "Respiratory assessment",
    summary: "Combine inspection of chest shape and breathing pattern with auscultation for abnormal sounds.",
    checks: [
      { item: "Supernumerary nipple", meaning: "Common finding; note presence" },
      { item: "Breast enlargement", meaning: "Usually maternal hormone effect" },
      { item: "Poland syndrome sign", meaning: "Unilateral pectoralis major absence or hypoplasia" },
      { item: "Widely spaced nipples", meaning: "May be associated with Turner or Noonan syndrome" },
      { item: "Pectus carinatum / excavatum", meaning: "Chest wall deformity" },
      { item: "Periodic breathing", meaning: "Observe pattern and associated distress" },
      { item: "Retraction / tracheal tug", meaning: "Respiratory distress sign" },
      { item: "Stridor, grunting, wheeze, rales", meaning: "Abnormal respiratory sounds" },
    ],
    redFlags: ["Grunting", "Marked recession", "Stridor", "Persistent cyanosis"],
  },
  {
    id: "heart",
    title: "Heart & Vascular",
    icon: HeartPulse,
    theme: "Circulation and perfusion",
    summary: "Assess heart rate, sounds, rhythm, perfusion and pulses to detect cardiovascular compromise.",
    checks: [
      { item: "Heart rate", meaning: "Baseline cardiovascular status" },
      { item: "Precordial activity", meaning: "Increased activity may suggest cardiac workload" },
      { item: "Heart sounds / murmur / rhythm", meaning: "Auscultate carefully" },
      { item: "CRT", meaning: "Perfusion assessment" },
      { item: "Femoral pulse", meaning: "Absent pulse may suggest coarctation of aorta" },
      { item: "Bounding pulse", meaning: "Often indicates PDA" },
      { item: "Hyperoxia test", meaning: "Consider in cyanosis assessment" },
    ],
    redFlags: ["Absent femoral pulse", "Cyanosis", "Poor CRT", "Pathological murmur"],
  },
  {
    id: "abdomen",
    title: "Abdomen",
    icon: Stethoscope,
    theme: "Organs, wall and umbilicus",
    summary: "Assess abdominal shape, palpable organs, masses and umbilical stump condition.",
    checks: [
      { item: "Liver", meaning: "May be palpable 1–2 cm below costal margin" },
      { item: "Spleen", meaning: "May be at costal margin" },
      { item: "Masses", meaning: "Palpate gently" },
      { item: "Distension / scaphoid abdomen", meaning: "May indicate gastrointestinal or diaphragmatic pathology" },
      { item: "Umbilical stump", meaning: "Check bleeding, discharge, meconium staining, granuloma, inflammation" },
      { item: "Omphalocele / gastroschisis", meaning: "Abdominal wall defects" },
    ],
    redFlags: ["Omphalocele", "Gastroschisis", "Bilious vomiting with distension", "Umbilical infection"],
  },
  {
    id: "genitalia",
    title: "Genitalia & Rectum",
    icon: Users,
    theme: "Maturity and anatomy",
    summary: "Assess maturity signs, genital anatomy, hernia or hydrocele, and anal patency.",
    checks: [
      { item: "Male full term", meaning: "Well-developed scrotum with deep rugae; testes in scrotum" },
      { item: "Male preterm", meaning: "Small scrotum with few rugae; testes absent or high" },
      { item: "Female full term", meaning: "Labia majora cover labia minora" },
      { item: "Female preterm", meaning: "Labia majora separated; labia minora protrude" },
      { item: "Vaginal discharge / withdrawal bleeding", meaning: "Can be observed in first few days" },
      { item: "Ambiguous genitalia", meaning: "Delay gender assignment until endocrine evaluation" },
      { item: "Imperforate anus", meaning: "Check anal opening" },
    ],
    redFlags: ["Ambiguous genitalia", "Imperforate anus", "Hypospadias", "Inguinal hernia"],
  },
  {
    id: "neuro",
    title: "Neurological Examination",
    icon: Brain,
    theme: "Tone, posture and primitive reflexes",
    summary: "Observe posture, tone, convulsions and neonatal reflexes to assess central nervous system integrity.",
    checks: [
      { item: "Posture", meaning: "Term infant: hips abducted and flexed; knees flexed; arms flexed; fists often clenched" },
      { item: "Tone", meaning: "Neck extensors should hold head in line for about 3 seconds when supported under chest" },
      { item: "Head lag", meaning: "No more than about 10% head lag from supine to sitting" },
      { item: "Convulsion", meaning: "Observe abnormal movements" },
      { item: "Primitive reflexes", meaning: "Absence can indicate CNS depression; persistence can indicate CNS damage" },
    ],
    redFlags: ["Absent primitive reflexes", "Seizure", "Marked hypotonia", "Persistent abnormal reflexes"],
  },
  {
    id: "gestational",
    title: "Gestational Age",
    icon: Clock,
    theme: "Maturity estimation",
    summary: "Estimate gestational age using obstetric dating and newborn maturity assessment.",
    checks: [
      { item: "LMP", meaning: "Obstetric dating method" },
      { item: "Ultrasound", meaning: "Obstetric dating method" },
      { item: "New Ballard Score", meaning: "Clinical newborn maturity score" },
    ],
    redFlags: ["Uncertain dates", "Mismatch between size and maturity", "Very preterm features"],
  },
];

const reflexes = [
  {
    name: "Moro",
    onset: "28–32 weeks GA",
    disappears: "4–6 months",
    trigger: "In supine position, elevate head then allow sudden head drop.",
    response: "Back extension, upper limb extension and abduction, lower limb flexion and adduction, open fingers and crying.",
    significance: "Bilateral absence may suggest CNS depression, anoxia, kernicterus or very prematurity. Asymmetry may suggest Erb’s palsy or clavicle/humerus fracture. Persistence beyond 6 months may suggest CNS damage.",
  },
  {
    name: "Suckling",
    onset: "Appears around 32 weeks",
    disappears: "3–4 months",
    trigger: "Finger or nipple placed in mouth.",
    response: "Infant sucks vigorously.",
    significance: "Poor suck may suggest prematurity, illness or neurological depression.",
  },
  {
    name: "Rooting",
    onset: "Well established 32–34 weeks GA",
    disappears: "3–4 months",
    trigger: "Stroke upper lip or corner of mouth.",
    response: "Head turns toward stimulus and mouth opens.",
    significance: "Supports feeding readiness and neurological integrity.",
  },
  {
    name: "Palmar Grasp",
    onset: "Well established 36 weeks GA",
    disappears: "4 months",
    trigger: "Place examiner’s finger on palmar surface.",
    response: "Infant grasps finger; grip tightens when finger is removed.",
    significance: "Absence may suggest CNS depression; persistence may suggest CNS damage.",
  },
  {
    name: "Stepping",
    onset: "35–36 weeks GA",
    disappears: "6 weeks",
    trigger: "Hold infant upright and touch top of foot to edge of table.",
    response: "Infant makes stepping-like movements.",
    significance: "Assesses primitive motor pattern.",
  },
  {
    name: "Placing",
    onset: "Newborn period",
    disappears: "Early infancy",
    trigger: "Dorsum of foot touches under-surface of table.",
    response: "Flexion then extension to place foot on table.",
    significance: "Assesses primitive motor response.",
  },
  {
    name: "Tonic Neck",
    onset: "Evident around 4 weeks PGA",
    disappears: "7 months",
    trigger: "Rotate infant’s head from midline to one side.",
    response: "Arm on face side extends; opposite arm flexes — fencing posture.",
    significance: "Appearance at birth or persistence beyond 9 months may indicate cerebral palsy.",
  },
];

const quickFlow = [
  "Look: colour, skin, rashes, posture, breathing",
  "Inspect: head, neck, chest, abdomen, limbs, spine, genitalia",
  "Palpate: fontanelle, pulses, abdomen, hips, limbs",
  "Auscultate: lungs and heart",
  "Screen: tone, reflexes, maturity and red flags",
];

function SectionButton({ section, active, onClick }) {
  const Icon = section.icon;
  return (
    <button
      onClick={onClick}
      className={`group w-full rounded-2xl border p-3 text-left transition-all duration-200 ${
        active
          ? "border-slate-900 bg-slate-900 text-white shadow-lg"
          : "border-slate-200 bg-white hover:border-slate-400 hover:shadow-md"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`rounded-xl p-2 ${active ? "bg-white/15" : "bg-slate-100"}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{section.title}</p>
          <p className={`truncate text-xs ${active ? "text-slate-200" : "text-slate-500"}`}>{section.theme}</p>
        </div>
        <ChevronRight className={`h-4 w-4 transition-transform ${active ? "rotate-90" : "group-hover:translate-x-1"}`} />
      </div>
    </button>
  );
}

function InfoCard({ title, children, icon: Icon }) {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-sm">
      <CardContent className="p-5">
        <div className="mb-3 flex items-center gap-2">
          {Icon && <Icon className="h-5 w-5" />}
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
        </div>
        {children}
      </CardContent>
    </Card>
  );
}

export default function GeneralExaminationInfographic() {
  const [activeId, setActiveId] = useState("colour");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("domains");
  const [selectedReflex, setSelectedReflex] = useState(reflexes[0]);

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter((section) => {
      const haystack = [
        section.title,
        section.theme,
        section.summary,
        ...section.checks.flatMap((c) => [c.item, c.meaning]),
        ...section.redFlags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const activeSection = sections.find((s) => s.id === activeId) || sections[0];
  const ActiveIcon = activeSection.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-4 text-slate-900 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl"
        >
          <div className="grid gap-6 p-6 md:grid-cols-[1.15fr_0.85fr] md:p-8">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                <Baby className="h-4 w-4" /> Neonatal General Examination
              </div>
              <h1 className="text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
                Interactive General Examination Infographic
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">
                A structured head-to-toe newborn examination guide covering visual assessment, organ systems,
                genitalia, neurological examination, neonatal reflexes and gestational age estimation.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={() => setMode("domains")} className={`rounded-2xl ${mode === "domains" ? "" : "bg-slate-200 text-slate-900 hover:bg-slate-300"}`}>
                  Examination Domains
                </Button>
                <Button onClick={() => setMode("reflexes")} className={`rounded-2xl ${mode === "reflexes" ? "" : "bg-slate-200 text-slate-900 hover:bg-slate-300"}`}>
                  Neonatal Reflexes
                </Button>
                <Button onClick={() => setMode("flow")} className={`rounded-2xl ${mode === "flow" ? "" : "bg-slate-200 text-slate-900 hover:bg-slate-300"}`}>
                  Quick Flow
                </Button>
              </div>
            </div>

            <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white shadow-inner">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl bg-white/10 p-3">
                  <ClipboardCheck className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Clinical purpose</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Identify urgent danger signs, congenital abnormalities, maturity features and baseline health status within the newborn assessment.
                  </p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/10 p-3">
                  <p className="text-2xl font-black">12</p>
                  <p className="text-xs text-slate-300">Domains</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3">
                  <p className="text-2xl font-black">7</p>
                  <p className="text-xs text-slate-300">Reflexes</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3">
                  <p className="text-2xl font-black">5</p>
                  <p className="text-xs text-slate-300">Flow steps</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {mode === "domains" && (
          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <Card className="rounded-[2rem] border-slate-200 shadow-lg">
              <CardContent className="p-4">
                <div className="mb-4 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2">
                  <Search className="h-4 w-4 text-slate-500" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search: cyanosis, Moro, abdomen..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
                <div className="max-h-[680px] space-y-2 overflow-auto pr-1">
                  {filteredSections.map((section) => (
                    <SectionButton
                      key={section.id}
                      section={section}
                      active={section.id === activeId}
                      onClick={() => setActiveId(section.id)}
                    />
                  ))}
                  {filteredSections.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-slate-300 p-4 text-center text-sm text-slate-500">
                      No matching examination item found.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg md:p-8">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="rounded-3xl bg-slate-900 p-4 text-white">
                        <ActiveIcon className="h-8 w-8" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{activeSection.theme}</p>
                        <h2 className="mt-1 text-3xl font-black text-slate-950">{activeSection.title}</h2>
                        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{activeSection.summary}</p>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">
                      {activeSection.checks.length} key checks
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 xl:grid-cols-[1fr_330px]">
                  <InfoCard title="What to examine" icon={ClipboardCheck}>
                    <div className="grid gap-3 md:grid-cols-2">
                      {activeSection.checks.map((check, index) => (
                        <motion.div
                          key={`${check.item}-${index}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.03 }}
                          className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                        >
                          <p className="font-bold text-slate-900">{check.item}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{check.meaning}</p>
                        </motion.div>
                      ))}
                    </div>
                  </InfoCard>

                  <InfoCard title="Red flags" icon={AlertTriangle}>
                    <div className="space-y-3">
                      {activeSection.redFlags.map((flag) => (
                        <div key={flag} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                          <div className="h-2.5 w-2.5 rounded-full bg-slate-900" />
                          <p className="text-sm font-semibold text-slate-800">{flag}</p>
                        </div>
                      ))}
                    </div>
                  </InfoCard>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {mode === "reflexes" && (
          <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            <Card className="rounded-[2rem] border-slate-200 shadow-lg">
              <CardContent className="space-y-2 p-4">
                {reflexes.map((reflex) => (
                  <button
                    key={reflex.name}
                    onClick={() => setSelectedReflex(reflex)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${
                      selectedReflex.name === reflex.name
                        ? "border-slate-900 bg-slate-900 text-white shadow-lg"
                        : "border-slate-200 bg-white hover:shadow-md"
                    }`}
                  >
                    <p className="font-bold">{reflex.name} Reflex</p>
                    <p className={`mt-1 text-xs ${selectedReflex.name === reflex.name ? "text-slate-200" : "text-slate-500"}`}>
                      Disappears: {reflex.disappears}
                    </p>
                  </button>
                ))}
              </CardContent>
            </Card>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedReflex.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-3xl bg-slate-900 p-4 text-white">
                    <Brain className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Primitive reflex</p>
                    <h2 className="mt-1 text-3xl font-black">{selectedReflex.name} Reflex</h2>
                  </div>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-sm font-semibold text-slate-500">Onset</p>
                    <p className="mt-1 text-lg font-bold">{selectedReflex.onset}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-sm font-semibold text-slate-500">Disappearance</p>
                    <p className="mt-1 text-lg font-bold">{selectedReflex.disappears}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 p-5">
                    <p className="text-sm font-semibold text-slate-500">Stimulus / Technique</p>
                    <p className="mt-2 leading-7 text-slate-700">{selectedReflex.trigger}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 p-5">
                    <p className="text-sm font-semibold text-slate-500">Expected response</p>
                    <p className="mt-2 leading-7 text-slate-700">{selectedReflex.response}</p>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl bg-slate-950 p-5 text-white">
                  <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-300">
                    <AlertTriangle className="h-4 w-4" /> Clinical significance
                  </p>
                  <p className="mt-2 leading-7 text-slate-100">{selectedReflex.significance}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {mode === "flow" && (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-3xl bg-slate-900 p-4 text-white">
                <ClipboardCheck className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Bedside sequence</p>
                <h2 className="text-3xl font-black">Quick Examination Flow</h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-5">
              {quickFlow.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="relative rounded-3xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-lg font-black text-white">
                    {index + 1}
                  </div>
                  <p className="text-sm font-bold leading-6 text-slate-800">{step}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-5 text-sm leading-7 text-slate-600">
              Tip: Use this flow during bedside teaching. Start with non-invasive observation before handling the newborn, then progress to focused palpation, auscultation and neurological screening.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
