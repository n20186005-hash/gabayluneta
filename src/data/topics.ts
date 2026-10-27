/**
 * gabayluneta.com — registry ng mga long-tail na gabay-pasyal.
 *
 * Ang file na ito ang nag-iisang pinagmumulan ng nilalaman para sa mga
 * independiyenteng pahina sa ilalim ng /[topic]. Bawat entry ay may sariling
 * Title, H1, meta description, panimulang talata, mga seksyon, FAQ, at mga
 * kaugnay na pahina para sa internal linking.
 *
 * Patakaran: hindi komersyal at educational ang tono. Inilalarawan ang mga URI
 * ng pasilidad at pagkain (hindi partikular na tatak), at ang mga oras/presyo/
 * availability ay "kumpirmahin sa mismong araw" — walang kathang-isip na detalye.
 */

export type TopicCategory = 'pagdalaw' | 'kasaysayan' | 'kain' | 'laro';

export interface TopicSection {
  id: string;
  title: string;
  body: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicContent {
  slug: string;
  category: TopicCategory;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  updated: string;
  sections: TopicSection[];
  faq: TopicFaq[];
  related: string[];
}

export const CATEGORY_LABELS: Record<TopicCategory, string> = {
  pagdalaw: 'Pagdalaw at praktikal na gabay',
  kasaysayan: 'Kasaysayan at kultura',
  kain: 'Kain at inom sa paligid',
  laro: 'Laro at itinerary'
};

export const topics: TopicContent[] = [
  /* ============================ PAGDALAW ============================ */
  {
    slug: 'paano-pumunta',
    category: 'pagdalaw',
    title: 'Paano pumunta sa Bantayog ni Rizal',
    metaTitle: 'Paano Pumunta sa Bantayog ni Rizal (Luneta): Mula NAIA, LRT at Intramuros',
    metaDescription: 'Detalyadong ruta papuntang Bantayog ni José Rizal sa Luneta, Maynila — mula NAIA, LRT-1 United Nations Avenue, jeepney, at Roxas Boulevard. Address at coordinates para sa navigation app.',
    intro: 'Ang Bantayog ni Rizal ay nasa 1225 Roxas Boulevard, Ermita, Maynila, sa pusod ng Rizal Park (Luneta). Madaling maabot ito mula sa airport, tren, at iba pang bahagi ng Maynila — gamitin ang "Rizal Monument" bilang destination sa iyong navigation app para tumama sa memorial mismo.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'mula-naia',
        title: 'Mula NAIA (Paliparang pandaigdig ng Maynila)',
        body: 'Para sa bisitang may bagahe, pinakadiresto ang door-to-door na taxi o ride-hailing papuntang "Rizal Monument, Roxas Boulevard, Ermita." Kung pampublikong transportasyon, ang karaniwang kombinasyon ay airport shuttle o point-to-point bus papuntang bahagi ng Maynila, pagkatapos ay LRT-1 o jeepney papuntang T.M. Kalaw at Rizal Park. Maglaan ng dagdag na oras tuwing rush hour at pagkatapos ng flight.'
      },
      {
        id: 'lrt-un',
        title: 'LRT-1 United Nations Avenue',
        body: 'Pinakamalinaw na ruta para sa karamihan: sumakay ng LRT-1 at bumaba sa United Nations Avenue station sa Taft Avenue. Mula roon, tumuloy pakanluran (west) sa direksiyon ng T.M. Kalaw at Rizal Park. Maaaring lakarin sa loob ng 10–15 minuto, o paikliin sa jeepney/taxi depende sa init, ulan, o mobility needs.'
      },
      {
        id: 'jeepney-bus',
        title: 'Jeepney, city bus at Roxas Boulevard',
        body: 'Maraming jeepney at city bus ang dumadaan sa Taft Avenue, T.M. Kalaw, Mabini, at Roxas Boulevard. Sabihin sa drayber na sa "Luneta" o "Rizal Monument" ka bababa. Maaaring magbago ang aktuwal na ruta dahil sa road closure o event, kaya mas mainam ang navigation app sa mismong araw ng biyahe.'
      },
      {
        id: 'kung-magmamaneho',
        title: 'Kung magmamaneho',
        body: 'Walang malaking dedicated visitor lot sa mismong paanan ng monumento. Ang mga uri ng paradahan sa paligid ay paid open lot, paradahan ng hotel at commercial building, at paradahan ng mall. Dumating nang mas maaga tuwing may event dahil mabilis mapuno ang paligid ng Luneta at Quirino Grandstand.'
      }
    ],
    faq: [
      { q: 'Anong istasyon ng LRT ang pinakamalapit sa Bantayog ni Rizal?', a: 'Ang United Nations Avenue station ng LRT-1 sa Taft Avenue ang pinakapraktikal na babaan. Mula roon, maglakad pakanluran patungong T.M. Kalaw at Rizal Park.' },
      { q: 'Pwede bang lakarin mula Intramuros?', a: 'Oo, pero mahaba ito (humigit-kumulang 2–3 km). Mas praktikal ang jeepney, taxi, o ride-hailing mula Intramuros papuntang Luneta, lalo na kung mainit o may bagahe.' },
      { q: 'Ano ang eksaktong address para sa navigation app?', a: '1225 Roxas Boulevard, Ermita, Maynila 1000, Kalakhang Maynila, Pilipinas · coordinates 14.5817917, 120.9770458.' },
      { q: 'Gaano katagal ang biyahe mula NAIA?', a: 'Humigit-kumulang 30–60 minuto depende sa terminal at traffic. Maglaan ng dagdag na oras tuwing rush hour at pagkatapos ng flight.' }
    ],
    related: ['paradahan-luneta', 'pinakamagandang-oras', 'intramuros-day-trip', 'oras-at-ticket']
  },
  {
    slug: 'paradahan-luneta',
    category: 'pagdalaw',
    title: 'Paradahan at traffic control sa paligid ng Luneta',
    metaTitle: 'Paradahan sa Luneta at Bantayog ni Rizal: Paid Lots, Mall at Traffic Tips',
    metaDescription: 'Saan pwede mag-park malapit sa Bantayog ni Rizal at Rizal Park — paid open lots, hotel at mall parking, at mga tips sa traffic control tuwing may event sa Luneta.',
    intro: 'Walang malaking dedicated visitor parking sa mismong paanan ng Bantayog ni Rizal. Ang pinakapraktikal na plano ay ang mga paid parking sa paligid ng Luneta, Quirino Grandstand, mga kalapit na hotel, at mall — at ang pagdating nang mas maaga tuwing may malaking programa.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'wala-sa-monumento',
        title: 'Bakit wala sa mismong monumento',
        body: 'Ang monumento ay nasa bukas na hardin ng Rizal Park, kaya hindi praktikal ang curbside parking sa Roxas Boulevard. Huwag umasa sa pagbaba nang basta-basta sa harap ng memorial — may mga pedestrian zone, ceremonial area, at security post sa paligid.'
      },
      {
        id: 'mga-uri',
        title: 'Mga uri ng paradahan sa paligid',
        body: 'Ang mga opsyon ay: paid open lot sa gilid ng Luneta at Quirino Grandstand, paradahan ng hotel at commercial building sa Roxas Boulevard, at basement parking ng mga kalapit na mall. Nag-iiba ang availability at presyo, lalo na kapag may event o holiday.'
      },
      {
        id: 'traffic-event',
        title: 'Traffic control tuwing may event',
        body: 'Ang Luneta ay venue ng mga malalaking pagdiriwang (hal. Rizal Day, concert, at civic event). Sa mga araw na ito, may road closure at rerouting sa Roxas Boulevard at T.M. Kalaw. Mas mainam ang pampublikong transportasyon, o kaya ay iwasan ang oras ng peak ng programa.'
      },
      {
        id: 'plan-b',
        title: 'Plan B bago magmaneho',
        body: 'Kung maaari, pagka-central ang LRT-1 o ride-hailing para hindi na kailangang maghanap ng slot. Kung kailangang magmaneho, pumili ng mall o hotel parking na malapit sa T.M. Kalaw para maikling lakad lang papuntang monumento.'
      }
    ],
    faq: [
      { q: 'May libre bang parking sa Luneta?', a: 'Karaniwang bayad ang mga parking sa paligid ng Rizal Park at Quirino Grandstand. Walang malaking libreng visitor lot sa mismong monumento.' },
      { q: 'Saan pinakamalapit na mall parking?', a: 'Ang Robinsons Place Manila (Ermita) at SM City Manila ay may basement parking at nasa maikling biyahe mula Luneta. Kumpirmahin ang oras at presyo sa mismong araw.' },
      { q: 'Mahigpit ba ang traffic tuwing Rizal Day?', a: 'Oo. Tuwing Disyembre 30 ay may road closure at security checkpoint sa paligid ng Luneta. Asahan ang mabagal na biyahe at mas mainam ang maagang pagpunta.' },
      { q: 'Pwede bang mag-drop-off lang?', a: 'Oo, pero maaaring ilipat ang drop-off point kapag may programa. Sabihin sa drayber ang "Rizal Monument, Roxas Boulevard, Ermita" at maglaan ng lakad mula sa kalapit na kalsada.' }
    ],
    related: ['paano-pumunta', 'oras-at-ticket', 'pinakamagandang-oras', 'manila-bay-sunset']
  },
  {
    slug: 'pinakamagandang-oras',
    category: 'pagdalaw',
    title: 'Pinakamagandang oras at panahon para bisitahin',
    metaTitle: 'Pinakamagandang Oras sa Luneta: Best Time, Sunset at Climate Guide',
    metaDescription: 'Kailan pinakamainam bumisita sa Bantayog ni Rizal at Rizal Park — maagang umaga, golden hour, Manila Bay sunset, at quarter-by-quarter climate guide para sa Maynila.',
    intro: 'Outdoor ang karanasan sa Bantayog ni Rizal, kaya ang init, halumigmig, at tsansa ng ulan ang pinakapraktikal na impormasyon bago ka lumabas. Ang maagang umaga at huling bahagi ng hapon ay may banayad na liwanag at mas komportable.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'umaga-hapon',
        title: 'Maagang umaga o huling hapon',
        body: 'Ang pinakakomportable na oras ay bago mag-9:00 AM at pagkalipas ng 4:00 PM. Banayad ang init at mas maganda ang sidelight sa granite at bronze ng monumento. Sa tanghali, maghanda sa init at biglaang ulan.'
      },
      {
        id: 'sunset',
        title: 'Sunset sa Manila Bay',
        body: 'Tuwing hapon, maaaring pagsamahin ang monumento at ang Manila Bay sunset sa dulo ng Roxas Boulevard. Isang maikling lakad o short ride lamang mula Luneta ang baywalk — bagay para sa larawan at para sa pagtapos ng araw.'
      },
      {
        id: 'quarter',
        title: 'Climate guide bawat quarter',
        body: 'Q1 (Enero–Marso): tuyo at bahagyang malamig, mainam para sa buong araw na lakad. Q2 (Abril–Hunyo): pinakamainit, pumunta nang maaga. Q3 (Hulyo–Setyembre): tag-ulan, unahin ang mga museo. Q4 (Oktubre–Disyembre): mas kaaya-aya, pero matao tuwing holiday.'
      },
      {
        id: 'iwas-tanghali',
        title: 'Iwas sa tanghali',
        body: 'Kung maaari, ilipat sa tanghali ang pagkain o indoor na stop (museum, mall). Ang lilim at bangko sa parke ay limitado sa pinakamainit na bahagi ng araw, kaya magdala ng sariling tubig at payong.'
      }
    ],
    faq: [
      { q: 'Anong oras bukas ang monumento?', a: 'Nakalista sa Google Maps ang monumento bilang bukas nang 24 oras (sinuri 2026-10-18). Hindi ito garantiya ng access sa lahat ng bahagi ng Rizal Park; kumpirmahin ang gate at event restrictions sa NPDC.' },
      { q: 'Kailan ang pinakamagandang liwanag para sa larawan?', a: 'Bago mag-9:00 AM at huling bahagi ng hapon (golden hour). Ang sunset sa Manila Bay naman ay pinakamaganda tuwing 5:30–6:30 PM, depende sa buwan.' },
      { q: 'Maputik ba tuwing tag-ulan?', a: 'Tuwing Q3 (Hulyo–Setyembre) ay madalas na pag-ulan sa hapon. Maaaring magbago ang lagay ng lawn at daanan pagkatapos ng malakas na ulan.' },
      { q: 'Matao ba tuwing weekend?', a: 'Oo, lalo na sa hapon at gabi tuwing weekend at holiday. Mas tahimik ang umaga ng weekday.' }
    ],
    related: ['kung-umulan', 'photography-guide', 'manila-bay-sunset', 'oras-at-ticket']
  },
  {
    slug: 'pamilyang-may-bata',
    category: 'pagdalaw',
    title: 'Gabay sa pagbisita kasama ang mga bata',
    metaTitle: 'Bantayog ni Rizal kasama ang mga Bata: Family Visit Tips at Stroller Guide',
    metaDescription: 'Paano bisitahin ang Bantayog ni José Rizal at Rizal Park kasama ang pamilya — stroller, lilim, banyo, at kid-friendly na ruta na may maikling lakad lamang.',
    intro: 'Ang Rizal Park ay patag at malawak, kaya praktikal ito para sa pamilya na may bata. Ang susi ay ang maikling ruta, madalas na hinto sa lilim, at pag-iwas sa tanghali.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'stroller',
        title: 'Stroller at wheelchair',
        body: 'Ang pangunahing daanan sa paligid ng monumento ay patag at sementado, kaya karaniwang kayang tahakin ng stroller at wheelchair. Maglaan ng dagdag na oras at humanap ng lilim at bangko sa gitna ng lakad.'
      },
      {
        id: 'ruta-bata',
        title: 'Kid-friendly na ruta',
        body: 'Simulan sa monument grounds, pagkatapos ay maikling ikot sa mga hardin at lawn. Pumili ng isang museum o ang open space para tumakbo ang mga bata. Maglaan ng 1.5–2 oras lamang para hindi mapagod.'
      },
      {
        id: 'banyo-tubig',
        title: 'Banyo, tubig at pahingahan',
        body: 'May mga pampublikong banyo at bangko sa loob at paligid ng parke. Magdala ng sariling tubig, tissue, at meryenda — nag-iiba ang oras ng serbisyo ng banyo at limitado ang refill station.'
      },
      {
        id: 'iwas-tanghali',
        title: 'Iwas sa pinakamainit na oras',
        body: 'Pumunta bago mag-9:00 AM o pagkalipas ng 4:00 PM. Kapag tanghali, gamitin ang lilim at bangko, o kaya ay lumipat sa indoor na museum o mall para magpahinga.'
      }
    ],
    faq: [
      { q: 'Libre bang pumasok ang bata?', a: 'Oo. Pampublikong parke ang Rizal Park at karaniwang libre ang pagpasok sa monumento. Walang hiwalay na ticket para sa bata.' },
      { q: 'May lugar ba para tumakbo ang mga bata?', a: 'May mga lawn at open space sa Luneta, pero bantayan ang mga daanan at ceremonial area. Ang mga hardin ay mainam para sa maikling lakad.' },
      { q: 'Saan pwede mag-merienda?', a: 'May mga convenience store sa paligid at food court sa kalapit na mall. Magdala ng sariling snack at tubig para hindi maputol ang lakad.' },
      { q: 'Ligtas ba para sa pamilya?', a: 'May seguridad at first-aid point sa parke. Sa gabi, manatili sa maayos na ilaw na bahagi at sa tabi ng Roxas Boulevard.' }
    ],
    related: ['accessibility-luneta', 'manila-ocean-park', 'half-day-luneta', 'kaligtasan-turista']
  },
  {
    slug: 'accessibility-luneta',
    category: 'pagdalaw',
    title: 'Accessibility at wheelchair guide',
    metaTitle: 'Accessibility sa Luneta: Wheelchair, PWD at Senior Guide',
    metaDescription: 'Gabay sa accessibility ng Bantayog ni Rizal at Rizal Park para sa wheelchair, PWD, at matatanda — patag na daanan, lilim, banyo, at pinakamaikling ruta.',
    intro: 'Ang pangunahing daanan sa paligid ng monumento ay patag at sementado, kaya karaniwang kayang tahakin ng wheelchair, walker, at stroller. Maglaan ng dagdag na oras at humanap ng lilim at bangko.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'daanan',
        title: 'Patag at sementadong daanan',
        body: 'Ang memorial grounds at mga pangunahing path ng Rizal Park ay inuunawang accessible. Iwasan ang mga lawn at gravel area kapag gumagamit ng wheelchair; manatili sa sementadong loop sa paligid ng monumento.'
      },
      {
        id: 'drop-off',
        title: 'Drop-off at parking',
        body: 'Ang pinakapraktikal ay ang drop-off malapit sa pasukan mula Roxas Boulevard o T.M. Kalaw. Para sa parking, gamitin ang paid lot o mall basement na may ramp — kumpirmahin ang availability sa mismong araw.'
      },
      {
        id: 'banyo',
        title: 'Pampublikong banyo',
        body: 'May mga banyo sa loob at paligid ng parke, ngunit maaaring may maliit na bayad at nag-iiba ang oras ng serbisyo. Magdala ng sariling tissue at hand sanitizer, at itanong sa park staff kung saan ang pinakamalapit na accessible na banyo.'
      },
      {
        id: 'maikling-ruta',
        title: 'Pinakamaikling ruta',
        body: 'Mula sa drop-off, diretso sa monument loop, bangko sa lilim, at paglabas. Iwasan ang oras na matao at mainit. Magtanong sa park staff para sa pinakamaikling accessible na ruta araw-araw.'
      }
    ],
    faq: [
      { q: 'Accessible ba ang Luneta para sa wheelchair?', a: 'Oo, ang pangunahing daanan sa paligid ng monumento ay patag at sementado. Ilang bahagi ng parke (lawn, garden path) ay hindi ideal para sa wheelchair.' },
      { q: 'May ramp ba sa mga banyo?', a: 'Maaaring magkaiba ang bawat facility. Itanong sa park staff kung saan ang pinakamalapit na accessible na banyo bago maglakad.' },
      { q: 'Mabagal ba ang lakad mula LRT?', a: 'Humigit-kumulang 10–15 minuto mula United Nations Avenue station. Maaaring paikliin sa jeepney o taxi kung may mobility limitation.' },
      { q: 'Mainit ba para sa matatanda?', a: 'Oo tuwing tanghali. Pumunta nang maaga o sa hapon, at maglaan ng madalas na hinto sa lilim at bangko.' }
    ],
    related: ['pamilyang-may-bata', 'paano-pumunta', 'paradahan-luneta', 'kaligtasan-turista']
  },
  {
    slug: 'kaligtasan-turista',
    category: 'pagdalaw',
    title: 'Kaligtasan at mga paalala para sa turista',
    metaTitle: 'Kaligtasan sa Luneta: Safety Tips at Paalala para sa Turista',
    metaDescription: 'Mga praktikal na safety tips sa Bantayog ni Rizal at Rizal Park — pag-iingat sa gamit, pedicab, street vendor, at gabi; at kung saan humingi ng tulong.',
    intro: 'Ang Luneta ay bukas at mataong pampublikong espasyo sa pusod ng Maynila. Karaniwang ligtas ito para sa turista, ngunit gaya ng anumang urban park, may mga praktikal na paalala para hindi maabala ang iyong biyahe.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'gamit',
        title: 'Ingatan ang gamit',
        body: 'Panatilihing nakabantay ang bag at gadget, lalo na sa mataong oras at sa tabi ng Roxas Boulevard. Iwasang iwan ang gamit sa bangko habang naglalakad. Ang pickpocket ay bihirang pero posibleng risk sa anumang tourist spot.'
      },
      {
        id: 'vendor-pedicab',
        title: 'Vendor at transportasyon',
        body: 'Maraming street vendor at pedicab sa paligid. Itakda nang maaga ang presyo bago sumakay o bumili, at huwag magbigay ng impormasyong personal. Para sa mas tiyak na biyahe, mas mainam ang ride-hailing app kaysa sa pakikipagtawarang pampalakad.'
      },
      {
        id: 'gabi',
        title: 'Gabing pagbisita',
        body: 'Ang monumento ay bukas nang 24 oras, ngunit sa gabi ay manatili sa maayos na ilaw na bahagi at sa tabi ng Roxas Boulevard. Uwi nang hindi napakalalim ang gabi, lalo na kung mag-isa.'
      },
      {
        id: 'tulong',
        title: 'Saan humingi ng tulong',
        body: 'May seguridad at first-aid point sa parke para sa agarang pangangailangan. Para sa mas malalaking emergency, ang mga ospital ng Maynila ay maikling biyahe mula sa Luneta.'
      }
    ],
    faq: [
      { q: 'Ligtas ba ang Luneta para sa turista?', a: 'Karamihan ay ligtas sa umaga at hapon. Mag-ingat sa gamit, sa street vendor, at sa gabi — manatili sa maayos na ilaw na bahagi.' },
      { q: 'May police o security ba?', a: 'Oo, may park security at first-aid point sa loob at paligid ng Rizal Park. Para sa emergency, tumawag ng lokal na emergency number.' },
      { q: 'Pwede bang maglakad galing Intramuros sa gabi?', a: 'Hindi inirerekomenda nang mag-isa. Mas mainam ang taxi o ride-hailing tuwing gabi, lalo na kung may bagahe.' },
      { q: 'Paano iwas sa scam?', a: 'Itakda ang presyo bago bumili o sumakay, huwag magbigay ng personal na impormasyon, at gamitin ang ride-hailing app para sa mas tiyak na biyahe.' }
    ],
    related: ['paano-pumunta', 'evening-promenade', 'pamilyang-may-bata', 'manila-bay-sunset']
  },
  {
    slug: 'photography-guide',
    category: 'pagdalaw',
    title: 'Photography guide sa Bantayog ni Rizal',
    metaTitle: 'Photography Guide: Best Angles, Golden Hour at Drone Rules sa Luneta',
    metaDescription: 'Best angles at golden hour para kumuha ng larawan sa Bantayog ni José Rizal — frontal view, side light sa granite at bronze, Manila Bay sunset, at mga patakaran sa tripod at drone.',
    intro: 'Ang monumento ay isa sa mga pinakaphotographed na pasyalan sa Maynila. Ang sikreto ay ang oras at ang anggulo: ang maagang umaga at golden hour ang nagbibigay ng pinakamagandang liwanag sa granite at bronze.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'anggulo',
        title: 'Pinakamagandang anggulo',
        body: 'Ang frontal na tanawin mula sa Roxas Boulevard side ang pinakaklasiko. Para sa side light, pumunta sa bandang 8:00 AM o 4:30 PM kung kailan mababa ang araw at nahahagip nito ang texture ng granite at bronze.'
      },
      {
        id: 'golden-hour',
        title: 'Golden hour at sunset',
        body: 'Sa huling bahagi ng hapon, ang monumento ay nahahagip ng mainit na liwanag mula sa direksiyon ng Manila Bay. Maaari ring pagsamahin ang larawan at ang sunset sa baywalk na nasa maikling lakad lamang.'
      },
      {
        id: 'tripod-drone',
        title: 'Tripod at drone',
        body: 'Para sa karaniwang personal na pagkuha ng larawan, pinapayagan ito sa pampublikong bahagi ng parke. Ngunit para sa tripod at lalo na para sa drone o komersyal na shoot, suriin muna ang kasalukuyang patakaran ng NPDC — may mga bahagi ng parke na ginagamit para sa opisyal na seremonya.'
      },
      {
        id: 'respeto',
        title: 'Igalang ang guwardiya at ceremonial area',
        body: 'Huwag umakyat o sumandal sa monumento at sa mga plake. Igalang ang mga nakatalagang guwardiya, ceremonial areas, at pansamantalang harang kapag may opisyal na programa.'
      }
    ],
    faq: [
      { q: 'Pwede bang mag-drone sa Luneta?', a: 'Huwag mag-akyat ng drone nang hindi nasuri ang patakaran ng NPDC. Ang Rizal Park ay malapit sa mga opisyal na facility, kaya mahigpit ang usapin ng drone at aerial shoot.' },
      { q: 'Anong oras pinakamaganda para mag-shoot?', a: 'Bago mag-9:00 AM at huling bahagi ng hapon (golden hour). Ang sunset sa Manila Bay ay pinakamaganda tuwing 5:30–6:30 PM.' },
      { q: 'Pwede bang sumandal sa monumento?', a: 'Hindi inirerekomenda. Ang paulit-ulit na paghipo ay nagpapabilis ng pagkasira ng bato at metal, at may mga guwardiyang nagbabantay.' },
      { q: 'May bayad ba para sa photo shoot?', a: 'Ang karaniwang personal na pagkuha ay libre. Para sa komersyal o prenup shoot, kumpirmahin ang permit sa NPDC.' }
    ],
    related: ['pinakamagandang-oras', 'manila-bay-sunset', 'motto-stella', 'kaligtasan-turista']
  },
  {
    slug: 'oras-at-ticket',
    category: 'pagdalaw',
    title: 'Oras, ticket at guided tour',
    metaTitle: 'Oras, Ticket at Guided Tour ng Bantayog ni Rizal',
    metaDescription: 'Walang entrance fee sa Bantayog ni Rizal at Rizal Park — karaniwang libre ang pagpasok. Alamin ang oras, kung may guided tour, at kung paano kumpirmahin ang mga detalye bago bumisita.',
    intro: 'Karaniwang libre ang pagpasok sa Rizal Park at walang hiwalay na ticket para sa monumento. Maaaring may sariling singil o patakaran ang ilang espesyal na aktibidad o pasilidad sa paligid.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'libre',
        title: 'Walang hiwalay na ticket',
        body: 'Ang general admission sa Rizal Park ay karaniwang libre, at ang monumento mismo ay bukas sa publiko nang walang bayad. Ang guided tour, espesyal na event, o ibang attraction (hal. museum) ay maaaring may hiwalay na patakaran.'
      },
      {
        id: 'oras',
        title: 'Oras ng pagbubukas',
        body: 'Nakalista sa Google Maps ang monumento bilang bukas nang 24 oras (sinuri 2026-10-18). Hindi ito garantiya ng access sa buong parke — kumpirmahin ang gate at event restrictions sa NPDC bago bumiyahe.'
      },
      {
        id: 'guided-tour',
        title: 'Guided tour',
        body: 'May mga group tour at educational visit na inoorganisa ng ibang group o school. Para sa opisyal na guided tour, kumpirmahin sa NPDC o sa visitor center ng parke kung may available sa mismong araw.'
      },
      {
        id: 'kumpirma',
        title: 'Kumpirmahin bago bumisita',
        body: 'Ang mga oras, access, at patakaran ay maaaring magbago dahil sa event, maintenance, o ceremonial activity. Suriin ang opisyal na advisory ng NPDC sa araw ng iyong pagpunta.'
      }
    ],
    faq: [
      { q: 'May entrance fee ba sa Bantayog ni José Rizal?', a: 'Karaniwang libre ang pagpasok sa Rizal Park at walang hiwalay na bayad para sa monumento.' },
      { q: 'Anong oras sarado ang Luneta?', a: 'Ang monumento ay nakalista bilang bukas nang 24 oras, ngunit ang ibang bahagi ng parke at pasilidad ay may sariling oras. Kumpirmahin sa NPDC.' },
      { q: 'Pwede bang magpa-guided tour?', a: 'Maaaring may group tour na inoorganisa ng ibang group. Para sa opisyal na tour, tanong sa NPDC o sa visitor center.' },
      { q: 'May student o senior discount ba?', a: 'Dahil libre ang general admission, wala itong ticket na may discount. Ang ibang attraction sa paligid ay may sariling patakaran.' }
    ],
    related: ['paano-pumunta', 'pinakamagandang-oras', 'paradahan-luneta', 'half-day-luneta']
  },
  {
    slug: 'kung-umulan',
    category: 'pagdalaw',
    title: 'Kung umulan: rainy day plan sa Luneta',
    metaTitle: 'Kung Umuan sa Luneta: Rainy Day Plan at Indoor Alternatives',
    metaDescription: 'Anong gagawin kung umulan habang nasa Bantayog ni Rizal — lumipat sa museum sa gilid ng parke o sa malalapit na mall, at bumalik kapag humupa ang ulan.',
    intro: 'Tuwing tag-ulan at high tide, mabilis mapuno ang drainage sa mababang bahagi ng lungsod. Kung umulan habang nasa Luneta, ang pinakapraktikal ay lumipat sa indoor na stop at bumalik kapag humupa ang ulan.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'museum',
        title: 'Museo sa gilid ng parke',
        body: 'Ang National Museum complex (Anthropology at Fine Arts) ay nasa gilid mismo ng Rizal Park. Mainam itong alternatibo kapag umuulan — may kultural at sining na konteksto, at air-conditioned ang karamihan ng gallery.'
      },
      {
        id: 'mall',
        title: 'Mall at hotel',
        body: 'Ang Robinsons Place Manila at SM City Manila ay nasa maikling biyahe mula Luneta. Pwede itong maging pahingahan, kainan, at shopping stop habang hinihintay humupa ang ulan.'
      },
      {
        id: 'iwas-lawn',
        title: 'Iwas sa bukas na lawn',
        body: 'Lumipat mula sa bukas na lawn tuwing may kulog at kidlat. Ang mga daanan ay maaaring mabilis basain; magdala ng sariling payong at extra shirt.'
      },
      {
        id: 'balik',
        title: 'Bumalik kapag humupa',
        body: 'Ang ulan sa Maynila ay kadalasang panandalian sa hapon. Kung maaari, bumalik sa monumento pagkatapos ng ulan para sa mas preskong hangin at mas kaunting tao.'
      }
    ],
    faq: [
      { q: 'Sarado ba ang Luneta kapag umuulan?', a: 'Hindi sarado ang parke, pero ang bukas na bahagi ay mababasa. Mas mainam ang indoor na museum o mall habang umaapaw ang ulan.' },
      { q: 'Anong museum ang malapit?', a: 'Ang National Museum of Anthropology at National Museum of Fine Arts ay nasa gilid ng Rizal Park, sa tapat ng T.M. Kalaw.' },
      { q: 'May masisilungan ba sa parke?', a: 'May mga puno at bangko, pero limitado. Para sa matinding ulan, lumipat sa museum o mall.' },
      { q: 'Kailan humuhupa ang ulan sa Maynila?', a: 'Sa tag-ulan (Hulyo–Setyembre), kadalasang panandalian ang ulan sa hapon. Suriin ang PAGASA advisory bago bumiyahe.' }
    ],
    related: ['pinakamagandang-oras', 'rainy-day-indoor', 'paano-pumunta', 'half-day-luneta']
  },

  /* ============================ KASAYSAYAN ============================ */
  {
    slug: 'si-jose-rizal',
    category: 'kasaysayan',
    title: 'Si José Rizal: buhay at ang kilusan para sa kalayaan',
    metaTitle: 'Si José Rizal: Buhay, Mga Akda at Ang Kilusan para sa Kalayaan ng Pilipinas',
    metaDescription: 'Kilalanin si Dr. José Rizal — pambansang bayani ng Pilipinas, ang kanyang mga akda (Noli Me Tángere, El Filibusterismo), at ang papel sa kilusan para sa kalayaan na nag-ugat sa Luneta.',
    intro: 'Si Dr. José Rizal (1861–1896) ay ang pambansang bayani ng Pilipinas. Ang kanyang mga akda at pagka-martir sa Bagumbayan — ang pook na ngayon ay bahagi ng Luneta — ang naging puso ng pambansang gunita at ng kilusan para sa kalayaan.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'buhay',
        title: 'Buhay at edukasyon',
        body: 'Ipinanganak sa Calamba, Laguna noong 1861, nag-aral si Rizal sa Ateneo at UST, at naging doktor at manunulat sa Europa. Ang kanyang edukasyon at paglalakbay ang humubog sa kanyang pananaw para sa reporma.'
      },
      {
        id: 'akda',
        title: 'Mga akda',
        body: 'Ang kanyang mga nobelang Noli Me Tángere at El Filibusterismo ang nagpakita ng mga suliranin ng lipunan noong panahong iyon. Kasama rin ang tula niyang "Mi último adiós" na isinulat bago ang pagbaril.'
      },
      {
        id: 'martir',
        title: 'Pagka-martir sa Bagumbayan',
        body: 'Si Rizal ay binaril sa Bagumbayan field noong 30 Disyembre 1896. Ang pook na ito ay bahagi na ngayon ng Luneta at ng mas malawak na pambansang alaala — kaya itinayo ang monumento bilang himlayan at alaala.'
      },
      {
        id: 'kalayaan',
        title: 'Papel sa kalayaan',
        body: 'Bagaman hindi siya ang nag-akyat ng armas, ang kanyang mga akda at pagka-martir ang naging simbolo ng paghangad ng kalayaan. Ang monumento sa Luneta ang pinakamalapit na material na gunita sa kanyang buhay at kamatayan.'
      }
    ],
    faq: [
      { q: 'Sino si José Rizal?', a: 'Si Dr. José Rizal (1861–1896) ay ang pambansang bayani ng Pilipinas — isang doktor, manunulat, at reformist na ang mga akda ay naging puso ng kilusan para sa kalayaan.' },
      { q: 'Ano ang mga sikat niyang akda?', a: 'Ang Noli Me Tángere at El Filibusterismo, pati na rin ang tula na "Mi último adiós" na isinulat bago siya barilin.' },
      { q: 'Bakit mahalaga ang Luneta sa kanya?', a: 'Dito siya binaril noong 1896, at dito rin nakalagak ang kanyang mga labi sa ilalim ng monumento. Ang Luneta ang naging pambansang alaala.' },
      { q: 'Saan makakahanap ng opisyal na impormasyon?', a: 'Sa National Historical Commission of the Philippines (NHCP) at National Parks Development Committee (NPDC) para sa mga rehistradong detalye.' }
    ],
    related: ['mi-ultimo-adios', 'motto-stella', 'rizal-day', 'luneta-landmarks']
  },
  {
    slug: 'disenyo-sculptura',
    category: 'kasaysayan',
    title: 'Disenyo at sculptura ng bantayog',
    metaTitle: 'Disenyo at Sculptura ng Bantayog ni Rizal: Kissling, Granite at Bronze',
    metaDescription: 'Alamin ang disenyo at sculptura ng Bantayog ni José Rizal — likha ng Swiss sculptor Richard Kissling, ang granite obelisk, bronze figure, at ang mga simbolismo nito.',
    intro: 'Ang monumento ay likha ng Swiss sculptor na si Dr. Richard Kissling, na nagwagi sa isang pandaigdigang kumpetisyon sa disenyo. Ang anyo nito — granite obelisk, bronze figure, at mga plake — ay puno ng simbolismo.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'kissling',
        title: 'Si Richard Kissling',
        body: 'Matapos ang Act No. 243 noong 1901 na nag-utos ng pagtatayo ng bantayog, sumunod ang isang pandaigdigang kumpetisyon sa disenyo. Ang disenyo ni Kissling ang naisakatuparan, at pormal na inilantad ang monumento noong 1913.'
      },
      {
        id: 'obelisk',
        title: 'Ang granite obelisk',
        body: 'Ang pataas na anyo ng granite obelisk ang nagbibigay sa bantayog ng matatag at halos beacon-like na silweta sa Luneta. Ang granite ay matigas na igneous na bato na angkop sa panlabas na monumento.'
      },
      {
        id: 'bronze',
        title: 'Bronze figure at plake',
        body: 'Ang bronze ay haluang metal na may kakayahang tumagal sa ulan at init. Nahahagip nito ang texture ng liwanag tuwing umaga at hapon. Ang hangin na may halo ng asin mula sa Manila Bay ay natural na nagpapabago sa ibabaw ng metal.'
      },
      {
        id: 'simbulo',
        title: 'Mga simbolismo',
        body: 'Hawak ni Rizal ang aklat (Noli at Filibusterismo), ang tatlong bituin ay sumasagisag sa Luzon, Visayas, at Mindanao, at ang pamilya at edukasyon ang mga tema sa komposisyon. Ang bantayog ay tinawag na "Motto Stella" — gumagabay na bituin.'
      }
    ],
    faq: [
      { q: 'Sino ang gumawa ng bantayog?', a: 'Ang Swiss sculptor na si Dr. Richard Kissling, na nagwagi sa disenyo matapos ang Act No. 243 noong 1901.' },
      { q: 'Anong materyal ang ginamit?', a: 'Granite para sa obelisk at bronze para sa figure at plake — parehong angkop sa panlabas at tropikal na klima.' },
      { q: 'Ano ang ibig sabihin ng tatlong bituin?', a: 'Sumasagisag ito sa tatlong pangunahing grupo ng Pilipinas: Luzon, Visayas, at Mindanao.' },
      { q: 'Bakit "Motto Stella"?', a: 'Ibig sabihin ay "guiding star" — ang bantayog bilang palatandaang tumuturo sa direksiyon ng bansa.' }
    ],
    related: ['motto-stella', 'si-jose-rizal', 'mi-ultimo-adios', 'luneta-landmarks']
  },
  {
    slug: 'guwardiya-seremonya',
    category: 'kasaysayan',
    title: 'Ang guwardiya at pagpapalit ng seremonya',
    metaTitle: 'Guwardiya ng Bantayog ni Rizal: Changing of the Guard at Seremonya',
    metaDescription: 'Alamin ang pagbabantay sa Bantayog ni José Rizal — ang ceremonial changing of the guard, at kung kailan pinakamainam manood nang may respeto sa opisyal na programa.',
    intro: 'Ang monumento ay may mga guwardiyang nagbabantay at isang ceremonial changing of the guard — isa sa mga nakamamanghang detalye na makikita sa Luneta. May mga bahagi ng parke na ginagamit para sa opisyal na seremonya, kaya nag-iiba ang iskedyul.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'bantay',
        title: 'Mga guwardiya sa monumento',
        body: 'May mga itinalagang guwardiya ang nagbabantay sa monumento. Ayon sa ilang sanggunian, ang Philippine Marine Corps ang isa sa mga nagsasagawa ng seremonya — ngunit kumpirmahin sa NPDC ang kasalukuyang unit, dahil maaaring magbago ito.'
      },
      {
        id: 'changing',
        title: 'Changing of the guard',
        body: 'Ang pagpapalit ng guwardiya ay isang maikling seremonya na maaaring panoorin ng mga bisita. Ang oras ay nag-iiba ayon sa advisory ng parke, kaya mas mainam na dumating nang maaga at magtanong sa park staff.'
      },
      {
        id: 'respeto',
        title: 'Panoorin nang may respeto',
        body: 'Igalang ang ceremonial area at huwag lumapit nang labis sa guwardiya. Panatilihing tahimik ang paligid — maraming bisita ang pumupunta para sa tahimik na paggunita.'
      },
      {
        id: 'iskedyul',
        title: 'Bakit nag-iiba ang iskedyul',
        body: 'Tuwing may opisyal na event, holiday, o Rizal Day, maaaring magbago o madagdag ang seremonya. Suriin ang kasalukuyang advisory ng NPDC sa araw ng pagbisita.'
      }
    ],
    faq: [
      { q: 'May changing of the guard ba sa Luneta?', a: 'Oo, may ceremonial changing of the guard sa monumento. Ang oras ay nag-iiba, kaya magtanong sa park staff o suriin ang NPDC advisory.' },
      { q: 'Sino ang nagbabantay sa bantayog?', a: 'Ayon sa ilang sanggunian, ang Philippine Marine Corps ay kabilang sa mga nagsasagawa ng seremonya. Kumpirmahin sa NPDC ang kasalukuyang detalye.' },
      { q: 'Pwede bang kumuha ng larawan?', a: 'Oo para sa karaniwang personal na pagkuha, pero huwag lumapit nang labis sa guwardiya at ceremonial area.' },
      { q: 'Anong oras pinakamaganda manood?', a: 'Dumating nang maaga at magtanong sa park staff. Iwasan ang mga araw na may malaking opisyal na programa kung gusto mo ng mas payapang experience.' }
    ],
    related: ['si-jose-rizal', 'rizal-day', 'motto-stella', 'kaligtasan-turista']
  },
  {
    slug: 'luneta-landmarks',
    category: 'kasaysayan',
    title: 'Mga historical landmark sa Rizal Park',
    metaTitle: 'Mga Landmark sa Rizal Park: Martyrdom Site, Chinese Garden at Japanese Garden',
    metaDescription: 'Iba pang historical landmark sa loob ng Rizal Park — ang martyrdom site, Noli Me Tangere Garden, Chinese Garden, at Japanese Garden na pwede mong bisitahin kasama ang monumento.',
    intro: 'Higit pa sa monumento, ang Rizal Park ay may iba pang memorial at hardin na nagbibigay-buo sa kuwento. Ang mga ito ay maikling lakad lamang mula sa Bantayog ni Rizal.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'martyrdom',
        title: 'Martyrdom site / execution marker',
        body: 'Ang marker ng pagkabaril kay Rizal sa Bagumbayan ay isa sa mga pinakamahalagang historical spot sa loob ng parke. Ito ang nag-uugnay sa monumento at sa aktuwal na pook ng kanyang pagka-martir.'
      },
      {
        id: 'noli-garden',
        title: 'Noli Me Tangere Garden',
        body: 'Ang hardin na ito ay dedicated sa nobela ni Rizal. Mainam itong maikling stop para sa mga nais na maalala ang kanyang akda habang nasa labas ng parke.'
      },
      {
        id: 'chinese-japanese',
        title: 'Chinese Garden at Japanese Garden',
        body: 'Ang dalawang hardin ay nagpapakita ng ugnayan ng Pilipinas sa Tsina at Hapon. May sariling entrance fee ang iba sa mga ito — kumpirmahin sa NPDC kung bukas at kung magkano sa mismong araw.'
      },
      {
        id: 'gomburza',
        title: 'Gomburza marker at iba pang memorial',
        body: 'May mga karagdagang marker at monumento sa loob ng parke para sa ibang pambansang figure. Mas buo ang iyong bisita kung hindi lamang monumento ni Rizal ang puntahan mo.'
      }
    ],
    faq: [
      { q: 'Anong ibang landmark ang nasa Rizal Park?', a: 'Bukod sa monumento, may martyrdom site, Noli Me Tangere Garden, Chinese at Japanese Gardens, at Gomburza marker.' },
      { q: 'May bayad ba ang Chinese at Japanese Garden?', a: 'Ang ilan sa mga hardin ay may sariling entrance fee. Kumpirmahin sa NPDC kung bukas at kung magkano sa mismong araw.' },
      { q: 'Malapit ba ang mga ito sa monumento?', a: 'Oo, lahat ay nasa loob ng Rizal Park at maikling lakad lamang mula sa Bantayog ni Rizal.' },
      { q: 'Ilang oras ang kailangan para sa lahat?', a: 'Humigit-kumulang 2–3 oras kung isasama ang monumento at ilang hardin. Magdagdag ng oras para sa mga museum.' }
    ],
    related: ['si-jose-rizal', 'intramuros-walking', 'half-day-luneta', 'rizal-day']
  },
  {
    slug: 'intramuros-walking',
    category: 'kasaysayan',
    title: 'Walking tour ng mga historical site sa Maynila',
    metaTitle: 'Intramuros Walking Tour: Historical Sites sa Maynila na Kaugnay ni Rizal',
    metaDescription: 'Historical walking tour mula Luneta papuntang Intramuros — Fort Santiago, Manila Cathedral, San Agustin, at ang mga pook na kaugnay sa buhay at kamatayan ni José Rizal.',
    intro: 'Ang Luneta at Intramuros ay magkalapit at magkaugnay sa kasaysayan ng Maynila. Maaaring gawing isang heritage walk ang pagitan ng Bantayog ni Rizal at ng Walled City.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'fort-santiago',
        title: 'Fort Santiago',
        body: 'Dito ikinulong si Rizal bago siya barilin. Ang Fort Santiago ay isa sa mga pinakamahalagang stop sa Intramuros para sa sinumang nagnanais na maunawaan ang kanyang huling araw.'
      },
      {
        id: 'cathedral',
        title: 'Manila Cathedral at San Agustin',
        body: 'Ang Manila Cathedral at ang Simbahan ng San Agustin ay mga heritage church sa loob ng Walled City. Ang San Agustin ay UNESCO World Heritage Site at isa sa mga pinakamatandang simbahan sa Pilipinas.'
      },
      {
        id: 'rizal-shrine',
        title: 'Rizal Shrine sa Fort Santiago',
        body: 'Sa loob ng Fort Santiago ay may Rizal Shrine na nagpapakita ng kanyang huling kuwarto at mga personal na gamit. Mainam itong karugtong ng pagbisita sa monumento sa Luneta.'
      },
      {
        id: 'paano',
        title: 'Paano pumunta mula Luneta',
        body: 'Mula Luneta, maaaring sumakay ng jeepney, taxi, o ride-hailing papuntang Intramuros (humigit-kumulang 2–3 km). Maglaan ng kalahating araw para sa buong heritage walk.'
      }
    ],
    faq: [
      { q: 'Malapit ba ang Intramuros sa Luneta?', a: 'Humigit-kumulang 2–3 km ang layo. Maaaring jeepney, taxi, o ride-hailing papunta sa Walled City.' },
      { q: 'Saan ikinulong si Rizal?', a: 'Sa Fort Santiago, kung saan may Rizal Shrine na nagpapakita ng kanyang huling kuwarto at mga gamit.' },
      { q: 'Ilang oras ang Intramuros walking tour?', a: 'Humigit-kumulang 3–4 oras para sa Fort Santiago, Manila Cathedral, at San Agustin.' },
      { q: 'Pwede bang i-combine sa Luneta sa isang araw?', a: 'Oo — gawing half-day o full-day heritage itinerary ang Luneta at Intramuros.' }
    ],
    related: ['fort-santiago-route', 'luneta-landmarks', 'si-jose-rizal', 'intramuros-day-trip']
  },
  {
    slug: 'rizal-day',
    category: 'kasaysayan',
    title: 'Rizal Day at ang kahalagahan nito',
    metaTitle: 'Rizal Day (Disyembre 30): Kahalagahan at Celebration sa Luneta',
    metaDescription: 'Ano ang Rizal Day tuwing Disyembre 30, ang kahalagahan nito sa kasaysayan ng Pilipinas, at kung paano ito ipinagdiriwang sa Luneta at Bantayog ni Rizal.',
    intro: 'Ang Rizal Day ay ipinagdiriwang tuwing Disyembre 30 — ang anibersaryo ng pagka-martir ni José Rizal noong 1896. Ang Luneta, kung saan nakalagak ang kanyang monumento, ang sentro ng pambansang paggunita.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'disyembre-30',
        title: 'Bakit Disyembre 30',
        body: 'Si Rizal ay binaril sa Bagumbayan noong 30 Disyembre 1896. Ang petsang ito ang naging opisyal na araw ng paggunita bilang Rizal Day — isang national holiday sa Pilipinas.'
      },
      {
        id: 'kahalagahan',
        title: 'Kahalagahan sa kasaysayan',
        body: 'Ang araw ay nagpapaalala sa papel ni Rizal sa paghangad ng kalayaan at sa halaga ng edukasyon, pagka-mamamayan, at paggunita. Ang monumento sa Luneta ang pinakasentrong material na gunita.'
      },
      {
        id: 'celebration',
        title: 'Paano ipinagdiriwang sa Luneta',
        body: 'Tuwing Rizal Day, may opisyal na seremonya, wreath-laying, at program sa Luneta. Asahan ang road closure, security checkpoint, at mas maraming tao — maglaan ng maagang pagpunta kung gusto mong sumama.'
      },
      {
        id: 'tips',
        title: 'Tips kung bibisita sa Rizal Day',
        body: 'Dumating nang maaga, maghanda sa init at crowd, at iwasan ang oras ng peak ng programa kung gusto mo ng mas payapang experience. Kumpirmahin ang iskedyul sa NPDC.'
      }
    ],
    faq: [
      { q: 'Kailan ang Rizal Day?', a: 'Tuwing Disyembre 30 — ang anibersaryo ng pagka-martir ni José Rizal noong 1896.' },
      { q: 'Bakit mahalaga ang Luneta sa Rizal Day?', a: 'Dito nakalagak ang kanyang monumento at mga labi, kaya ito ang sentro ng pambansang paggunita at seremonya.' },
      { q: 'Sarado ba ang Luneta tuwing Rizal Day?', a: 'Hindi sarado, pero may road closure at security. Asahan ang crowd at mas mainam ang maagang pagpunta.' },
      { q: 'National holiday ba ito?', a: 'Oo, ang Disyembre 30 ay isang national holiday sa Pilipinas.' }
    ],
    related: ['si-jose-rizal', 'guwardiya-seremonya', 'luneta-landmarks', 'motto-stella']
  },
  {
    slug: 'mi-ultimo-adios',
    category: 'kasaysayan',
    title: 'Mi último adiós at ang mga akda ni Rizal',
    metaTitle: 'Mi último adiós: Tula at Mga Akda ni José Rizal',
    metaDescription: 'Ang "Mi último adiós" at iba pang akda ni José Rizal — Noli Me Tángere, El Filibusterismo, at ang papel ng panitikan sa kanyang pagka-martir at sa kasaysayan ng Pilipinas.',
    intro: 'Bago ang pagbaril, isinulat ni Rizal ang tula na kilala bilang "Mi último adiós" (Ang huling paalam). Kasama ang kanyang mga nobela, ito ang naging dahilan kung bakit ang kanyang gunita ay naging pambansang alaala.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'tula',
        title: 'Ang tula',
        body: 'Ang "Mi último adiós" ay isinulat ni Rizal bago ang kanyang pagka-martir noong 1896. Ito ay isang paalam sa bayan at sa mga mahal sa buhay — isa sa mga pinakasikat na tula sa panitikang Pilipino.'
      },
      {
        id: 'nobela',
        title: 'Noli at Filibusterismo',
        body: 'Ang Noli Me Tángere at El Filibusterismo ay nagpakita ng mga suliranin ng lipunan noong panahong iyon. Ang mga aklat na ito ang hawak ng figure ni Rizal sa monumento — simbolo ng kanyang panulat.'
      },
      {
        id: 'wika',
        title: 'Sa wika at salin',
        body: 'Ang orihinal ay nasa Espanyol, ngunit may mga salin sa Filipino, English, at iba pang wika. Ang monumento at mga museum sa Luneta ay nagpapakita ng mga ito para sa mga bisita.'
      },
      {
        id: 'gunita',
        title: 'Bakit bahagi ng gunita',
        body: 'Ang tula at mga nobela ang nagbigkis sa kanyang buhay at kamatayan bilang isang pambansang figure. Ang pagbisita sa monumento ay hindi lamang tungkol sa bato, kundi sa kanyang panitikan.'
      }
    ],
    faq: [
      { q: 'Ano ang "Mi último adiós"?', a: 'Isang tula ni Rizal na isinulat bago siya barilin noong 1896 — ang kanyang huling paalam sa bayan.' },
      { q: 'Sa anong wika isinulat ang tula?', a: 'Sa Espanyol ang orihinal, ngunit may mga salin sa Filipino, English, at iba pang wika.' },
      { q: 'Bakit hawak ni Rizal ang aklat sa monumento?', a: 'Ang aklat ay sumasagisag sa Noli Me Tángere at El Filibusterismo — ang kanyang mga akdang naging bahagi ng pamana.' },
      { q: 'Saan makikita ang mga akda?', a: 'Sa National Museum at sa mga marker sa loob ng Rizal Park, pati na rin sa mga opisyal na sanggunian ng NHCP.' }
    ],
    related: ['si-jose-rizal', 'disenyo-sculptura', 'rizal-day', 'motto-stella']
  },
  {
    slug: 'motto-stella',
    category: 'kasaysayan',
    title: 'Motto Stella: kahulugan at simbolismo',
    metaTitle: 'Motto Stella: Kahulugan, Simbolismo at Ang "Guiding Star" ng Bantayog',
    metaDescription: 'Ano ang ibig sabihin ng "Motto Stella" — ang gumagabay na bituin ng Bantayog ni Rizal, at kung paano nito ipinapakita ang simbolismo ng monumento at ng bansa.',
    intro: 'Ang monumento ay tinawag na "Motto Stella" — "guiding star" sa Latin. Sa pagpapakahulugan nito, ang anyo ng bantayog ay hindi lamang alaala sa isang tao, kundi isang palatandaang tumuturo sa direksiyon ng bansa.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'kahulugan',
        title: 'Ano ang ibig sabihin',
        body: 'Ang "Motto Stella" ay nangangahulugang "guiding star." Ito ang pangalang ibinigay sa monumento bilang simbolo ng paggabay — isang liwanag na tumuturo sa direksiyon ng bansa pagkatapos ng kolonyalismo.'
      },
      {
        id: 'bituin',
        title: 'Ang tatlong bituin',
        body: 'Ang tatlong bituin sa monumento ay sumasagisag sa Luzon, Visayas, at Mindanao — isang pambansang pagbasa sa memorial. Kasama ang obelisk, ito ay nagbibigay ng matatag na silweta sa Luneta.'
      },
      {
        id: 'aklat',
        title: 'Ang aklat at pamilya',
        body: 'Hawak ni Rizal ang aklat (Noli at Filibusterismo), at ang mga pigurang kasama ay nagbibigay-diin sa pamilya at edukasyon. Ang mga ito ay tema sa pagpapakahulugan ng komposisyon.'
      },
      {
        id: 'gunita',
        title: 'Mula alaala tungo sa himlayan',
        body: 'Hindi lamang alaala ang bantayog, kundi himlayan din — sa ilalim nito nakalagak ang mga labi ni Rizal. Ang "guiding star" ay naging literal na material na gunita sa Luneta.'
      }
    ],
    faq: [
      { q: 'Ano ang "Motto Stella"?', a: 'Nangangahulugang "guiding star" — ang pangalan ng monumento bilang simbolo ng paggabay sa bansa.' },
      { q: 'Ano ang ibig sabihin ng tatlong bituin?', a: 'Sumasagisag ito sa Luzon, Visayas, at Mindanao — ang tatlong pangunahing grupo ng Pilipinas.' },
      { q: 'Bakit hawak ni Rizal ang aklat?', a: 'Ang aklat ay ang kanyang mga nobelang Noli Me Tángere at El Filibusterismo — simbolo ng kanyang panulat.' },
      { q: 'Saan nanggagaling ang pangalang ito?', a: 'Mula sa disenyo ni Richard Kissling matapos ang Act No. 243 noong 1901; makikita sa mga opisyal na sanggunian ng NPDC.' }
    ],
    related: ['disenyo-sculptura', 'si-jose-rizal', 'mi-ultimo-adios', 'photography-guide']
  },

  /* ============================ KAIN ============================ */
  {
    slug: 'cafes-near-luneta',
    category: 'kain',
    title: 'Cafés near Luneta Park',
    metaTitle: 'Cafés near Luneta Park: Coffee Shops para sa Work at Pahinga',
    metaDescription: 'Mga café malapit sa Bantayog ni Rizal at Rizal Park — coffee shop para sa laptop work, relaxed na pahinga, at mabilisang merienda bago o pagkatapos ng park visit.',
    intro: 'Kung gusto mong mag-kape o magtrabaho nang may katahimikan pagkatapos ng park, may mga café sa Ermita, Malate, at Roxas Boulevard na nasa maikling lakad o short ride mula Luneta. Piliin ang may stable Wi-Fi at saksakan.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'loob-paligid',
        title: 'Sa Ermita at T.M. Kalaw',
        body: 'Ang mga kalsada sa Ermita at T.M. Kalaw (sa gilid ng Rizal Park) ay may mga café at bakery. Mainam ito para sa mabilisang coffee bago pumasok sa parke, o para sa pahinga pagkatapos maglakad.'
      },
      {
        id: 'laptop-work',
        title: 'Para sa laptop work',
        body: 'Hanapin ang café na may stable Wi-Fi, saksakan, at air-conditioning. Ang mga chain at hotel café sa Roxas Boulevard at malapit na mall ay karaniwang may dedicated na work-friendly na seating.'
      },
      {
        id: 'roxas',
        title: 'Roxas Boulevard café',
        body: 'Ang kahabaan ng Roxas Boulevard ay may mga hotel at standalone café na may city o bay view. Bagay ito kung gusto mong pagsamahin ang coffee at ang Manila Bay ambiance.'
      },
      {
        id: 'tips',
        title: 'Tips sa pagpili',
        body: 'Ang oras, menu, at availability ng café ay nagbabago. I-check ang kasalukuyang listing bago pumunta, at pumili ng may mataimtim na espasyo kung gusto mong mag-focus.'
      }
    ],
    faq: [
      { q: 'May café ba sa loob ng Rizal Park?', a: 'Limitado ang food stall sa loob; mas mainam ang café sa Ermita, T.M. Kalaw, at Roxas Boulevard na nasa maikling lakad.' },
      { q: 'Saan pwede mag-work na may Wi-Fi?', a: 'Ang hotel café at chain café sa Roxas Boulevard at malapit na mall ay karaniwang work-friendly.' },
      { q: 'Malapit ba sa monumento?', a: 'Oo, ang Ermita at T.M. Kalaw ay nasa tapat ng Rizal Park — maikling lakad lamang mula Luneta.' },
      { q: 'Anong oras bukas ang mga café?', a: 'Nag-iiba ito; i-check ang kasalukuyang listing. Karamihan ay bukas mula umaga hanggang gabi.' }
    ],
    related: ['filipino-food-luneta', 'merienda-luneta', 'seaside-restaurants', 'family-restaurants']
  },
  {
    slug: 'filipino-food-luneta',
    category: 'kain',
    title: 'Traditional Filipino food malapit sa monumento',
    metaTitle: 'Traditional Filipino Food near Luneta: Old Restaurants at Ermita',
    metaDescription: 'Mga traditional Filipino food at old restaurant malapit sa Bantayog ni Rizal — kasama ang heritage dining sa Ermita at Intramuros para sa authentic na karanasan.',
    intro: 'Para sa authentic na Filipino meal, ang Ermita at Intramuros ay may mga restaurant na naglilingkod ng classic na lutuin. Mainam itong kasunod na stop pagkatapos ng park visit para manatili sa heritage mood.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'ermita',
        title: 'Ermita dining',
        body: 'Ang Ermita ay may mga Filipino-focused café at restaurant na may Old Manila / modern Filipiniana feel. Praktikal ito para sa mas mahabang pagkain pagkatapos maglakad sa Luneta.'
      },
      {
        id: 'intramuros',
        title: 'Heritage dining sa Intramuros',
        body: 'Ang Walled City ay may mga restaurant na naglilingkod ng Filipino-Spanish heritage cuisine. Mas bagay bilang kasunod na stop kung itutuloy mo ang historical walk papasok sa Intramuros.'
      },
      {
        id: 'ulam',
        title: 'Mga classic na ulam',
        body: 'Karaniwang pagepipilian: adobo, sinigang, kare-kare, at crispy pata, pati na rin ang mga regional specialty. Magtanong sa staff para sa house recommendation.'
      },
      {
        id: 'tips',
        title: 'Tips sa pagpili',
        body: 'Ang oras, menu, at presyo ay nagbabago. I-check ang kasalukuyang listing bago pumunta, at kung grupo, pumili ng restaurant na may sharing portions.'
      }
    ],
    faq: [
      { q: 'Saan pwede kumain ng Filipino food malapit sa Luneta?', a: 'Sa Ermita at Intramuros — may mga restaurant na naglilingkod ng classic at heritage Filipino cuisine.' },
      { q: 'May halal ba?', a: 'May mga halal at vegetarian option din sa paligid; tingnan ang halal-vegetarian na gabay para sa detalye.' },
      { q: 'Mahal ba ang heritage dining?', a: 'Nag-iiba ang presyo; ang ilang heritage restaurant ay mid-range hanggang upscale. Mag-check ng menu online bago pumunta.' },
      { q: 'Pwede bang pagsamahin sa Intramuros walk?', a: 'Oo, gawin itong kasunod na stop pagkatapos ng Fort Santiago at Manila Cathedral.' }
    ],
    related: ['halal-vegetarian', 'cafes-near-luneta', 'intramuros-day-trip', 'merienda-luneta']
  },
  {
    slug: 'family-restaurants',
    category: 'kain',
    title: 'Family restaurants within 10-min drive',
    metaTitle: 'Family Restaurants near Luneta: Kid-Friendly Dining sa 10-Min Drive',
    metaDescription: 'Mga family-friendly restaurant sa loob ng 10 minuto mula Bantayog ni Rizal — casual Filipino, air-conditioned, at may sharing portions para sa pamilya.',
    intro: 'Para sa pamilya na gustong kumain nang komportable pagkatapos ng park, ang mga mall at hotel restaurant sa Ermita at Malate ay nasa 10 minutong biyahe mula Luneta. Mas bagay ang air-conditioned at group-friendly na opsyon.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'mall',
        title: 'Mall dining',
        body: 'Ang Robinsons Place Manila at SM City Manila ay may food court at restaurant na group-friendly at air-conditioned. Praktikal ito para sa pamilya na may bata pagkatapos maglakad sa Luneta.'
      },
      {
        id: 'casual',
        title: 'Casual Filipino chains',
        body: 'May mga casual Filipino chain na may sharing portions at kid-friendly na menu. Mas mabilis ang serbisyo kumpara sa full-service heritage restaurant.'
      },
      {
        id: 'hotel',
        title: 'Hotel dining',
        body: 'Ang mga hotel sa Roxas Boulevard ay may buffet at ala carte na bagay para sa mas mahabang family meal. Maganda ito kung gusto mong pagsamahin ang park at isang relaxed na lunch.'
      },
      {
        id: 'tips',
        title: 'Tips para sa pamilya',
        body: 'Pumili ng may high chair at kid menu kung may bata. I-check ang oras at availability, at iwasan ang tanghaling tapat kung gusto mong iwasan ang crowd.'
      }
    ],
    faq: [
      { q: 'Anong restaurant ang family-friendly malapit sa Luneta?', a: 'Ang mall food court at casual Filipino chain sa Robinsons Place at SM City Manila ay group-friendly at air-conditioned.' },
      { q: 'Gaano kalayo ang mall?', a: 'Humigit-kumulang 10 minutong biyahe mula Luneta depende sa traffic.' },
      { q: 'May high chair ba?', a: 'Karaniwang meron sa mall at hotel restaurant. Magtanong muna bago pumunta.' },
      { q: 'Pwede bang mag-lunch agad pagkatapos ng park?', a: 'Oo, gawing early lunch para iwas sa tanghaling crowd at init.' }
    ],
    related: ['pamilyang-may-bata', 'filipino-food-luneta', 'nightlife-food', 'cafes-near-luneta']
  },
  {
    slug: 'street-food-luneta',
    category: 'kain',
    title: 'Street food at merienda pagkatapos ng park',
    metaTitle: 'Street Food near Luneta: Merienda at Kakanin after the Park',
    metaDescription: 'Mga street food at merienda spot malapit sa Bantayog ni Rizal — kakanin, fishball, at iba pang mura at lokal na snack para sa mabilisang pagkain.',
    intro: 'Kung gusto mong kumain nang mura at lokal pagkatapos ng park, may mga street food at merienda vendor sa paligid ng Luneta at Ermita. Maghanda ng cash at pumili ng malinis at maayos na stall.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'meryenda',
        title: 'Merienda at kakanin',
        body: 'Sa gilid ng parke at mga kalapit na kalsada, may mga vendor ng kakanin, banana cue, at iba pang local snack. Mainam ito para sa mabilisang merienda bago umalis.'
      },
      {
        id: 'street',
        title: 'Street food staples',
        body: 'Ang fishball, kikiam, at squid ball ay karaniwang mabilhan sa mga cart sa paligid. Pumili ng stall na maayos at maraming bumibili para mas fresh ang stock.'
      },
      {
        id: 'cash',
        title: 'Maghanda ng cash',
        body: 'Karaniwang cash lang ang tanggap ng mga street vendor. Magtabi ng barya at liit na bill para sa mabilisang bili.'
      },
      {
        id: 'linis',
        title: 'Pumili ng malinis',
        body: 'Pumili ng stall na maayos ang pagkakalagay at may hand sanitizer. Uminom ng tubig na sealed, at iwasan ang hilaw o hilaw-halabaw na item kung may duda.'
      }
    ],
    faq: [
      { q: 'May street food ba sa paligid ng Luneta?', a: 'Oo, may mga vendor ng kakanin at fishball sa gilid ng parke at Ermita.' },
      { q: 'Cash ba ang tanggap?', a: 'Oo, karaniwang cash lang ang tanggap ng mga street vendor.' },
      { q: 'Ligtas ba kumain ng street food?', a: 'Pumili ng maayos at maraming bumibiling stall, at iwasan ang hilaw na item kung may duda.' },
      { q: 'Saan pwede bumili ng merienda?', a: 'Sa T.M. Kalaw at Ermita, at sa mga exit ng Rizal Park.' }
    ],
    related: ['merienda-luneta', 'filipino-food-luneta', 'cafes-near-luneta', 'nightlife-food']
  },
  {
    slug: 'seaside-restaurants',
    category: 'kain',
    title: 'Seaside fine dining with Manila Bay sunset',
    metaTitle: 'Seaside Restaurants sa Roxas Boulevard: Manila Bay Sunset Dining',
    metaDescription: 'Mga seaside at upscale restaurant sa Roxas Boulevard na may Manila Bay sunset view — fine dining pagkatapos ng Bantayog ni Rizal visit.',
    intro: 'Para sa mas mahabang at romantic na meal, ang kahabaan ng Roxas Boulevard ay may mga hotel at upscale restaurant na may city o bay view. Mainam itong tapos sa araw pagkatapos ng monumento at sunset sa baywalk.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'roxas',
        title: 'Roxas Boulevard dining',
        body: 'Ang mga hotel at restaurant sa Roxas Boulevard ay may view ng Manila Bay at ng Luneta. Bagay ito para sa dinner pagkatapos ng park visit at sunset.'
      },
      {
        id: 'view',
        title: 'Sunset timing',
        body: 'Ang sunset sa Manila Bay ay karaniwang 5:30–6:30 PM. Mag-book ng table na may view nang maaga, at pagsamahin ang dinner at ang golden hour.'
      },
      {
        id: 'upscale',
        title: 'Upscale at buffet',
        body: 'May mga hotel buffet at fine dining na bagay para sa espesyal na okasyon. Maghanda ng mas mataas na budget, at i-check ang dress code kung mayroon.'
      },
      {
        id: 'tips',
        title: 'Tips sa pag-book',
        body: 'Mag-book nang maaga lalo na tuwing weekend at holiday. I-check ang kasalukuyang menu at presyo, at kumpirmahin ang view table.'
      }
    ],
    faq: [
      { q: 'Saan pwede mag-dinner with Manila Bay view?', a: 'Sa mga hotel at upscale restaurant sa Roxas Boulevard na nasa tabi ng Luneta at baywalk.' },
      { q: 'Anong oras ang sunset?', a: 'Karaniwang 5:30–6:30 PM, depende sa buwan. Mag-book nang maaga para sa view table.' },
      { q: 'Mahal ba ang seaside dining?', a: 'Ang ilan ay upscale o buffet; maghanda ng mas mataas na budget at i-check ang menu online.' },
      { q: 'Pwede bang pagsamahin sa sunset sa baywalk?', a: 'Oo — gawing sunset walk sa Roxas Boulevard ang unang kalahati, at dinner pagkatapos.' }
    ],
    related: ['manila-bay-sunset', 'nightlife-food', 'family-restaurants', 'evening-promenade']
  },
  {
    slug: 'merienda-luneta',
    category: 'kain',
    title: 'Merienda at kakanin spots',
    metaTitle: 'Merienda near Luneta: Kakanin at Coffee Spots',
    metaDescription: 'Mga merienda at kakanin spot malapit sa Bantayog ni Rizal — para sa mabilisang snack, kape, at local dessert pagkatapos ng park visit.',
    intro: 'Ang merienda ay bahagi ng kulturang Pilipino. Sa paligid ng Luneta at Ermita, may mga spot para sa kakanin, kape, at iba pang sweet treat na bagay para sa maikling pahinga.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'kakanin',
        title: 'Kakanin at local dessert',
        body: 'Sa mga bakery at stall sa Ermita, makakahanap ng kakanin tulad ng puto, bibingka, at cassava cake. Mainam ito para sa mabilisang sweet treat.'
      },
      {
        id: 'coffee',
        title: 'Coffee at pastry',
        body: 'Ang mga café sa T.M. Kalaw at Roxas Boulevard ay may pastry at coffee pairing. Praktikal para sa pahinga bago o pagkatapos ng park.'
      },
      {
        id: 'halo',
        title: 'Halo-halo at cold treat',
        body: 'Sa mainit na panahon, ang halo-halo at iba pang cold dessert ay sikat na merienda. Hanapin ang stall o café na kilala sa fresh na preparation.'
      },
      {
        id: 'tips',
        title: 'Tips sa pagpili',
        body: 'Ang oras at availability ay nagbabago; i-check ang kasalukuyang listing. Maghanda ng cash para sa mga stall at bakery.'
      }
    ],
    faq: [
      { q: 'Saan pwede bumili ng kakanin malapit sa Luneta?', a: 'Sa mga bakery at stall sa Ermita at T.M. Kalaw, at sa food court ng malapit na mall.' },
      { q: 'May halo-halo ba?', a: 'Oo, sa mga café at dessert stall sa paligid ng Rizal Park at Roxas Boulevard.' },
      { q: 'Pwede bang take-out?', a: 'Karaniwang oo sa mga stall at café. Maghanda ng sariling container kung maaari para sa less waste.' },
      { q: 'Anong oras best ang merienda?', a: 'Sa hapon, pagkatapos ng park visit at bago ang dinner.' }
    ],
    related: ['cafes-near-luneta', 'street-food-luneta', 'filipino-food-luneta', 'merienda-luneta']
  },
  {
    slug: 'halal-vegetarian',
    category: 'kain',
    title: 'Halal at vegetarian options near Luneta',
    metaTitle: 'Halal at Vegetarian Food near Luneta: Dietary-Friendly Dining',
    metaDescription: 'Mga halal at vegetarian dining option malapit sa Bantayog ni Rizal — para sa Muslim traveler at plant-based meal sa Ermita at Malate.',
    intro: 'Para sa mga bisitang may dietary need, ang Ermita at Malate ay may halal at vegetarian-friendly na restaurant. Maghanda ng kaunting research at i-check ang certification bago pumunta.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'halal',
        title: 'Halal dining',
        body: 'May mga halal-certified at Muslim-friendly restaurant sa Ermita at Malate. Hanapin ang may kitang halal certificate, at i-check ang listing para sa kasalukuyang status.'
      },
      {
        id: 'vegetarian',
        title: 'Vegetarian at plant-based',
        body: 'Ang ilang café at restaurant ay may vegetarian o plant-based na opsyon. Magtanong sa staff kung ang oil at broth ay suitable sa iyong dietary need.'
      },
      {
        id: 'mall',
        title: 'Mall food court',
        body: 'Ang food court sa Robinsons Place at SM City Manila ay may iba’t ibang stall, kabilang ang halal at vegetarian option. Mas madaling pumili nang may label.'
      },
      {
        id: 'tips',
        title: 'Tips para sa dietary need',
        body: 'Mag-research nang maaga, i-check ang certification, at magtanong sa staff bago umorder. Huwag mag-alinlangan na linawin ang iyong need.'
      }
    ],
    faq: [
      { q: 'May halal restaurant ba malapit sa Luneta?', a: 'Oo, sa Ermita at Malate may halal-certified at Muslim-friendly na opsyon. I-check ang certification bago pumunta.' },
      { q: 'May vegetarian option?', a: 'Ang ilang café at restaurant ay may vegetarian menu. Magtanong sa staff para sa detalye.' },
      { q: 'Saan pinakamadaling pumili?', a: 'Sa mall food court na may label na halal at vegetarian stall.' },
      { q: 'Pwede bang magtanong sa staff?', a: 'Oo, huwag mag-alinlangan. Mas mainam na linawin ang dietary need bago umorder.' }
    ],
    related: ['filipino-food-luneta', 'family-restaurants', 'cafes-near-luneta', 'street-food-luneta']
  },
  {
    slug: 'nightlife-food',
    category: 'kain',
    title: 'Gabi at kainan malapit sa Luneta',
    metaTitle: 'Nightlife at Kainan near Luneta: Evening Dining sa Roxas Boulevard',
    metaDescription: 'Mga kainan at nightlife spot malapit sa Bantayog ni Rizal — evening dining, bar, at relaxed na spot pagkatapos ng Manila Bay sunset walk.',
    intro: 'Tuwing gabi, ang Roxas Boulevard at Malate ay nabubuhay bilang dining at nightlife area. Mainam itong karugtong ng evening promenade pagkatapos ng sunset sa baywalk.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'roxas-gabi',
        title: 'Roxas Boulevard sa gabi',
        body: 'Ang kahabaan ng Roxas Boulevard ay may naka-light na bay view sa gabi. May mga restaurant at bar na bukas hanggang hatinggabi — bagay para sa relaxed na dinner.'
      },
      {
        id: 'malate',
        title: 'Malate nightlife',
        body: 'Ang Malate ay may mga bar at live music spot na malapit sa Luneta. Mas lively ito tuwing weekend; maglaan ng transportasyon pauwi dahil bumabagal ang biyahe.'
      },
      {
        id: 'safety',
        title: 'Safety sa gabi',
        body: 'Manatili sa maayos na ilaw na bahagi at sa grupo kung maaari. Gamitin ang ride-hailing para sa mas tiyak na uwi, lalo na kung may nainom.'
      },
      {
        id: 'tips',
        title: 'Tips sa gabi',
        body: 'I-check ang oras at availability ng establishment. Maghanda ng cash at ride-hailing app para sa mas smooth na gabi.'
      }
    ],
    faq: [
      { q: 'May nightlife ba malapit sa Luneta?', a: 'Oo, ang Roxas Boulevard at Malate ay may restaurant, bar, at live music spot na bukas hanggang gabi.' },
      { q: 'Ligtas ba sa gabi?', a: 'Manatili sa maayos na ilaw na bahagi at sa grupo. Gamitin ang ride-hailing para sa uwi.' },
      { q: 'Anong oras nagsasara ang mga kainan?', a: 'Nag-iiba ito; karamihan ay bukas hanggang 10 PM–12 MN. I-check ang listing.' },
      { q: 'Pwede bang pagsamahin sa sunset walk?', a: 'Oo — gawing sunset walk ang simula, at dinner o drink pagkatapos.' }
    ],
    related: ['evening-promenade', 'manila-bay-sunset', 'seaside-restaurants', 'kaligtasan-turista']
  },

  /* ============================ LARO ============================ */
  {
    slug: 'half-day-luneta',
    category: 'laro',
    title: 'Half-day Luneta walking route',
    metaTitle: 'Half-Day Luneta Walking Route: Monumento, Museum at Hardin',
    metaDescription: 'Kalahating araw na walking route sa Rizal Park — Bantayog ni Rizal, National Museum, at mga hardin, na may oras at tips para sa maikling heritage visit.',
    intro: 'Kung 3–4 oras lang ang meron ka, maaari mong pagsamahin ang monumento, isang museum, at ang mga hardin ng Rizal Park sa isang maikling heritage loop.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'simula',
        title: 'Simulan sa monumento',
        body: 'Basahin ang mga simbolo ng Bantayog ni Rizal habang sariwa pa ang hangin at banayad ang liwanag. Maglaan ng 45–60 minuto para sa memorial grounds.'
      },
      {
        id: 'museum',
        title: 'Pumili ng isang museum',
        body: 'Ang National Museum of Anthropology o Fine Arts ay nasa gilid ng parke. Pumili ng isa para sa kulturang Pilipino at sining — maglaan ng 1–1.5 oras.'
      },
      {
        id: 'hardin',
        title: 'Maglakad sa mga hardin',
        body: 'Bago umalis, hanapin ang Noli Me Tangere Garden at ang martyrdom site. Mas buo ang kuwento kapag hindi monumento lamang ang pinuntahan.'
      },
      {
        id: 'tips',
        title: 'Tips sa half-day',
        body: 'Pumunta nang maaga, magdala ng tubig at payong, at iwasan ang tanghali. Magdagdag ng oras para sa kainan kung gusto.'
      }
    ],
    faq: [
      { q: 'Ilang oras ang kailangan para sa Luneta?', a: 'Humigit-kumulang 45–90 minuto para sa monumento at paligid; 3–4 oras kung isasama ang museum.' },
      { q: 'Anong museum ang malapit?', a: 'Ang National Museum of Anthropology at Fine Arts ay nasa gilid ng Rizal Park, sa tapat ng T.M. Kalaw.' },
      { q: 'Pwede bang half-day lang?', a: 'Oo, sapat na ang monumento + isang museum + hardin para sa 3–4 oras na visit.' },
      { q: 'Anong oras pinakamainam?', a: 'Bago mag-9:00 AM o pagkalipas ng 4:00 PM para iwas sa init.' }
    ],
    related: ['intramuros-day-trip', 'luneta-landmarks', 'oras-at-ticket', 'manila-bay-sunset']
  },
  {
    slug: 'intramuros-day-trip',
    category: 'laro',
    title: 'Intramuros day trip + walking guide',
    metaTitle: 'Intramuros Day Trip: Walking Guide mula Luneta',
    metaDescription: 'Buong araw na Intramuros day trip mula Luneta — Fort Santiago, Manila Cathedral, San Agustin, at walking guide para sa heritage itinerary.',
    intro: 'Ang Luneta at Intramuros ay magkaugnay sa kasaysayan. Maaaring gawing buong araw na heritage itinerary ang pagitan ng Bantayog ni Rizal at ng Walled City.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'simula-luneta',
        title: 'Simulan sa Luneta',
        body: 'Bumisita sa Bantayog ni Rizal bago tumindi ang init. Ito ang pinakamainam na panimula sa heritage day trip dahil dito nagsisimula ang kuwento ni Rizal.'
      },
      {
        id: 'fort',
        title: 'Fort Santiago at Rizal Shrine',
        body: 'Tumawid sa Intramuros at simulan sa Fort Santiago, kung saan ikinulong si Rizal. May Rizal Shrine sa loob na nagpapakita ng kanyang huling kuwarto at gamit.'
      },
      {
        id: 'church',
        title: 'Manila Cathedral at San Agustin',
        body: 'Maglakad patungo sa Manila Cathedral at San Agustin Church. Ang San Agustin ay UNESCO World Heritage Site at isa sa mga pinakamatandang simbahan sa Pilipinas.'
      },
      {
        id: 'tips',
        title: 'Tips sa buong araw',
        body: 'Maglaan ng 6–8 oras. Gamitin ang jeepney, taxi, o ride-hailing sa pagitan ng Luneta at Intramuros. Magdala ng tubig, at kumain sa heritage restaurant sa Walled City.'
      }
    ],
    faq: [
      { q: 'Ilang oras ang Intramuros day trip?', a: 'Humigit-kumulang 6–8 oras kung isasama ang Luneta, Fort Santiago, at mga simbahan.' },
      { q: 'Paano pumunta mula Luneta?', a: 'Jeepney, taxi, o ride-hailing papuntang Intramuros (humigit-kumulang 2–3 km).' },
      { q: 'Saan pwede kumain sa Intramuros?', a: 'May heritage restaurant sa loob ng Walled City na naglilingkod ng Filipino-Spanish cuisine.' },
      { q: 'Pwede bang maglakad lang?', a: 'Oo sa loob ng Intramuros, pero ang pagitan ng Luneta at Walled City ay mas mainam na sakyan.' }
    ],
    related: ['fort-santiago-route', 'intramuros-walking', 'half-day-luneta', 'manila-bay-sunset']
  },
  {
    slug: 'manila-ocean-park',
    category: 'laro',
    title: 'Manila Ocean Park at family activities',
    metaTitle: 'Manila Ocean Park: Family Activities malapit sa Luneta',
    metaDescription: 'Manila Ocean Park sa Manila Bay — family-friendly attraction malapit sa Bantayog ni Rizal, na pwede mong idagdag sa itinerary kasama ang park.',
    intro: 'Ang Manila Ocean Park ay nasa bahagi ng Manila Bay sa kanlurang dulo ng Luneta area. Mainam itong family-oriented na karugtong ng itinerary, lalo na kung may mga bata.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'ano',
        title: 'Ano ang Manila Ocean Park',
        body: 'Isang oceanarium at attraction sa Manila Bay na may aquarium, show, at edukasyonal na exhibit. Isa ito sa mga pinakakilalang family destination sa tabi ng Luneta.'
      },
      {
        id: 'layo',
        title: 'Layo mula Luneta',
        body: 'Nasa kanlurang dulo ng Rizal Park area, humigit-kumulang 1–2 km mula monumento. Maikling taxi o ride-hailing, o 15–20 minutong lakad sa baywalk.'
      },
      {
        id: 'bata',
        title: 'Para sa pamilya',
        body: 'May mga exhibit at show na bagay para sa bata. Maglaan ng 2–3 oras, at i-check ang show schedule bago pumunta para hindi maputol.'
      },
      {
        id: 'tips',
        title: 'Tips sa pagpunta',
        body: 'Ang oras at ticket ay nagbabago; i-check ang kasalukuyang advisory. Magdala ng tubig at iwasan ang tanghali kung gusto mong iwasan ang crowd.'
      }
    ],
    faq: [
      { q: 'Malapit ba ang Manila Ocean Park sa Luneta?', a: 'Oo, nasa Manila Bay sa kanlurang dulo ng Rizal Park area — humigit-kumulang 1–2 km mula monumento.' },
      { q: 'Ilang oras ang kailangan?', a: 'Humigit-kumulang 2–3 oras para sa aquarium at show.' },
      { q: 'Pwede bang pagsamahin sa park visit?', a: 'Oo, gawing morning sa Luneta at afternoon sa Ocean Park.' },
      { q: 'May bayad ba?', a: 'Oo, may entrance at show ticket. I-check ang kasalukuyang presyo bago pumunta.' }
    ],
    related: ['pamilyang-may-bata', 'family-restaurants', 'rainy-day-indoor', 'half-day-luneta']
  },
  {
    slug: 'rainy-day-indoor',
    category: 'laro',
    title: 'Rainy day indoor alternatives',
    metaTitle: 'Rainy Day sa Maynila: Indoor Alternatives at Museums near Luneta',
    metaDescription: 'Kung umulan, narito ang indoor alternatives malapit sa Bantayog ni Rizal — National Museum, mall, at museum sa Intramuros para sa maayos na araw.',
    intro: 'Tuwing tag-ulan, ang outdoor na park visit ay maaaring maabala. Buti na lamang, ang mga museum at mall sa paligid ng Luneta ay nagbibigay ng maayos at edukasyonal na alternatibo.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'national-museum',
        title: 'National Museum complex',
        body: 'Ang National Museum of Anthropology at Fine Arts ay nasa gilid ng Rizal Park. Air-conditioned at may kultural at sining na konteksto — mainam na alternatibo sa ulan.'
      },
      {
        id: 'mall',
        title: 'Mall sa Ermita',
        body: 'Ang Robinsons Place Manila at SM City Manila ay may shopping, kainan, at cinema. Pwede itong maging buong araw na pahingahan habang umaapaw ang ulan.'
      },
      {
        id: 'intramuros-museum',
        title: 'Museum sa Intramuros',
        body: 'May mga museum at gallery din sa loob ng Walled City (hal. Casa Manila) na bagay para sa heritage indoor walk kapag umuulan.'
      },
      {
        id: 'tips',
        title: 'Tips sa rainy day',
        body: 'Suriin ang PAGASA advisory bago bumiyahe. Magdala ng payong, at piliin ang indoor stop na malapit sa iyong ruta.'
      }
    ],
    faq: [
      { q: 'Saan pwede pumunta kapag umuulan?', a: 'National Museum, mall sa Ermita, at museum sa Intramuros ang mga mainam na indoor stop.' },
      { q: 'Libre ba ang National Museum?', a: 'Karaniwang libre ang entrance sa National Museum; i-check ang kasalukuyang advisory bago pumunta.' },
      { q: 'Malapit ba sa Luneta ang mall?', a: 'Oo, ang Robinsons Place at SM City Manila ay nasa maikling biyahe mula Rizal Park.' },
      { q: 'Pwede bang buong araw sa mall?', a: 'Oo, may shopping, kainan, at cinema para sa rainy day plan.' }
    ],
    related: ['kung-umulan', 'manila-ocean-park', 'intramuros-day-trip', 'paano-pumunta']
  },
  {
    slug: 'manila-bay-sunset',
    category: 'laro',
    title: 'Manila Bay sunset sa Roxas Boulevard',
    metaTitle: 'Manila Bay Sunset: Roxas Boulevard Baywalk Guide',
    metaDescription: 'Paano panoorin ang Manila Bay sunset mula Roxas Boulevard — baywalk guide, best time, at kung paano pagsamahin sa Bantayog ni Rizal visit.',
    intro: 'Ang Manila Bay sunset ay isa sa mga pinakasikat na tanawin sa Maynila. Mula sa Roxas Boulevard baywalk — na nasa maikling lakad mula Luneta — pwede mong panoorin ito pagkatapos ng monumento.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'baywalk',
        title: 'Ang baywalk',
        body: 'Ang baywalk sa Roxas Boulevard ay ang pinakakilalang spot para sa Manila Bay sunset. Nasa maikling lakad o short ride mula Bantayog ni Rizal.'
      },
      {
        id: 'oras',
        title: 'Best time',
        body: 'Ang sunset ay karaniwang 5:30–6:30 PM, depende sa buwan. Dumating nang 30–45 minuto nang maaga para sa magandang spot at liwanag.'
      },
      {
        id: 'combine',
        title: 'Pagsamahin sa monumento',
        body: 'Gawing hapon ang monumento visit, pagkatapos ay lakarin o sumakay papuntang baywalk para sa sunset. Isang maikling at magandang ruta ito.'
      },
      {
        id: 'tips',
        title: 'Tips sa sunset',
        body: 'Magdala ng tubig at payong kung mainit. Ang baywalk ay matao tuwing weekend; manatili sa maayos na ilaw na bahagi sa gabi.'
      }
    ],
    faq: [
      { q: 'Saan pinakamagandang manood ng Manila Bay sunset?', a: 'Sa Roxas Boulevard baywalk, na nasa maikling lakad mula Luneta.' },
      { q: 'Anong oras ang sunset?', a: 'Karaniwang 5:30–6:30 PM, depende sa buwan. Dumating nang maaga para sa spot.' },
      { q: 'Pwede bang lakarin mula monumento?', a: 'Oo, maikling lakad o short ride lamang mula Bantayog ni Rizal.' },
      { q: 'Matao ba tuwing weekend?', a: 'Oo, lalo na sa hapon at gabi. Mas payapa ang weekday.' }
    ],
    related: ['seaside-restaurants', 'evening-promenade', 'pinakamagandang-oras', 'photography-guide']
  },
  {
    slug: 'fort-santiago-route',
    category: 'laro',
    title: 'Fort Santiago at Manila Cathedral cultural walk',
    metaTitle: 'Fort Santiago at Manila Cathedral: Cultural Walk mula Luneta',
    metaDescription: 'Cultural walking route mula Bantayog ni Rizal papuntang Fort Santiago at Manila Cathedral — heritage stops na kaugnay sa buhay ni José Rizal.',
    intro: 'Ang Fort Santiago at Manila Cathedral ay mga pangunahing heritage stop na nag-uugnay sa kuwento ni Rizal at ng Maynila. Maaaring gawing isang cultural walk ang mga ito mula Luneta.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'fort',
        title: 'Fort Santiago',
        body: 'Dito ikinulong si Rizal bago siya barilin. Ang Fort Santiago ay may Rizal Shrine at mga exhibit na nagpapakita ng kanyang huling araw — isang mahalagang stop para sa sinumang nagnanais maunawaan ang kanyang kuwento.'
      },
      {
        id: 'cathedral',
        title: 'Manila Cathedral',
        body: 'Ang Manila Cathedral ay ang mother church ng Roman Catholic Archdiocese ng Maynila. Mainam itong maikling stop para sa architecture at religious heritage.'
      },
      {
        id: 'san-agustin',
        title: 'San Agustin Church',
        body: 'Bahagi ng UNESCO World Heritage Site ng Baroque Churches ng Pilipinas. Isa sa mga pinakamatandang simbahan at may museum sa loob.'
      },
      {
        id: 'paano',
        title: 'Paano pumunta',
        body: 'Mula Luneta, jeepney, taxi, o ride-hailing papuntang Intramuros (humigit-kumulang 2–3 km). Maglaan ng 3–4 oras para sa buong cultural walk.'
      }
    ],
    faq: [
      { q: 'Malapit ba ang Fort Santiago sa Luneta?', a: 'Humigit-kumulang 2–3 km. Maaaring jeepney, taxi, o ride-hailing papunta sa Intramuros.' },
      { q: 'Saan ikinulong si Rizal?', a: 'Sa Fort Santiago, kung saan may Rizal Shrine sa loob.' },
      { q: 'May bayad ba sa Fort Santiago?', a: 'May entrance fee ang Fort Santiago; i-check ang kasalukuyang presyo bago pumunta.' },
      { q: 'Ilang oras ang cultural walk?', a: 'Humigit-kumulang 3–4 oras para sa Fort Santiago, Manila Cathedral, at San Agustin.' }
    ],
    related: ['intramuros-walking', 'intramuros-day-trip', 'luneta-landmarks', 'si-jose-rizal']
  },
  {
    slug: 'evening-promenade',
    category: 'laro',
    title: 'Evening promenade sa Roxas Boulevard',
    metaTitle: 'Evening Promenade sa Roxas Boulevard: Night Walk mula Luneta',
    metaDescription: 'Gabing lakad sa Roxas Boulevard at baywalk mula Bantayog ni Rizal — evening promenade, sunset, at relaxed na night activity sa Maynila.',
    intro: 'Tuwing gabi, ang Roxas Boulevard at baywalk ay nabubuhay bilang promenade. Maaaring gawing evening walk ang pagitan ng monumento at ng Manila Bay — lalo na pagkatapos ng sunset.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'promenade',
        title: 'Ang baywalk sa gabi',
        body: 'Ang baywalk ay may naka-light na bay view sa gabi at maraming naglalakad para sa hangin. Mainam itong relaxed na activity pagkatapos ng park visit.'
      },
      {
        id: 'oras',
        title: 'Best time',
        body: 'Simulan pagkatapos ng sunset (humigit-kumulang 6:30 PM) habang presko pa ang hangin. Iwasan ang paglalim ng gabi kung mag-isa.'
      },
      {
        id: 'safety',
        title: 'Safety',
        body: 'Manatili sa maayos na ilaw na bahagi at sa grupo kung maaari. Gamitin ang ride-hailing para sa uwi, lalo na kung may inumin.'
      },
      {
        id: 'tips',
        title: 'Tips sa gabi',
        body: 'Magdala ng payong kung mainit, at i-check ang oras ng establishment kung gusto mong kumain pagkatapos. Maghanda ng cash at ride-hailing app.'
      }
    ],
    faq: [
      { q: 'Ligtas ba ang evening walk sa baywalk?', a: 'Oo sa maayos na ilaw na bahagi at sa grupo. Gamitin ang ride-hailing para sa uwi.' },
      { q: 'Anong oras pinakamaganda?', a: 'Pagkatapos ng sunset, humigit-kumulang 6:30 PM, habang presko pa ang hangin.' },
      { q: 'Pwede bang lakarin mula monumento?', a: 'Oo, maikling lakad mula Bantayog ni Rizal papuntang Roxas Boulevard baywalk.' },
      { q: 'May kainan ba sa gabi?', a: 'Oo, ang Roxas Boulevard at Malate ay may restaurant at bar na bukas hanggang gabi.' }
    ],
    related: ['manila-bay-sunset', 'nightlife-food', 'seaside-restaurants', 'kaligtasan-turista']
  },
  {
    slug: 'picnic-luneta',
    category: 'laro',
    title: 'Picnic at relaxation guide sa Luneta',
    metaTitle: 'Picnic sa Luneta: Where to Relax at Rizal Park',
    metaDescription: 'Gabay sa picnic at pagpapahinga sa Rizal Park — kung saan pwede umupo, may lilim, at tips para sa maayos na afternoon sa tabi ng Bantayog ni Rizal.',
    intro: 'Higit pa sa pagbisita sa monumento, ang Rizal Park ay isang malawak na hardin kung saan pwede kang mag-picnic at magpahinga. Ang susi ay ang spot na may lilim, bangko, at maayos na oras.',
    updated: 'Oktubre 2026',
    sections: [
      {
        id: 'lilim',
        title: 'Spot na may lilim',
        body: 'Hanapin ang mga puno at gazebo sa gilid ng lawn para sa lilim. Ang direktang tapat ng monumento ay maaaring mainit tuwing tanghali, kaya mas mainam ang bahaging may puno sa bandang hapon.'
      },
      {
        id: 'bangko-lawn',
        title: 'Bangko at lawn',
        body: 'May mga bangko sa paligid ng hardin para sa maikling pahinga. Para sa picnic, pumili ng lawn area na hindi bahagi ng ceremonial zone — at iwan ang lugar nang malinis.'
      },
      {
        id: 'tips',
        title: 'Tips sa picnic',
        body: 'Magdala ng sariling tubig, mat, at trash bag. Iwasan ang tanghaling tapat, at huwag mag-iwan ng basura para manatiling maayos ang parke para sa susunod na bisita.'
      },
      {
        id: 'iwas-tanghali',
        title: 'Iwas sa pinakamainit',
        body: 'Ang pinakakomportable ay bago mag-9:00 AM at pagkalipas ng 4:00 PM. Kung tanghali, lumipat sa lilim o sa indoor na museum at mall.'
      }
    ],
    faq: [
      { q: 'Pwede bang mag-picnic sa Rizal Park?', a: 'Oo, ang parke ay may lawn at hardin na bagay para sa picnic at pagpapahinga. Iwasan ang ceremonial area at iwan ang lugar nang malinis.' },
      { q: 'May lilim ba sa parke?', a: 'May mga puno at gazebo sa gilid ng lawn. Ang bahaging may puno sa hapon ay pinakakomportable.' },
      { q: 'May bangko ba?', a: 'Oo, may mga bangko sa paligid ng hardin para sa maikling pahinga.' },
      { q: 'Anong oras pinakamainam?', a: 'Bago mag-9:00 AM o pagkalipas ng 4:00 PM para iwas sa init.' }
    ],
    related: ['half-day-luneta', 'pinakamagandang-oras', 'pamilyang-may-bata', 'manila-bay-sunset']
  }
];

export function getTopic(slug: string): TopicContent | undefined {
  return topics.find((topic) => topic.slug === slug);
}

export function getTopicsByCategory(category: TopicCategory): TopicContent[] {
  return topics.filter((topic) => topic.category === category);
}

export function relatedTopics(slug: string): TopicContent[] {
  const topic = getTopic(slug);
  if (!topic) return [];
  return topic.related
    .map((rel) => getTopic(rel))
    .filter((item): item is TopicContent => Boolean(item));
}
