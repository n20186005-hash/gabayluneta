import type { TopicContent } from './topics';

type Stop = {
  name: string;
  href: string;
  stay: string;
  access: string;
};

type Route = {
  id: string;
  label: string;
  title: string;
  color: string;
  time: string;
  plan: string;
  booking: Stop['href'];
  bookingLabel: string;
  stops: Stop[];
};

export const routes: Route[] = [
  {
    id: 'kasaysayan', label: 'Kasaysayan', title: 'Mula sa Bantayog hanggang Fort Santiago', color: '#8a3c3b',
    time: '3–4 oras · Luneta → Intramuros · lakad',
    plan: 'Mag-umpisa sa umaga para may oras sa mga bakuran ng Intramuros. Sundan ang mga tawiran sa Padre Burgos. Kung isang museo lang ang kaya, unahin ang Casa Manila para sa mga silid at kasangkapan ng lumang bahay, o Fort Santiago para sa kasaysayan ni Rizal.',
    booking: 'https://intramuros.gov.ph/hours/', bookingLabel: 'Oras at pagpasok mula sa Intramuros Administration',
    stops: [
      { name: 'Bantayog ni José Rizal', href: '/', stay: '15–25 min', access: 'Magsimula sa likod ng Independence Flagpole, sa gilid ng Luneta na malapit sa Roxas Boulevard. Tingnan ang bantayog mula sa pampublikong daanan.' },
      { name: 'Baluarte de San Diego', href: 'https://intramuros.gov.ph/bsd/', stay: '30–45 min', access: 'Mga 15–25 min na lakad mula sa bantayog, papunta sa Santa Lucia Street. May bayad ang pasok. Unahin bago uminit ang mga bahagi ng pader na walang lilim.' },
      { name: 'Casa Manila', href: 'https://intramuros.gov.ph/sites-museums/', stay: '35–50 min', access: 'Mga 8–12 min na lakad sa loob ng Intramuros papuntang Plaza San Luis. May bayad at sarado tuwing Lunes ayon sa regular na iskedyul.' },
      { name: 'Fort Santiago', href: '/fort-santiago-route/', stay: '45–75 min', access: 'Mga 10–15 min na lakad papuntang Santa Clara Street. May bayad. Tingnan ang huling oras ng pagpasok bago magplano ng pagbisita sa hapon.' },
    ],
  },
  {
    id: 'mga-hardin', label: 'Mga hardin', title: 'Mga hardin at lagoon ng Luneta', color: '#38644e',
    time: '1½–2½ oras · gitnang Luneta · lakad',
    plan: 'Piliin ang maagang umaga o ang mas malamig na bahagi ng hapon. Puwedeng tawirin ang gitnang promenade kapag may saradong hardin. Kung gusto mong makita ang fountain, itanong muna sa visitor center kung may palabas sa araw na iyon.',
    booking: 'https://npdc.gov.ph/rizal-park-2/', bookingLabel: 'Mga landmark at abiso ng NPDC',
    stops: [
      { name: 'Chinese Garden', href: 'https://npdc.gov.ph/rizal-park/chinese-garden/', stay: '20–30 min', access: 'Magsimula sa Chinese Garden, malapit sa open-air auditorium sa gitnang seksiyon. Tingnan ang lagoon at mga pavilion kung bukas ang gate. Kumpirmahin ang pagpasok sa NPDC.' },
      { name: 'Central Lagoon', href: '/luneta-landmarks/', stay: '20–30 min', access: 'Mga 5–10 min na lakad pabalik sa gitnang promenade. Sapat ang pampublikong daanan para makita ang anyong-tubig kahit walang fountain show.' },
      { name: 'Japanese Garden', href: 'https://npdc.gov.ph/rizal-park/japanese-garden/', stay: '20–35 min', access: 'Mga 5–10 min na lakad sa kahabaan ng gitnang seksiyon, patungo sa paanan ng Japanese Garden. Tingnan ang mga tulay at halamang ornamental kung bukas ang gate.' },
    ],
  },
  {
    id: 'baybayin', label: 'Baybayin', title: 'Luneta, Roxas Boulevard at paglubog ng araw', color: '#245d78',
    time: '2–3 oras · Luneta → Malate · lakad',
    plan: 'Kung malinaw ang kanlurang kalangitan, maglaan ng oras sa Baywalk bago lumubog ang araw. May mga bahaging walang direktang tuloy-tuloy na daan sa tabing-dagat. Dumaan sa pampublikong bangketa at mga minarkahang tawiran sa Roxas Boulevard, at bumiyahe sakay kung sarado ang isang bahagi.',
    booking: 'https://npdc.gov.ph/rizal-park/quirino-grandstand/', bookingLabel: 'Gabay ng NPDC sa Quirino Grandstand',
    stops: [
      { name: 'Bantayog ni José Rizal', href: '/', stay: '15–20 min', access: 'Magsimula sa Luneta sa huling bahagi ng hapon. Maglaan ng oras sa tawiran ng Roxas Boulevard.' },
      { name: 'Quirino Grandstand', href: 'https://npdc.gov.ph/rizal-park/quirino-grandstand/', stay: '10–20 min', access: 'Mga 8–15 min na lakad, sa pampublikong bahagi ng Burnham Green. Tingnan mula sa labas, lalo na kung may rally o seremonya.' },
      { name: 'Manila Baywalk', href: '/manila-bay-sunset/', stay: '25–45 min', access: 'Mga 15–25 min na lakad pa-timog via Roxas Boulevard; dagdagan ang oras para sa mga tawiran. Puntahan ang bukas na promenade para sa tanawin ng look.' },
      { name: 'Plaza Rajah Sulayman', href: '/evening-promenade/', stay: '15–25 min', access: 'Mga 5–10 min mula sa seksiyon ng Baywalk sa Malate. Tumawid sa minarkahang tawiran patungo sa liwasan sa harap ng Malate Church. May mga kainan sa paligid para sa hapunan.' },
    ],
  },
  {
    id: 'pamilya', label: 'Pamilya', title: 'Museo, laruan at aquarium', color: '#81601f',
    time: '4–5 oras · silangang Luneta → Manila Bay · lakad',
    plan: 'Unahin ang museo sa pagbubukas at maglaan ng pahinga bago pumunta sa aquarium. Sa maulan o matinding init na araw, laktawan ang palaruan at sumakay mula sa museo papuntang Ocean Park. Kung maikli ang pasensiya ng mga bata, pumili ng isa sa dalawang indoor stop.',
    booking: 'https://manilaoceanpark.com/buy-tickets/', bookingLabel: 'Tiket mula sa Manila Ocean Park',
    stops: [
      { name: 'National Museum of Natural History', href: 'https://reservation.nationalmuseum.gov.ph/', stay: '60–90 min', access: 'Magsimula sa gusali sa may Agrifina Circle. Karaniwang puwedeng dumiretso ang maliliit na grupo. Kailangang magpareserba ang 20 katao pataas nang hindi bababa sa tatlong araw ng trabaho.' },
      { name: 'Children’s Play Garden', href: 'https://npdc.gov.ph/news/2023/11/16/childrens-play-garden-grand-opening/', stay: '25–40 min', access: 'Mga 20–30 min na lakad sa gitna ng parke at sa tawiran ng Roxas Boulevard, patungong Burnham Green. Tanungin ang NPDC tungkol sa gate at patakaran sa araw ng bisita.' },
      { name: 'Manila Ocean Park', href: '/manila-ocean-park/', stay: '90–120 min', access: 'Mga 8–15 min na lakad patungo sa entrance sa likod ng grandstand. May tiket. Tingnan sa opisyal na pahina kung aling mga exhibit o palabas ang kasama sa napiling petsa.' },
    ],
  },
  {
    id: 'antipolo', label: 'Kanayunan', title: 'Talon at mga barangay sa Antipolo', color: '#694e85',
    time: 'Buong araw · Maynila ↔ Antipolo · sasakyan',
    plan: 'Umalis sa Luneta nang maaga. Maglaan ng mga 1½–2½ oras bawat direksiyon, depende sa trapiko at lagay ng daan. Praktikal ang sasakyang may nakaplanong pabalik, lalo na sa Calawis. Kung walang kumpirmadong slot o malakas ang ulan, manatili sa mga puntong bukas at bumalik bago dumilim.',
    booking: 'https://www.mountpurronaturereserve.com/booknow', bookingLabel: 'Direktang reserbasyon sa Mount Purro',
    stops: [
      { name: 'Hinulugang Taktak', href: 'https://www.rizalprovince.ph/pages/tourism-nature.html', stay: '45–60 min', access: 'Magsimula sa Taktak Road sa Barangay Dela Paz. Sa umaga, maglaan ng oras para sa hagdan at tingnan ang talon mula sa nakabukas na viewing area. Kumpirmahin ang access sa lokal na tanggapan bago pumunta.' },
      { name: 'Simbahan ng Boso-Boso', href: 'https://www.rizalprovince.ph/pages/tourism-churches.html', stay: '20–35 min', access: 'Mga 35–60 min na biyahe patungong Old Boso-Boso sa Barangay San Jose. Galangin ang misa at tingnan ang labas kung may seremonya. Magbaon o kumain bago pumunta sa Calawis.' },
      { name: 'Mount Purro Nature Reserve', href: 'https://www.mountpurronaturereserve.com/findus', stay: '2–3 oras o ayon sa slot', access: 'Mga 25–45 min na biyahe paakyat sa Calawis, ayon sa ruta at kondisyon ng daan. Ipatsek sa reserve ang Boso-Boso Road. Mas angkop doon ang MPV o SUV kapag lubak ang daan. Kailangan ang kumpirmadong reservation. Ipaalam sa driver ang oras ng sundo habang may signal pa.' },
    ],
  },
];

