"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";

type Teacher = {
  name: string;
  designation: string;
  subject: string;
  qualification: string;
  experience: string;
  photo: string;
  bio: string;
};

const teachers: Teacher[] = [
  { name: "Mr. Jitender Vishwakarma", designation: "Vice Principal", subject: "School Leadership", qualification: "Academic Administration", experience: "Experienced educator", photo: "/teachers/jitender-vishwakarma.jpg", bio: "Supports academic planning, student wellbeing, and the smooth day-to-day working of the school." },
  { name: "Ms. Poonam", designation: "Assistant Teacher", subject: "Primary Education", qualification: "Teacher Education", experience: "School faculty", photo: "/teachers/poonam.png", bio: "Helps students build strong learning habits through patient, attentive classroom support." },
  { name: "Ms. Nisha", designation: "Assistant Teacher", subject: "Primary Education", qualification: "Teacher Education", experience: "School faculty", photo: "/teachers/nisha.jpg", bio: "Creates a caring classroom environment where children feel confident to ask, explore, and learn." },
  { name: "Ms. Nikki", designation: "Assistant Teacher", subject: "Primary Education", qualification: "Teacher Education", experience: "School faculty", photo: "/teachers/nikki.jpg", bio: "Encourages participation, discipline, and joyful learning in the classroom." },
  { name: "Smt. Munni Devi", designation: "Staff", subject: "Student Support", qualification: "School Support Team", experience: "School staff", photo: "/teachers/munni-devi.png", bio: "A valued member of the school support team who helps maintain a welcoming campus." },
  { name: "Ms. Megha", designation: "Receptionist", subject: "Front Office", qualification: "School Administration", experience: "School staff", photo: "/teachers/megha.png", bio: "Welcomes parents and visitors and supports clear, helpful communication with the school office." },
  { name: "Ms. Mahak", designation: "Assistant Teacher", subject: "Primary Education", qualification: "Teacher Education", experience: "School faculty", photo: "/teachers/mahak.png", bio: "Supports activity-based learning and helps each child stay engaged with their studies." },
  { name: "Ms. Khushi", designation: "Assistant Teacher", subject: "Primary Education", qualification: "Teacher Education", experience: "School faculty", photo: "/teachers/khushi.png", bio: "Brings a thoughtful, student-friendly approach to everyday classroom learning." },
  { name: "Mr. Abhay", designation: "Assistant Teacher", subject: "General Studies", qualification: "Teacher Education", experience: "School faculty", photo: "/teachers/abhay.jpg", bio: "Helps students understand concepts clearly and develop confidence in their daily work." },
  { name: "Smt. Sunita", designation: "Assistant Teacher", subject: "Primary Education", qualification: "Teacher Education", experience: "School faculty", photo: "/teachers/sunita-latest.png", bio: "Supports students with consistent guidance, care, and a positive learning environment." }
];

export default function TeachersPage() {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All subjects");
  const [selected, setSelected] = useState<Teacher | null>(null);
  const subjects = ["All subjects", ...Array.from(new Set(teachers.map((teacher) => teacher.subject)))];
  const filtered = useMemo(() => teachers.filter((teacher) => {
    const haystack = `${teacher.name} ${teacher.designation} ${teacher.subject}`.toLowerCase();
    return haystack.includes(query.toLowerCase()) && (subject === "All subjects" || teacher.subject === subject);
  }), [query, subject]);

  return (
    <main className="min-h-screen bg-[#f7fafc] text-[#102131]">
      <section className="relative overflow-hidden bg-[#093C5D] px-5 pb-16 pt-28 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f2c14e]">Triveni Triratan Public Jr. High School</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Our Teachers</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">Meet the teachers and school team who help every child learn with confidence, discipline, and care.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <div className="mb-8 grid gap-3 md:grid-cols-[1fr_230px]">
          <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 shadow-sm">
            <Search size={18} className="text-slate-400" aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search teachers..." className="w-full bg-transparent text-sm outline-none" aria-label="Search teachers" />
          </label>
          <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 shadow-sm">
            <SlidersHorizontal size={18} className="text-slate-400" aria-hidden="true" />
            <select value={subject} onChange={(event) => setSubject(event.target.value)} className="w-full bg-transparent text-sm outline-none" aria-label="Filter by subject">
              {subjects.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((teacher, index) => (
            <motion.button key={teacher.name} type="button" onClick={() => setSelected(teacher)} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: index * 0.04 }} whileHover={{ y: -6 }} className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-shadow hover:shadow-xl">
              <div className="relative aspect-[4/4.5] bg-slate-100">
                <Image src={teacher.photo} alt={teacher.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover object-top" />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0c6d99]">{teacher.designation}</p>
                <h2 className="mt-2 text-lg font-extrabold text-[#093C5D]">{teacher.name}</h2>
                <p className="mt-2 text-sm text-slate-600">{teacher.subject}</p>
                <p className="mt-1 text-xs text-slate-500">{teacher.qualification} · {teacher.experience}</p>
              </div>
            </motion.button>
          ))}
        </div>
        {filtered.length === 0 && <p className="py-16 text-center text-slate-500">No teachers found for this search.</p>}
      </section>

      <AnimatePresence>
        {selected && <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#061d2dcc] p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
          <motion.div role="dialog" aria-modal="true" aria-label={`${selected.name} details`} className="relative grid max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white sm:grid-cols-[220px_1fr]" initial={{ scale: 0.95, y: 18 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 18 }} onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => setSelected(null)} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-slate-700 shadow" aria-label="Close details"><X size={18} /></button>
            <div className="relative min-h-64 bg-slate-100"><Image src={selected.photo} alt={selected.name} fill sizes="220px" className="object-cover object-top" /></div>
            <div className="p-7"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0c6d99]">{selected.designation}</p><h2 className="mt-2 text-2xl font-black text-[#093C5D]">{selected.name}</h2><dl className="mt-6 grid gap-3 text-sm"><div><dt className="font-bold text-slate-500">Subject</dt><dd>{selected.subject}</dd></div><div><dt className="font-bold text-slate-500">Qualification</dt><dd>{selected.qualification}</dd></div><div><dt className="font-bold text-slate-500">Experience</dt><dd>{selected.experience}</dd></div></dl><p className="mt-6 leading-7 text-slate-600">{selected.bio}</p></div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </main>
  );
}
