import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Camera,
  Check,
  Clapperboard,
  Clock,
  Film,
  Mic,
  Minus,
  Sparkles,
  Users,
  Video,
  Zap,
} from "lucide-react";
import packages from "./packages.json";
import {
  fifteenFilms,
  fifteenPhotos,
  weddingFilms,
  weddingPhotos,
} from "./content";
import Gallery from "./Gallery";
import styles from "./celebrations.module.css";

export type CelebrationSlug = keyof typeof packages;
export const celebrationLinks: { slug: CelebrationSlug; label: string }[] = [
  { slug: "fotoscasamentos", label: "Casamento · Foto" },
  { slug: "videoscasamentos", label: "Casamento · Filme" },
  { slug: "fotos15anos", label: "15 Anos · Foto" },
  { slug: "videos15anos", label: "15 Anos · Filme" },
];

const numberFormatter = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 0,
});

function formatPriceParts(value: number) {
  return {
    whole: numberFormatter.format(value),
    cents: ",00",
  };
}

function contact(subject: string) {
  return `https://wa.me/5551980154935?text=${encodeURIComponent(
    `Olá! Gostaria de saber mais sobre ${subject}. Minha data e local do evento são: `,
  )}`;
}

const heroHeadlines: Record<CelebrationSlug, [string, string]> = {
  fotoscasamentos: ["O dia passa rápido,", "as fotos ficam."],
  videoscasamentos: ["Para ouvir esse sim", "de novo."],
  fotos15anos: ["Seus quinze,", "do jeito que você é."],
  videos15anos: ["Uma noite inteira", "para reviver."],
};

const heroBgImages: Record<CelebrationSlug, string> = {
  fotoscasamentos: "/feerfilmes/wedding-hero-photo.jpg?v=2",
  videoscasamentos: "/feerfilmes/wedding-hero-video.jpg?v=2",
  fotos15anos: "/feerfilmes/fifteen-hero-photo.jpg?v=2",
  videos15anos: "/feerfilmes/fifteen-isabela-hero.jpg",
};

const tierSubtitles = [
  "Essencial",
  "Equilíbrio",
  "O Favorito",
  "Experiência Completa",
];

function getFeatureIcon(feature: string, isVideo: boolean) {
  const lower = feature.toLowerCase();
  if (lower.startsWith("não inclui")) return Minus;
  if (lower.includes("hora")) return Clock;
  if (lower.includes("2 fotógrafo") || lower.includes("2 videomaker") || lower.includes("2 filmmaker")) {
    return Users;
  }
  if (lower.includes("fotógrafo")) return Camera;
  if (lower.includes("videomaker") || lower.includes("filmmaker")) return Video;
  if (lower.includes("same day") || lower.includes("prioritária")) return Zap;
  if (lower.includes("ensaio")) return isVideo ? Clapperboard : Camera;
  if (lower.includes("drone")) return Sparkles;
  if (lower.includes("teaser") || lower.includes("filme") || lower.includes("cerimônia na íntegra")) {
    return Film;
  }
  return isVideo ? Check : Check;
}

function renderAdditionIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("ensaio cinematográfico")) {
    return <Clapperboard size={19} aria-hidden="true" />;
  }
  if (lower.includes("ensaio fotográfico")) {
    return <Camera size={19} aria-hidden="true" />;
  }
  if (lower.includes("álbum")) {
    return <BookOpen size={19} aria-hidden="true" />;
  }
  if (lower.includes("hora extra")) {
    return <Clock size={19} aria-hidden="true" />;
  }
  if (lower.includes("drone")) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 10 7 7" />
        <path d="m14 10 3-3" />
        <path d="m10 14-3 3" />
        <path d="m14 14 3 3" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
        <circle cx="5.5" cy="5.5" r="2.5" />
        <circle cx="18.5" cy="5.5" r="2.5" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    );
  }
  if (lower.includes("same day")) {
    return <Zap size={19} aria-hidden="true" />;
  }
  if (lower.includes("depoimentos")) {
    return <Mic size={19} aria-hidden="true" />;
  }
  return <Video size={19} aria-hidden="true" />;
}

