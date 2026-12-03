import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Check, X, Mountain, Landmark } from "lucide-react";
import { DESTINATIONS, DOS } from "@/data/content";
import { useLang } from "@/lib/lang";
import { SectionHead } from "./SectionHead";

const icon = (day) => L.divIcon({ className: "", html: `<span class="solo-pin ${day ? "solo-pin-day" : ""}"></span>`, iconSize: [22, 22], iconAnchor: [11, 11], popupAnchor: [0, -12] });
const CITY = [-7.5684, 110.8228];

const Controller = ({ markers }) => {
  const map = useMap();
  useEffect(() => {
    const on = (e) => {
      const d = DESTINATIONS.find((x) => x.id === e.detail);
      if (!d) return;
      map.flyTo([d.lat, d.lng], d.cat === "daytrip" ? 12 : 16, { duration: 1.2 });
      setTimeout(() => markers.current[d.id]?.openPopup(), 1300);
    };
    window.addEventListener("solo:focus", on);
    return () => window.removeEventListener("solo:focus", on);
  }, [map, markers]);
  return null;
};

const ViewBtns = () => {
  const { tx } = useLang();
  const fly = (ll, z) => window.dispatchEvent(new CustomEvent("solo:view", { detail: { ll, z } }));
  return (
    <div className="absolute top-4 right-4 z-[500] flex flex-col gap-2">
      <button data-testid="map-view-city-btn" onClick={() => fly(CITY, 13)} className="map-chip"><Landmark size={14} />{tx("Kota Solo", "Solo City")}</button>
      <button data-testid="map-view-daytrip-btn" onClick={() => fly([-7.60, 110.98], 10)} className="map-chip"><Mountain size={14} />{tx("Day Trip ± 40 km", "Day Trip ± 40 km")}</button>
    </div>
  );
};

const ViewListener = () => {
  const map = useMap();
  useEffect(() => {
    const on = (e) => map.flyTo(e.detail.ll, e.detail.z, { duration: 1.2 });
    window.addEventListener("solo:view", on);
    return () => window.removeEventListener("solo:view", on);
  }, [map]);
  return null;
};

const DoDont = () => {
  const { t, tx } = useLang();
  const col = (list, ok) => (
    <div data-testid={ok ? "do-list" : "dont-list"} className={`rounded-3xl p-8 border ${ok ? "border-jade/30 bg-jade/5" : "border-red-400/25 bg-red-400/5"}`}>
      <h3 className={`font-serif text-2xl mb-6 ${ok ? "text-jade" : "text-red-300"}`}>{ok ? "Do" : "Don't"}</h3>
      <ul className="space-y-4">
        {list.map((x, i) => (
          <li key={i} className="flex gap-3 text-sm text-sand leading-relaxed">
            <span className={`shrink-0 w-6 h-6 rounded-full grid place-items-center ${ok ? "bg-jade/20 text-jade" : "bg-red-400/20 text-red-300"}`}>{ok ? <Check size={13} /> : <X size={13} />}</span>{t(x)}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="mt-16">
      <p className="kicker mb-3">{tx("ETIKA BERWISATA", "TRAVEL ETIQUETTE")}</p>
      <h3 className="font-serif text-3xl text-ivory mb-8">Do &amp; Don't</h3>
      <div className="grid md:grid-cols-2 gap-6">{col(DOS.do, true)}{col(DOS.dont, false)}</div>
    </div>
  );
};

export const MapSection = () => {
  const { t, tx } = useLang();
  const markers = useRef({});
  return (
    <section id="peta" data-testid="map-section" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHead kicker={tx("PETA INTERAKTIF", "INTERACTIVE MAP")} title={tx("Jelajahi Solo dan Sekitarnya", "Explore Solo and Beyond")} sub={tx("Temukan lokasi terbaik dan rencanakan perjalananmu dengan bijak.", "Find the best spots and plan your trip wisely.")} />
          <div data-testid="map-stats" className="flex gap-8 mb-14 text-sm">
            {[["14", tx("Destinasi", "Destinations")], ["6", tx("Kuliner", "Dishes")], ["6", tx("Paket", "Packages")]].map(([v, l]) => (
              <div key={l}><span className="font-serif text-3xl text-gold">{v}</span><p className="text-muted text-xs uppercase tracking-wider">{l}</p></div>
            ))}
          </div>
        </div>
        <div className="relative rounded-3xl overflow-hidden border border-gold/20 h-[480px] md:h-[560px]" data-testid="solo-leaflet-map">
          <MapContainer center={CITY} zoom={13} scrollWheelZoom={false} className="h-full w-full">
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" className="dark-tiles" />
            {DESTINATIONS.map((d) => (
              <Marker key={d.id} position={[d.lat, d.lng]} icon={icon(d.cat === "daytrip")} ref={(r) => { if (r) markers.current[d.id] = r; }}>
                <Popup><div data-testid={`map-popup-${d.id}`}><strong className="font-serif text-base">{d.name}</strong><p className="!m-0 !mt-1 text-xs">{t(d.short)}</p><p className="!m-0 !mt-1 text-xs opacity-70">{d.loc}</p></div></Popup>
              </Marker>
            ))}
            <Controller markers={markers} />
            <ViewListener />
          </MapContainer>
          <ViewBtns />
        </div>
        <p className="mt-4 text-xs text-muted">{tx("Pin emas = kota Solo, pin hijau = day trip. Koordinat perkiraan.", "Gold pins = Solo city, green pins = day trips. Approximate coordinates.")}</p>
        <DoDont />
      </div>
    </section>
  );
};
