import AboutMeText from "../components/about/AboutMeText";
import AboutMeTerminal from "../components/about/AboutMeTerminal";

const data = {
  about: [
    "Halo, aku Syalwa Nabila Raihan, lulusan SMA dengan jurusan Ilmu Pengetahuan Alam yang memiliki pengalaman menjadi tim Marketing dan Personal Assistant (PA).",
    "Memiliki kemampuan dasar mengoperasikan Microsoft Word dan Excel, terbiasa membuat laporan keuangan bulanan, mengatur jadwal harian, bernegosiasi dengan client atau nasabah, mengatur penjualan import, serta bekerja sama dalam kelompok dengan baik.",
  ],
  terminal: {
    command: "whoami",
    profile: [
      { key: "fokus", value: "Marketing & Personal Assistant (PA)" },
      { key: "pendidikan", value: "SMA — Ilmu Pengetahuan Alam" },
      { key: "basis", value: "Indonesia" },
    ],
    skills: ["HTML", "CSS", "JS", "ReactJS"],
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="bg-canvas text-void-pure border-snow-200 border-t py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <AboutMeText paragraphs={data.about} />
        <AboutMeTerminal terminal={data.terminal} />
      </div>
    </section>
  );
}