export default function CelebrationPage({ slug }: { slug: CelebrationSlug }) {
  const page = packages[slug];
  const wedding = page.event === "casamento";
  const video = page.kind === "video";
  const photos = wedding ? weddingPhotos : fifteenPhotos;
  const films = wedding ? weddingFilms : fifteenFilms;
  const [headlineStart, headlineAccent] = heroHeadlines[slug];
  const heroBgImage = heroBgImages[slug];

  return (
    <div className={styles.site} data-event={page.event} data-kind={page.kind}>
      <a className={styles.skip} href="#conteudo">
        Ir para o conteúdo
      </a>

      <header className={styles.header}>
        <Link
          href="/"
          className={styles.logo}
          aria-label="Feerfilmes, voltar ao início"
        >
          <Image
            src="/feerfilmes/logo.png"
            width={240}
            height={34}
            alt="Feerfilmes"
            priority
          />
        </Link>
      </header>

      <main id="conteudo">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroMedia}>
            <Image
              src={heroBgImage}
              alt={
                wedding
                  ? "Casal celebrando durante a recepção"
                  : "Retrato da debutante"
              }
              fill
              priority
              unoptimized
              sizes="100vw"
              className={
                wedding
                  ? styles.heroPhotoWedding
                  : video
                    ? styles.heroPhotoFifteenVideo
                    : styles.heroPhotoFifteen
              }
            />
          </div>
          <div className={styles.heroShade} />

          <div className={styles.heroCenter}>
            <h1 id="hero-title" className={styles.heroTitle}>
              {headlineStart}{" "}
              <span className={styles.heroAccent}>{headlineAccent}</span>
            </h1>
          </div>
        </section>

        <section
          id="conteudo-portfolio"
          className={styles.portfolio}
          aria-labelledby="portfolio-title"
        >
          <div className={styles.sectionHeader}>
            <h2 id="portfolio-title">
              {video ? "Nossos" : "Nosso"}{" "}
              <span>{video ? "Filmes" : "Portfólio"}</span>
            </h2>
          </div>

          {video ? (
            <div
              className={`${styles.films} ${films.length === 1 ? styles.singleFilm : ""}`}
            >
              {films.map((film, i) => (
                <figure
                  key={film.file}
                  className={`${styles.filmCard} ${wedding && i === 0 && films.length % 2 === 1 ? styles.leadFilm : ""}`}
                >
                  <div className={styles.filmFrame}>
                    {"driveId" in film ? (
                      <>
                      <iframe
                        src={`https://drive.google.com/file/d/${film.driveId}/preview`}
                        title={`${film.title}, ${film.label}`}
                        loading="lazy"
                        allow="autoplay; fullscreen"
                        allowFullScreen
                      />
                      <span className={styles.driveShortcutCover} aria-hidden="true" />
                      </>
                    ) : <video
                      controls
                      playsInline
                      preload="none"
                      poster={"poster" in film && typeof film.poster === "string" ? film.poster : `/feerfilmes/${film.file}.jpg`}
                      aria-label={`${film.title}, ${film.label}`}
                    >
                      <source
                        src={`/feerfilmes/${film.file}.mp4`}
                        type="video/mp4"
                      />
                      Seu navegador não suporta este vídeo.{" "}
                      <a href={`/feerfilmes/${film.file}.mp4`}>
                        Abrir o filme
                      </a>
                      .
                    </video>}
                  </div>
                  <figcaption>
                    <h3>{film.title}</h3>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <Gallery key={slug} photos={photos} />
          )}
        </section>

        <section
          id="planos"
          className={styles.plansSection}
          aria-labelledby="plans-title"
        >
          <div className={styles.sectionHeader}>
            <h2 id="plans-title">
              Nossos <span>Planos</span>
            </h2>
          </div>

          <div className={styles.plansGrid}>
            {page.packages.map((pack, i) => {
              const { whole, cents } = formatPriceParts(pack.price);
              const tierClass =
                [
                  styles.planTier1,
                  styles.planTier2,
                  styles.planTier3,
                  styles.planTier4,
                ][i] ?? styles.planTier1;

              return (
                <article
                  key={pack.name}
                  className={`${styles.planCard} ${tierClass}`}
                >
                  {i === 3 && (
                    <span className={styles.specialRibbon}>ESPECIAL</span>
                  )}

                  <div className={styles.planTop}>
                    <h3 className={styles.planName}>
                      {pack.name.toUpperCase()}
                    </h3>
                    <p className={styles.planSub}>{tierSubtitles[i] ?? ""}</p>
                    <p className={styles.planPrice}>
                      <span>R$ {whole}</span>
                      <sup>{cents}</sup>
                    </p>
                  </div>

                  <div className={styles.planDivider} aria-hidden="true" />

                  <ul className={styles.planFeatures}>
                    {pack.features.map((feature) => {
                      const excluded = feature.startsWith("Não inclui");
                      const includedEpicSession =
                        (slug === "videos15anos" || slug === "fotos15anos") &&
                        pack.name === "Epic" &&
                        feature.startsWith("Ensaio") && feature.includes("incluso");
                      const Icon = getFeatureIcon(feature, video);
                      return (
                        <li
                          key={feature}
                          className={excluded ? styles.featureMuted : undefined}
                        >
                          <Icon size={17} aria-hidden="true" />
                          <span>
                            {includedEpicSession ? (
                              <del>{feature} + R$ 1.500</del>
                            ) : feature}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <a
                    href={contact(
                      `${page.title}, plano ${pack.name} (R$ ${whole}${cents})`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.planButton}
                  >
                    SELECIONAR
                  </a>
                </article>
              );
            })}
          </div>

          <div className={styles.additionsBlock}>
            <p className={styles.additionsTitle}>ADICIONAIS</p>
            <dl className={styles.additionsList}>
              {page.additions.map((extra) => (
                <div key={extra.name} className={styles.additionItem}>
                  <span className={styles.additionIcon}>
                    {renderAdditionIcon(extra.name)}
                  </span>
                  <div className={styles.additionMeta}>
                    <dt>{extra.name}</dt>
                    <dd>{extra.price}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <Link href="/" className={styles.logo} aria-label="Feerfilmes, voltar ao início">
          <Image src="/feerfilmes/logo.png" width={240} height={34} alt="Feerfilmes" />
        </Link>
        <p>© 2026 Feerfilmes. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