export const lunetaGuide: TopicContent = {
  slug: 'luneta-travel-map',
  category: 'laro',
  title: 'Mapa ng Luneta: limang ruta sa Maynila at Antipolo',
  metaTitle: 'Mapa ng Luneta at Rizal Park: 5 Ruta | Gabay Luneta',
  metaDescription: 'Pumili sa limang ruta mula Luneta: Intramuros, mga hardin, Manila Bay, pasyal na pambata at Antipolo. Tingnan ang oras, sakayan at reserbasyon.',
  intro: 'Pumili ng ruta batay sa oras at kasama mo. Tatlo hanggang apat na hinto ang bawat lakad sa Luneta, Intramuros o Manila Bay. May hiwalay na buong araw para sa talon at mga barangay sa Antipolo.',
  sections: [],
  faq: [
    { q: 'Ano ang sulit puntahan kung dalawang oras lang sa Luneta?', a: 'Magsimula sa Bantayog ni José Rizal at maglakad sa Central Lagoon. Pumili ng isang bukas na hardin at maglaan ng panahon para makabalik sa LRT-1 United Nations Station.' },
    { q: 'Aling ruta ang puwedeng gawin nang walang kotse?', a: 'Ang apat na ruta sa Maynila ay puwedeng lakarin mula sa Luneta o Intramuros. Gamitin ang United Nations Station bilang pasukan sa silangang Luneta. Para sa Calawis, mag-ayos ng sasakyan at sundo bago umalis.' },
    { q: 'Saan puwedeng pumunta kasama ang bata kapag umuulan?', a: 'Pumili sa National Museum of Natural History at sa mga indoor exhibit ng Manila Ocean Park. Alamin muna kung bukas ang pasilidad at kung anong mga exhibit ang kasama sa tiket ng aquarium.' },
    { q: 'Kailangan bang magpareserba para sa Antipolo day trip?', a: 'Oo para sa Mount Purro Nature Reserve. Hintayin ang kumpirmasyon bago isama sa ruta. Para sa talon, tingnan ang mga abiso sa access bago bumiyahe, lalo na pagkatapos ng malakas na ulan.' },
  ],
  related: ['paano-pumunta', 'half-day-luneta', 'pamilyang-may-bata'],
  updated: '2026-12-28',
};
