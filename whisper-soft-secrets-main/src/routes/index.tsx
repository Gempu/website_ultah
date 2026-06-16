import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import paperBg from "@/assets/paper.jpg";

// Impor 22 kenangan (gambar dan video)
import mem1 from "@/assets/1g.jpeg";
import mem2 from "@/assets/2g.jpeg";
import mem3 from "@/assets/3g.jpeg";
import mem4 from "@/assets/4g.jpeg";
import mem5 from "@/assets/5g.JPG";
import mem6 from "@/assets/6g.JPG";
import mem7 from "@/assets/7g.JPG";
import mem8 from "@/assets/8g.JPG";
import mem9 from "@/assets/9g.JPG";
import mem10 from "@/assets/10g.JPG";
import mem11 from "@/assets/11g.JPG";
import vid12 from "@/assets/12v.MOV";
import vid13 from "@/assets/13v.MOV";
import vid14 from "@/assets/14v.MOV";
import vid15 from "@/assets/15v.MOV";
import vid16 from "@/assets/16v.MOV";
import mem17 from "@/assets/17g.JPG";
import vid18 from "@/assets/18v.MOV";
import mem19 from "@/assets/19g.JPG";
import mem20 from "@/assets/20g.JPG";
import mem21 from "@/assets/21g.JPG";
import vid22 from "@/assets/22v.MOV";
import bgMusic from "@/assets/one.mp3";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Letter For You — Soft Academic Greeting" },
      { name: "description", content: "An interactive vintage greeting card: open the envelope, wander memory lane, unfold the letter, and unlock the secret vault." },
      { property: "og:title", content: "A Letter For You" },
      { property: "og:description", content: "An interactive soft-academic greeting card with letters, memories, music and a hidden vault." },
    ],
  }),
  component: Card,
});

type View = "envelope" | "hub" | "journey" | "letters" | "playlist" | "vault";

const PASSCODE = "0126";

