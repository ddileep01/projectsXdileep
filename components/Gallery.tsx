import Image from "next/image";
import { gallery } from "@/lib/content";

type Tile = { src: string; alt: string };

/** One endlessly scrolling row; the tiles are doubled so the loop is seamless. */
function Row({ tiles, reverse, last }: { tiles: Tile[]; reverse?: boolean; last?: boolean }) {
  return (
    <div className={`marquee ${last ? "last" : ""}`}>
      <div className={`track ${reverse ? "rev" : ""}`}>
        {[...tiles, ...tiles].map((t, i) => {
          const dup = i >= tiles.length;
          return (
            <div key={i} className="tile" aria-hidden={dup || undefined}>
              {t.src ? (
                <Image src={t.src} alt={dup ? "" : t.alt} fill sizes="224px" className="cover" />
              ) : (
                <div className="placeholder">
                  <span>{t.alt}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <div className="gallery">
      <Row tiles={gallery.top} />
      <Row tiles={gallery.bottom} reverse last />
    </div>
  );
}