/* ---------------- MUTE BUTTON ---------------- */
function MuteBtn({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
  return (
    <motion.button
      onClick={onToggle}
      className="glass-academic fixed right-4 top-4 z-50 rounded-full px-4 py-2 font-type text-xs uppercase tracking-widest text-sepia-deep"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title={muted ? "Unmute music" : "Mute music"}
    >
      {muted ? "🔇" : "🔊"}
    </motion.button>
  );
}

function Card() {
  const [view, setView] = useState<View>("envelope");
  const [showPasscode, setShowPasscode] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);

  const toggleMute = () => {
    setMuted((m) => {
      if (audioRef.current) audioRef.current.muted = !m;
      return !m;
    });
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <audio ref={audioRef} src={bgMusic} loop />
      <BackgroundLayer dim={view === "vault"} />

      {/* Tombol mute global — tampil di semua halaman */}
      <MuteBtn muted={muted} onToggle={toggleMute} />

      <AnimatePresence mode="wait">
        {view === "envelope" && (
          <Envelope
            key="env"
            onOpen={() => {
              setView("hub");
              audioRef.current?.play().catch(() => {});
            }}
          />
        )}
        {view === "hub" && (
          <Hub
            key="hub"
            onPick={(v) => {
              if (v === "vault") {
                if (unlocked) setView("vault");
                else setShowPasscode(true);
              } else setView(v);
            }}
          />
        )}
        {view === "journey" && <Journey key="j" onBack={() => setView("hub")} />}
        {view === "letters" && <Letters key="l" onBack={() => setView("hub")} />}
        {view === "playlist" && (
          <Playlist
            key="p"
            onBack={() => setView("hub")}
            pauseMain={() => audioRef.current?.pause()}
            playMain={() => audioRef.current?.play().catch(() => {})}
          />
        )}
        {view === "vault" && (
          <Vault
            key="v"
            onLock={() => {
              setUnlocked(false);
              setView("hub");
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPasscode && (
          <Passcode
            key="pc"
            onClose={() => setShowPasscode(false)}
            onSuccess={() => {
              setUnlocked(true);
              setShowPasscode(false);
              setTimeout(() => setView("vault"), 400);
            }}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function BackgroundLayer({ dim }: { dim: boolean }) {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 -z-10"
      animate={{ opacity: 1 }}
      style={{
        backgroundImage: `url(${paperBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: dim ? "brightness(0.45) sepia(0.5)" : "none",
        transition: "filter 1s ease",
      }}
    />
  );
}

/* ---------------- VIEW 1 ENVELOPE ---------------- */
function Envelope({ onOpen }: { onOpen: () => void }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(onOpen, 1400);
  };

  return (
    <motion.section
      className="flex min-h-screen flex-col items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6 }}
    >
      <motion.p
        className="mb-8 font-script text-2xl text-sepia-deep"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        for you, made with love
      </motion.p>

      <motion.div
        className="relative h-64 w-80 cursor-grab select-none sm:h-72 sm:w-96"
        drag="y"
        dragConstraints={{ top: -150, bottom: 0 }}
        dragElastic={0.4}
        onDragEnd={(_, info) => {
          if (info.offset.y < -60 || info.velocity.y < -200) handleOpen();
        }}
        onClick={handleOpen}
        whileTap={{ scale: 0.98 }}
      >
        {/* envelope body */}
        <div className="absolute inset-0 rounded-md paper-texture shadow-2xl" />
        {/* wax seal */}
        <motion.div
          className="absolute left-1/2 top-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-script text-2xl text-cream shadow-lg"
          style={{ background: "radial-gradient(circle at 30% 30%, oklch(0.55 0.18 25), oklch(0.32 0.12 25))" }}
          animate={opened ? { scale: 0, opacity: 0 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          ♥
        </motion.div>
        {/* flap */}
        <motion.div
          className="absolute left-0 right-0 top-0 z-10 origin-top"
          style={{
            height: "55%",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            background: "linear-gradient(180deg, oklch(0.86 0.05 70), oklch(0.78 0.07 65))",
            boxShadow: "inset 0 -2px 6px oklch(0.5 0.06 50 / 0.3)",
          }}
          animate={opened ? { rotateX: 180 } : { rotateX: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 14 }}
        />
        {/* peeking letter */}
        <motion.div
          className="absolute left-4 right-4 bottom-4 z-0 h-32 rounded-sm paper-texture"
          animate={opened ? { y: -120, opacity: 0 } : { y: 0 }}
          transition={{ duration: 0.8 }}
        />
        {/* envelope front bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 z-30 rounded-b-md"
          style={{
            height: "55%",
            background: "linear-gradient(180deg, oklch(0.9 0.045 75), oklch(0.84 0.06 70))",
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            boxShadow: "0 6px 20px oklch(0.3 0.05 40 / 0.25)",
          }}
        />
      </motion.div>

      <motion.p
        className="mt-10 text-center font-type text-sm tracking-wide text-sepia"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 2.4 }}
      >
        swipe up — or tap — to open
      </motion.p>

      <AnimatePresence>{opened && <Particles />}</AnimatePresence>
    </motion.section>
  );
}

function Particles() {
  const items = Array.from({ length: 22 });
  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {items.map((_, i) => {
        const x = Math.random() * 100;
        const delay = Math.random() * 0.4;
        const size = 12 + Math.random() * 16;
        const isHeart = i % 2 === 0;
        return (
          <motion.span
            key={i}
            className="absolute"
            style={{ left: `${x}%`, bottom: "40%", fontSize: size, color: isHeart ? "oklch(0.6 0.16 25)" : "oklch(0.72 0.13 75)" }}
            initial={{ y: 0, opacity: 0, scale: 0.5 }}
            animate={{ y: -window.innerHeight * 0.9, opacity: [0, 1, 1, 0], scale: 1, rotate: 360 }}
            transition={{ duration: 2 + Math.random(), delay, ease: "easeOut" }}
          >
            {isHeart ? "♥" : "✦"}
          </motion.span>
        );
      })}
    </div>
  );
}

/* ---------------- VIEW 2 HUB ---------------- */
function Hub({ onPick }: { onPick: (v: View) => void }) {
  const items: { id: View; label: string; sub: string }[] = [
    { id: "journey", label: "Album", sub: "sepotong cerita" },
    { id: "letters", label: "Surat", sub: "sepatah kata" },
    { id: "playlist", label: "a song", sub: "a fav song" },
    { id: "vault", label: "Rahasia", sub: "for you only" },
  ];
  return (
    <motion.section
      className="flex min-h-screen flex-col items-center justify-center px-6 py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1
        className="font-script text-5xl text-sepia-deep sm:text-6xl"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        Selamat Ulang Tahun ya Yaya!!!!
      </motion.h1>
      <motion.p
        className="mb-12 mt-3 max-w-sm text-center font-serif italic text-sepia"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        Allah memberikan hal hal baik selalu untukmu, Semoga suka yah sama kejutan kecil ini.
      </motion.p>

      <motion.div
        className="grid w-full max-w-md grid-cols-1 gap-4 sm:grid-cols-2"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}
      >
        {items.map((it) => (
          <motion.button
            key={it.id}
            onClick={() => onPick(it.id)}
            className="group relative overflow-hidden rounded-xl border border-sepia/30 paper-texture px-6 py-7 text-left transition-shadow"
            variants={{ hidden: { y: 30, opacity: 0 }, show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 120 } } }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 35px oklch(0.72 0.13 75 / 0.4)" }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="font-serif text-3xl font-semibold text-ink">{it.label}</div>
            <div className="mt-1 font-type text-xs uppercase tracking-widest text-sepia">{it.sub}</div>
            <span className="absolute right-3 top-3 font-script text-2xl text-gold opacity-60 group-hover:opacity-100">→</span>
          </motion.button>
        ))}
      </motion.div>
    </motion.section>
  );
}

/* ---------------- BACK BUTTON ---------------- */
function BackBtn({ onBack }: { onBack: () => void }) {
  return (
    <motion.button
      onClick={onBack}
      className="glass-academic fixed left-4 top-4 z-40 rounded-full px-4 py-2 font-type text-xs uppercase tracking-widest text-sepia-deep"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      ← Menu
    </motion.button>
  );
}

/* ---------------- VIEW 3 JOURNEY ---------------- */
function Journey({ onBack }: { onBack: () => void }) {
  const memories = [
    { img: mem1, title: "First VC!", text: "Masih inget banget canggungnya pas pertama kali kita video call. Awalnya malu-malu dan bingung mau bahas apa, eh tapi obrolan malam itu malah jadi awal mula semuanya." },
    { img: mem2, title: "Kejutan Tahun Baru", text: "Niatnya emang mau ngasih kejutan pas pergantian tahun. Momennya sederhana sih, tapi senyum kamu waktu itu beneran bikin malam tahun barunya kerasa spesial banget." },
    { img: mem3, title: "Random Trip to Jogja", text: "Asli, perjalanan ke pantai di Jogja ini bikin fisik capek banget! badan pegal-pegal, bisa ketawa bareng dengan muka-muka konyol gini bikin trip-nya tetap seru dan worth it buat jadi kenangan." },
    { img: mem4, title: "Fomo Mall23 & Afung", text: "Di Mall 23 kita explore semuanya dan setelah itu kamu nyobain bakso Afung. Waktu kita mau ke Taman Rezeki, datang secara tiba-tiba untuk nonton gratis." },
{ img: mem5, title: "Fav Photo!", text: "Suka banget sama foto ini." },
    { img: mem6, title: "Nyore di Marina", text: "Ini potret di sore hari kita menikmati sunset di pantai marina sambil nyemil." },
    { img: mem7, title: "Terimakasih", text: "09-10-2025. Terimakasih udah ngerayain hari spesialku dan terimakasih juga buat kadonya yaa......" },
    { img: mem8, title: "RATS", text: "Ini awal kita main PS di RATS, banyak game yang coba kita mainin. Ekspresi kamu jujur lucu banget waktu main game \"It Takes Two\", lucu waktu kamu gagal berkali-kali dan akhirnya bisa." },
    { img: mem9, title: "Rusa UNDIP", text: "Entah kenapa, kamu ga takut sama hewan apapun itu sampai aku heran. Inget masa-masa kita kasih makan bareng rusa-rusa disana." },
    { img: mem10, title: "Sushi Go DP Mall", text: "Terimakasih udah ngenalin aku apa itu makanan sushi, tanpa kamu aku gaakan pernah nyoba makanan sushi, ramen, dll." },
    { img: mem11, title: "Kedai Tinari", text: "Kedai kesukaanmu yah?... Di hari itu kamu punya mainan baru untuk style rambutmu, yeayy!!" },
    { video: vid12, title: "Mie Gacoan", text: "Kalo dipikir-pikir kenapa kamu suka banget sama mie? Lucu banget fotonya." },
    { video: vid13, title: "Kedai Pinara", text: "Comfort food menurutku, ini pilihan terakhir tempat makan kalo kita berdua udah bener-bener gaada ide buat makan dimana." },
    { video: vid14, title: "Richeese Factory", text: "Foto imut dengan ayam pedas dan 2 minuman pink." },
    { video: vid15, title: "Merbabu Kitchen", text: "Sebelum kita ke Merbabu Kitchen, kita pernah pesen minum di warung pinggir jalan dan ditinggal pergi karena lama." },
    { video: vid16, title: "Photo Booth APK", text: "Ini Photo Booth pertama kita di APK, makasih yaa udah ngajakin untuk mengabadikan momen disini." },
    { img: mem17, title: "Griya Persada", text: "Ini kita lagi mengisi perut untuk persiapan nonton pentas seni dan kembang api di Bandungan." },
    { video: vid18, title: "Marugame Udon", text: "Dan yap pertama kali aku nyobain yang namanya Marugame Udon, terimakasih yaa..." },
    { img: mem19, title: "Pantai Midodaren", text: "Perjalanan yang sangat capek dan ngantuk, tapi aku seneng karena bisa seneng-seneng sama kamu. Hati-hati ya kalo tidur di motor, hahaha." },
    { img: mem20, title: "Tinggi siapa sih?", text: "Biarkan fakta ini yang menjawab, hahahaha" },
    { img: mem21, title: "Konser Steril", text: "Nemenin kamu nonton band kesukaanmu \"Dewa\" sambil hujan-hujanan." },
    { video: vid22, title: "Sei Sapi", text: "Jadi makanan favorit terbarumu setelah ramen yah?" },
  ];

  return (
    <motion.section
      className="relative min-h-screen w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <BackBtn onBack={onBack} />
      <div className="px-6 pt-24 text-center">
        <h2 className="font-script text-4xl text-sepia-deep">Memory Lane</h2>
        <p className="mt-1 font-type text-xs uppercase tracking-widest text-sepia">drag · swipe · remember</p>
      </div>

      <div className="mt-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-16">
        <div className="flex w-max gap-6 px-[15vw]">
          {memories.map((m, i) => (
            <motion.article
              key={i}
              className="snap-center shrink-0 w-[70vw] max-w-sm rounded-sm bg-cream p-4 pb-8 shadow-2xl"
              style={{ rotate: `${i % 2 === 0 ? -1.5 : 2}deg` }}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * (i % 5), type: "spring", stiffness: 80 }}
              whileHover={{ scale: 1.02, rotate: 0 }}
            >
              {m.video ? (
                <video
                  src={m.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  /* class "aspect-square object-cover" membuat rasio pasti 1:1 tanpa penyok */
                  className="aspect-square w-full object-cover sepia-[0.15] rounded-sm"
                />
              ) : (
                <img
                  src={m.img}
                  alt={m.title}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  /* class "aspect-square object-cover" membuat rasio pasti 1:1 tanpa penyok */
                  className="aspect-square w-full object-cover sepia-[0.15] rounded-sm"
                />
              )}
              <h3 className="mt-4 font-script text-2xl text-sepia-deep">{m.title}</h3>
              <p className="mt-1 font-serif text-base leading-relaxed text-ink/85">{m.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}


/* ---------------- VIEW 4 LETTERS ---------------- */
function Letters({ onBack }: { onBack: () => void }) {
  return (
    <motion.section
      className="relative flex min-h-screen items-center justify-center px-4 py-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <BackBtn onBack={onBack} />
      <motion.div
        className="relative w-full max-w-xl origin-top paper-texture rounded-sm p-8 shadow-2xl sm:p-12"
        initial={{ scaleY: 0.02, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top center" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <p className="font-script text-3xl text-sepia-deep">INDRA KUSUMA WARDHANI</p>
          <div className="mt-6 space-y-4 font-serif text-lg leading-relaxed text-ink/85">
            <p>
              Untuk kamu, Indra Kusuma Wardhani. Selamat ulang tahun yah ke 21 tahunnya, harus sukses kedepannya, 
              makin lancar rejekinya, dilancarkan segala urusannya, dimudahkan mencapai cita citanya, selalu didekatkan 
              dengan orang orang baik, dijadikan pribadi yang lebih baik. selamat ulang tahun yaw yaya!
            </p>
            <p>
              Semoga harimu selalu penuh kebahagiaan dan keberuntungan.
            </p>
            <p className="font-script text-2xl text-rose">Always loving you,</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

/* ---------------- VIEW 5 PLAYLIST ---------------- */
interface PlaylistProps {
  onBack: () => void;
  pauseMain?: () => void; // Diubah jadi opsional (?) agar aman dari crash
  playMain?: () => void;  // Diubah jadi opsional (?) agar aman dari crash
}

function Playlist({ onBack, pauseMain, playMain }: PlaylistProps) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const videoId = "X-EK60rmcQs";

  const post = (func: string) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "*",
    );
  };

  const toggle = () => {
    setPlaying((p) => {
      const next = !p;
      post(next ? "playVideo" : "pauseVideo");
      
      // Menggunakan ?. agar jika props kosong, aplikasi tidak crash
      if (next) {
        pauseMain?.(); 
      } else {
        playMain?.();
      }
      
      return next;
    });
  };

  useEffect(() => {
    const handleYoutubeMessages = (event: MessageEvent) => {
      // Proteksi 1: Pastikan event.origin ada dan berupa string sebelum di-includes
      if (!event.origin || typeof event.origin !== "string" || !event.origin.includes("youtube.com")) {
        return;
      }

      try {
        // Proteksi 2: Cek apakah data berupa string JSON atau sudah berupa objek langsung
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        
        if (data && data.event === "infoDelivery" && data.info && data.info.playerState !== undefined) {
          const playerState = data.info.playerState;
          
          if (playerState === 0) {
            setPlaying(false);
            playMain?.(); 
          }
        }
      } catch (err) {
        // Mengurung seluruh potensi error parsing di sini
      }
    };

    window.addEventListener("message", handleYoutubeMessages);
    
    return () => {
      window.removeEventListener("message", handleYoutubeMessages);
      playMain?.(); // Menggunakan ?. agar aman saat unmount halaman
    };
  }, [playMain]);

  return (
    <motion.section
      className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <BackBtn onBack={onBack} />
      <h2 className="font-script text-4xl text-sepia-deep">First Song</h2>
      <p className="mt-1 mb-10 font-type text-xs uppercase tracking-widest text-sepia">Lagu pertama kenal kamu</p>

      <div className="relative h-72 w-72 sm:h-80 sm:w-80">
        {/* turntable base */}
        <div className="absolute inset-0 rounded-full paper-texture shadow-2xl" />
        {/* vinyl */}
        <motion.div
          className="absolute inset-4 rounded-full"
          style={{
            background:
              "repeating-radial-gradient(circle, oklch(0.15 0.02 40) 0 4px, oklch(0.22 0.03 40) 4px 5px)",
          }}
          animate={{ rotate: playing ? 360 : 0 }}
          transition={playing ? { repeat: Infinity, ease: "linear", duration: 6 } : { duration: 0.5 }}
        >
          <div className="absolute inset-[35%] rounded-full flex items-center justify-center" style={{ background: "radial-gradient(circle, oklch(0.7 0.13 30), oklch(0.45 0.12 25))" }}>
            <span className="font-script text-cream text-sm">love</span>
          </div>
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream" />
        </motion.div>
        {/* tonearm */}
        <motion.div
          className="absolute right-2 top-2 h-40 w-2 origin-top rounded-full bg-sepia-deep shadow-md"
          animate={{ rotate: playing ? 30 : 0 }}
          transition={{ type: "spring", stiffness: 60 }}
        >
          <div className="absolute -bottom-2 -left-2 h-6 w-6 rounded-full bg-sepia-deep" />
        </motion.div>
      </div>

      <motion.button
        onClick={toggle}
        className="mt-12 glass-academic rounded-full px-8 py-3 font-type text-sm uppercase tracking-widest text-sepia-deep"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {playing ? "❚❚  Pause" : "▶  Play"}
      </motion.button>

      <iframe
        ref={iframeRef}
        className="pointer-events-none absolute h-0 w-0 opacity-0"
        src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=0&controls=0`}
        allow="autoplay"
        title="player"
      />
    </motion.section>
  );
}

/* ---------------- VIEW 6 PASSCODE ---------------- */
function Passcode({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [val, setVal] = useState("");
  const [unlocking, setUnlocking] = useState(false);
  const controls = useAnimation();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (val === PASSCODE) {
      setUnlocking(true);
      setTimeout(onSuccess, 800);
    } else {
      await controls.start({ x: [0, -12, 12, -10, 10, -6, 6, 0], transition: { duration: 0.5 } });
      setVal("");
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-vault/40 px-6 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.form
        onSubmit={submit}
        className="glass-academic w-full max-w-sm rounded-2xl p-8"
        initial={{ y: 30, scale: 0.95, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 130, damping: 16 }}
      >
        <motion.div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sepia-deep text-cream"
          animate={unlocking ? { rotate: [0, -20, 0], scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.6 }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {unlocking ? (
              <>
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0" />
              </>
            ) : (
              <>
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 1 1 8 0v4" />
              </>
            )}
          </svg>
        </motion.div>

        <h3 className="mt-5 text-center font-script text-3xl text-sepia-deep">A Quiet Lock</h3>
        <p className="mt-1 text-center font-serif italic text-sepia">whisper the word</p>

        <motion.div animate={controls} className="mt-6">
          <input
            ref={inputRef}
            value={val}
            onChange={(e) => setVal(e.target.value)}
            inputMode="numeric"
            placeholder="• • • •"
            className="w-full rounded-sm bg-parchment/80 px-4 py-3 text-center font-type text-2xl tracking-[0.6em] text-ink shadow-inner outline-none placeholder:text-sepia/40 focus:ring-2 focus:ring-gold"
            style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 28px, oklch(0.6 0.06 50 / 0.15) 28px 29px)" }}
          />
        </motion.div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full border border-sepia/40 py-2.5 font-type text-xs uppercase tracking-widest text-sepia-deep transition hover:bg-sepia/10"
          >
            Close
          </button>
          <button
            type="submit"
            className="flex-1 rounded-full bg-sepia-deep py-2.5 font-type text-xs uppercase tracking-widest text-cream transition hover:bg-ink"
          >
            Submit
          </button>
        </div>
        <p className="mt-4 text-center font-serif text-xs italic text-sepia/70">hint: four little numbers, in order</p>
      </motion.form>
    </motion.div>
  );
}

/* ---------------- VIEW 7 VAULT ---------------- */
function Vault({ onLock }: { onLock: () => void }) {
  return (
    <motion.section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ background: "radial-gradient(ellipse at center, oklch(0.32 0.05 45) 0%, oklch(0.16 0.03 40) 80%)" }}
    >
      {/* ambient glow */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, oklch(0.78 0.16 75 / 0.35), transparent 70%)" }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ repeat: Infinity, duration: 4 }}
      />

      <motion.div
        className="relative z-10 max-w-md text-center"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <p className="font-type text-xs uppercase tracking-[0.4em] text-gold/80">the secret vault</p>
        <h2 className="mt-6 font-script text-4xl text-gold text-glow-gold sm:text-5xl leading-tight">
          Always loving you
        </h2>
        <p className="mt-4 font-serif text-xl italic leading-relaxed text-cream/85">
          hariku terasa luar biasa. Karena kamu, aku belajar melihat keindahan di hal-hal kecil, dan menyadari kalau "rumah" itu nggak selalu soal tempat aja. Aku minta maaf ya, karena ternyata aku gagal buat terus bikin kamu bahagia.
        </p>
        <p className="mt-6 font-script text-3xl text-gold text-glow-gold">Alwan Danny Latif.</p>
      </motion.div>

      <motion.button
        onClick={onLock}
        className="relative z-10 mt-12 rounded-full border border-gold/60 px-8 py-3 font-type text-xs uppercase tracking-[0.3em] text-gold"
        style={{ boxShadow: "0 0 25px oklch(0.78 0.16 75 / 0.4), inset 0 0 15px oklch(0.78 0.16 75 / 0.15)" }}
        whileHover={{ scale: 1.05, boxShadow: "0 0 45px oklch(0.78 0.16 75 / 0.6)" }}
        whileTap={{ scale: 0.96 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        🔒 Lock and Return
      </motion.button>
    </motion.section>
  );
}
