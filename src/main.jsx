import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { A, F as FILMS, S as SONGS, P as PLAYS } from './data';
import { metaFor, SITE as SITE_URL } from './seo';
import { currentPath, parse, navigate, installLinkHandler } from './router';
import { narrationAudio, songAudio } from './audio';
import Hakawati, { HakawatiPage } from './hakawati';
import './styles.css';
import { collaboratorsOf, worksOf, workMeta, searchAll, decadeBuckets, decadeOf, workTypesOf, birthYear, ensureRegistry, stats } from './relations';

const byYear = (a, b) => (a.y == null ? Infinity : a.y) - (b.y == null ? Infinity : b.y);
const yearLabel = year => year == null ? 'غير محددة' : ar(year);
const F = [...FILMS].sort(byYear);
const S = [...SONGS].sort(byYear);
const P = [...PLAYS].sort(byYear);
const K = { sing: 'الغناء', act: 'التمثيل', dir: 'الإخراج', comp: 'التلحين', lyr: 'كتابة الكلمات' };
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const no = i => ar(String(i + 1).padStart(3, '0'));
const nz = s => s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const dg = s => s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const bd = y => (y.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/\d+/) || [0])[0];
const AM = Object.fromEntries(A.map(x => [x.id, x]));
const FM = Object.fromEntries(F.map(x => [x.id, x]));
const PM = Object.fromEntries(P.map(x => [x.id, x]));
const SM = Object.fromEntries(S.map(x => [x.id, x]));
const AR = A.filter(x => x.w.length);

const IMG = {
  'artist:shadi': { u: '/images/artist-shadi.jpg', c: "ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author", alt: "شادي عبد السلام في صورة فوتوغرافية" },
  'artist:naji': { u: '/images/artist-naji.jpg', c: "ويكيميديا كومنز · الملكية العامة · Khayr al-Din al-Zirikli", alt: "إبراهيم ناجي في صورة فوتوغرافية" },
  'artist:karim': { u: '/images/artist-karim.jpg', c: "ويكيميديا كومنز · الملكية العامة · unknown Author", alt: "محمد كريم في صورة فوتوغرافية" },
  'artist:hassan': { u: '/images/artist-hassan.jpg', c: "ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author", alt: "حسن الإمام في صورة فوتوغرافية" },
  'artist:ezz': { u: '/images/artist-ezz.jpg', c: "ويكيميديا كومنز · الملكية العامة · The original uploader was Barbarosa at Arabic Wikipedia.", alt: "عز الدين ذو الفقار في صورة فوتوغرافية" },
  'artist:niazi': { u: '/images/artist-niazi.jpg', c: "ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author", alt: "نيازي مصطفى في صورة فوتوغرافية" },
  'artist:mohamedawad': { u: '/images/artist-mohamedawad.jpg', c: "ويكيبيديا العربية · الملكية العامة · غير معروف", alt: "محمد عوض في صورة فوتوغرافية" },
  'artist:tawfik': { u: '/images/artist-tawfik.jpg', c: "ويكيبيديا العربية · الملكية العامة · غير معروف", alt: "توفيق الدقن في صورة فوتوغرافية" },
  'artist:zakitalimat': { u: '/images/artist-zakitalimat.jpg', c: "ويكيبيديا العربية · الملكية العامة · غير معروف", alt: "زكي طليمات في صورة فوتوغرافية" },
  'artist:salahmansour': { u: '/images/artist-salahmansour.jpg', c: "ويكيبيديا العربية · الملكية العامة · غير معروف", alt: "صلاح منصور في صورة فوتوغرافية" },
  'artist:marimounib': { u: '/images/artist-marimounib.jpg', c: "ويكيبيديا العربية · الملكية العامة · غير معروف", alt: "ماري منيب في صورة فوتوغرافية" },
  'artist:widahamdi': { u: '/images/artist-widahamdi.jpg', c: "ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author", alt: "وداد حمدي في صورة فوتوغرافية" },
  'artist:baligh': { u: '/images/artist-baligh.jpg', c: "ويكيميديا كومنز · الملكية العامة · See the source at ar.wikipedia.org, http://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Baligh_hamdy.jpg", alt: "بليغ حمدي في صورة فوتوغرافية" },
  'artist:qabbani': { u: '/images/artist-qabbani.jpg', c: "ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author", alt: "نزار قباني في صورة فوتوغرافية" },
  'artist:sunbati': { u: '/images/artist-sunbati.jpg', c: "ويكيميديا كومنز · الملكية العامة · none", alt: "رياض السنباطي في صورة فوتوغرافية" },
  'artist:abuseif': { u: '/images/artist-abuseif.jpg', c: "ويكيميديا كومنز · الملكية العامة · elCinema", alt: "صلاح أبو سيف في صورة فوتوغرافية" },
  'artist:chahine': { u: '/images/artist-chahine.jpg', c: "ويكيميديا كومنز · الملكية العامة · First Published in Al - Ahram Daily News Paper when he launched his film (The 6th Day) - (اليوم السادس)", alt: "يوسف شاهين في صورة فوتوغرافية" },
  'artist:ahmedabdelkader': { u: '/images/artist-ahmedabdelkader.jpg', c: "ويكيميديا كومنز · CC BY-SA ٤٫٠ · ورثة أحمد عبد القادر \"Ahmed Abdel Kader Family\"", alt: "أحمد عبد القادر في صورة فوتوغرافية" },
  'artist:samira': { u: '/images/artist-samira.jpg', c: "ويكيميديا كومنز · CC BY ٣٫٠ · Masry1973", alt: "سميرة أحمد في لقطة من مسلسل «يا ورد مين يشتريك»" },
  'artist:estefan': { u: '/images/artist-estefan.jpg', c: "ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author", alt: "إستيفان روستي في صورة فوتوغرافية" },
  'artist:adlelemam': { u: '/images/artist-adlelemam.jpg', c: 'ويكيميديا كومنز · CC BY ٢٫٠ · Adel Imam 2009.jpg', alt: 'عادل إمام في صورة فوتوغرافية' },
  'artist:nour': { u: '/images/artist-nour.jpg', c: 'ويكيميديا كومنز · الملكية العامة · Raafat', alt: 'نور الشريف في صورة فوتوغرافية' },
  'artist:bousi': { u: '/images/artist-bousi.jpg', c: 'ويكيميديا كومنز · CC BY ٢٫٠ · ISLAM KOTB', alt: 'بوسي في صورة فوتوغرافية' },
  'artist:helmybaker': { u: '/images/artist-helmybaker.jpg', c: 'ويكيميديا كومنز · CC BY ٣٫٠ · EL Osboa الأسبوع', alt: 'حلمي بكر في صورة فوتوغرافية' },
  'artist:nabiela': { u: '/images/artist-nabiela.jpg', c: 'ويكيميديا كومنز · CC BY ٣٫٠ · وكالة أنباء الشرق الأوسط', alt: 'نبيلة عبيد في صورة فوتوغرافية' },
  'artist:mohamedsabry': { u: '/images/artist-mohamedsabry.jpg', c: 'ويكيميديا كومنز · CC BY ٢٫٠ · daly3d abd', alt: 'محمد صبحي في صورة فوتوغرافية' },
  'artist:abdelrahmanelabnoudi': { u: '/images/artist-abdelrahmanelabnoudi.jpg', c: 'ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz', alt: 'عبد الرحمن الأبنودي في صورة فوتوغرافية' },
  'artist:nadiaelgendy': { u: '/images/artist-nadiaelgendy.jpg', c: 'ويكيميديا كومنز · CC BY ٣٫٠ · MTV Lebanon', alt: 'نادية الجندي في صورة فوتوغرافية' },
  'artist:ahmedbadir': { u: '/images/artist-ahmedbadir.jpg', c: 'ويكيميديا كومنز · CC BY ٣٫٠ · EL Osboa الأسبوع', alt: 'أحمد بدير في صورة فوتوغرافية' },
  'artist:mahmoudelgendy': { u: '/images/artist-mahmoudelgendy.jpg', c: 'ويكيميديا كومنز · CC BY ٣٫٠ · Wada7 France', alt: 'محمود الجندي في صورة فوتوغرافية' },
  'artist:hady': { u: '/images/artist-hady.jpg', c: 'ويكيميديا كومنز · CC BY ٣٫٠ · Alhayah Series TV', alt: 'هادي الجيار في صورة فوتوغرافية' },
  'artist:husseinfahmy': { u: '/images/artist-husseinfahmy.jpg', c: 'ويكيميديا كومنز · CC BY-SA ٣٫٠ · Raafat', alt: 'حسين فهمي في صورة فوتوغرافية' },
  'artist:soheirbabli': { u: '/images/artist-soheirbabli.jpg', c: 'ويكيميديا كومنز · الملكية العامة · شركة الإنتاج', alt: 'سهير البابلي في صورة فوتوغرافية' },
  'artist:samirghanem': { u: '/images/artist-samirghanem.jpg', c: 'ويكيميديا كومنز · CC BY ٢٫٠ · سباق المشاهدين', alt: 'سمير غانم في صورة فوتوغرافية' },
  'artist:mahmoudabdelaziz': { u: '/images/artist-mahmoudabdelaziz.jpg', c: 'ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz · بورتريه مرسوم', alt: 'بورتريه مرسوم بريشة عصام عزوز، ليس صورة فوتوغرافية لـمحمود عبد العزيز', kind: 'بورتريه مرسوم بريشة عصام عزوز، ليس صورة فوتوغرافية' },
  'artist:kamelshennawy2': { u: '/images/artist-kamelshennawy2.jpg', c: 'ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz · رسم توضيحي', alt: 'رسم توضيحي، ليس صورة فوتوغرافية لـكامل الشناوي', kind: 'رسم توضيحي، ليس صورة فوتوغرافية' },
  'artist:sayeddarwish': { u: '/images/artist-sayeddarwish.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'سيد درويش في صورة فوتوغرافية' },
  'artist:kamelkhalai': { u: '/images/artist-kamelkhalai.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'كامل الخلعي في صورة فوتوغرافية' },
  'artist:ragaaabdo': { u: '/images/artist-ragaaabdo.jpg', c: 'ويكيميديا كومنز · CC0 · Bebo106', alt: 'رجاء عبده في صورة فوتوغرافية' },
  'artist:zakimurad': { u: '/images/artist-zakimurad.jpg', c: 'ويكيميديا كومنز · CC BY-SA ٤٫٠ · Mithaq.g', alt: 'زكي مراد في صورة فوتوغرافية' },
  'artist:aidaelshaer': { u: '/images/artist-aidaelshaer.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'عايدة الشاعر في صورة فوتوغرافية' },
  'artist:alia': { u: '/images/artist-alia.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'علية التونسية في صورة فوتوغرافية' },
  'artist:nouralhoda': { u: '/images/artist-nouralhoda.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'نور الهدى في صورة فوتوغرافية' },
  'artist:zahraelola': { u: '/images/artist-zahraelola.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'زهرة العلا في صورة فوتوغرافية' },
  'artist:zouzounabil': { u: '/images/artist-zouzounabil.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'زوزو نبيل في صورة فوتوغرافية' },
  'artist:nabulsi': { u: '/images/artist-nabulsi.jpg', c: 'ويكيميديا كومنز · الملكية العامة · Some production company photographer', alt: 'عبد السلام النابلسي في صورة فوتوغرافية' },
  'artist:kasri': { u: '/images/artist-kasri.jpg', c: 'ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Ahmed elsebay', alt: 'عبد الفتاح القصري في صورة فوتوغرافية' },
  'artist:abdullahghaith': { u: '/images/artist-abdullahghaith.jpg', c: 'ويكيميديا كومنز · الملكية العامة · ALbayan', alt: 'عبد الله غيث في صورة فوتوغرافية' },
  'artist:lailafawzy': { u: '/images/artist-lailafawzy.jpg', c: 'ويكيميديا كومنز · الملكية العامة · Armand', alt: 'ليلى فوزي في صورة فوتوغرافية' },
  'artist:magdakhatib': { u: '/images/artist-magdakhatib.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'ماجدة الخطيب في صورة فوتوغرافية' },
  'artist:ahmedzaki': { u: '/images/artist-ahmedzaki.jpg', c: 'ويكيميديا كومنز · الملكية العامة · شركة الإنتاج', alt: 'أحمد زكي في صورة فوتوغرافية' },
  'artist:ahmedramzy': { u: '/images/artist-ahmedramzy.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'أحمد رمزي في صورة فوتوغرافية' },
  'artist:shams': { u: '/images/artist-shams.jpg', c: 'ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Slmcom', alt: 'شمس البارودي في صورة فوتوغرافية' },
  'artist:mervat': { u: '/images/artist-mervat.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'ميرفت أمين في صورة فوتوغرافية' },
  'artist:naglaa': { u: '/images/artist-naglaa.jpg', c: 'ويكيميديا كومنز · الملكية العامة · شركة الإنتاج', alt: 'نجلاء فتحي في صورة فوتوغرافية' },
  'artist:madihakamel': { u: '/images/artist-madihakamel.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'مديحة كامل في صورة فوتوغرافية' },
  'artist:nahed': { u: '/images/artist-nahed.jpg', c: 'ويكيميديا كومنز · الملكية العامة · شركة الإنتاج', alt: 'ناهد شريف في صورة فوتوغرافية' },
  'artist:soheirramzy': { u: '/images/artist-soheirramzy.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'سهير رمزي في صورة فوتوغرافية' },
  'artist:lailataher': { u: '/images/artist-lailataher.jpg', c: 'ويكيميديا كومنز · الملكية العامة · Ashkroft Bombai', alt: 'ليلى طاهر في صورة فوتوغرافية' },
  'artist:eldeif': { u: '/images/artist-eldeif.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'الضيف أحمد في صورة فوتوغرافية' },
  'artist:abubakr': { u: '/images/artist-abubakr.jpg', c: 'ويكيميديا كومنز · الملكية العامة · مصور يعمل لصالح شركة الإنتاج', alt: 'أبو بكر عزت في صورة فوتوغرافية' },
  'artist:saidsaleh': { u: '/images/artist-saidsaleh.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'سعيد صالح في صورة فوتوغرافية' },
  'artist:umm': { u: '/images/artist-umm.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'أم كلثوم في صورة فوتوغرافية بجوار الأهرامات' },
  'artist:halim': { u: '/images/artist-halim.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'عبد الحليم حافظ في صورة فوتوغرافية' },
  'artist:wahab': { u: '/images/artist-wahab.jpg', c: "ويكيميديا كومنز · الملكية العامة · Unknown - probably dead the photo was first published in Egypt and taken by a government photographer working for the local press", alt: "محمد عبد الوهاب في صورة فوتوغرافية" },
  'artist:farid': { u: '/images/artist-farid.jpg', c: 'ويكيميديا كومنز · CC BY-SA ٣٫٠', alt: 'فريد الأطرش ممثلاً ومطرباً يحمل العود' },
  'artist:asmahan': { u: '/images/artist-asmahan.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'أسمهان في صورة شخصية بالأبيض والأسود' },
  'artist:laila': { u: '/images/artist-laila.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'ليلى مراد في صورة شخصية بالأبيض والأسود في الأربعينيات' },
  'artist:sabah': { u: '/images/artist-sabah.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'صباح في صورة من عام 1961' },
  'artist:warda': { u: '/images/artist-warda.jpg', c: 'ويكيميديا كومنز · الملكية العامة في الجزائر', alt: 'وردة الجزائرية في صورة عام 1977' },
  'film:almaz-abdo': { u: '/images/artist-warda.jpg', c: 'ويكيميديا كومنز · الملكية العامة في الجزائر', alt: 'صورة وردة الجزائرية، بطلة فيلم ألمظ وعبده الحامولي' },
  'film:amira-al-arab': { u: '/images/artist-warda.jpg', c: 'ويكيميديا كومنز · الملكية العامة في الجزائر', alt: 'صورة وردة الجزائرية، بطلة فيلم أميرة العرب' },
  'artist:faten': { u: '/images/film-faten.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'فاتن حمامة في صورة فوتوغرافية' },
  'artist:shadia': { u: '/images/film-shadia.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'شادية في صورة فوتوغرافية من عام 1957' },
  'artist:omar': { u: '/images/artist-omar.jpg', c: 'ويكيميديا كومنز · CC0', alt: 'عمر الشريف في بطولة بريدج بأمستردام عام 1967' },
  'artist:ismail': { u: '/images/artist-ismail.jpg', c: "ويكيميديا كومنز · الملكية العامة · Some Photographer working for the production company", alt: "إسماعيل ياسين في صورة فوتوغرافية" },
  'artist:soad': { u: '/images/artist-soad.jpg', c: "ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author", alt: "سعاد حسني في صورة فوتوغرافية" },
  'artist:hind': { u: '/images/artist-hind.jpg', c: "ويكيميديا كومنز · الملكية العامة · Not credited", alt: "هند رستم في صورة فوتوغرافية" },
  'artist:nadia': { u: '/images/artist-nadia.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'نادية لطفي في صورة فوتوغرافية' },
  'artist:tahia': { u: '/images/artist-tahia.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'تحية كاريوكا في صورة فوتوغرافية' },
  'artist:samia': { u: '/images/artist-samia.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'سامية جمال في صورة فوتوغرافية' },
  'artist:rihani': { u: '/images/artist-rihani.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'نجيب الريحاني في صورة فوتوغرافية' },
  'artist:wahbi': { u: '/images/artist-wahbi.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'يوسف وهبي في صورة فوتوغرافية' },
  'artist:meligy': { u: '/images/artist-meligy.jpg', c: "ويكيميديا كومنز · الملكية العامة · Egyptian Production Film Company photographer (The Production Company Gebreel Telhamy Films... أفلام جبرائيل تلحمي)", alt: "محمود المليجي في صورة فوتوغرافية" },
  'artist:rushdy': { u: '/images/artist-rushdy.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'رشدي أباظة في صورة فوتوغرافية' },
  'artist:zulfikar': { u: '/images/artist-zulfikar.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'صلاح ذو الفقار في صورة فوتوغرافية' },
  'artist:wagdi': { u: '/images/artist-wagdi.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'أنور وجدي في صورة فوتوغرافية' },
  'film:intisar': { u: '/images/artist-asmahan.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'أسمهان بطلة فيلم انتصار الشباب (1941)' },
  'film:wardaabyad': { u: '/images/film-wardaabyad.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'ملصق فيلم الوردة البيضاء (1933)' },
  'film:wedad': { u: '/images/film-wedad.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'أم كلثوم في فيلم وداد (1936)' },
  'film:salama': { u: '/images/film-salama.png', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'لقطة من فيلم سلامة (1945)' },
  'film:ghazl': { u: '/images/film-ghazl.jpg', c: 'ويكيميديا كومنز · الملكية العامة', alt: 'نجيب الريحاني مع بعض الممثلين في كواليس غزل البنات (1949)' },
  'film:afrita': { u: '/images/film-afrita.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'فريد الأطرش وسامية جمال في عفريتة هانم (1949)' },
  'film:sira': { u: '/images/film-faten.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'فاتن حمامة بطلة صراع في الوادي (1954)' },
  'film:ismailg': { u: '/images/film-ismail.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'إسماعيل ياسين بطل إسماعيل ياسين في الجيش (1955)' },
  'film:lahn': { u: '/images/artist-halim.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'عبد الحليم حافظ بطل لحن الوفاء (1955)' },
  'film:shabab': { u: '/images/film-shadia.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'شادية بطلة شباب امرأة (1956)' },
  'film:bab': { u: '/images/film-hind.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'هند رستم بطلة باب الحديد (1958)' },
  'film:bayn': { u: '/images/film-faten.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'فاتن حمامة بطلة بين الأطلال (1959)' },
  'film:doaa': { u: '/images/film-faten.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'فاتن حمامة بطلة دعاء الكروان (1959)' },
  'film:zawja': { u: '/images/film-shadia.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'شادية بطلة الزوجة الثانية (1967)' },
  'film:abi': { u: '/images/artist-halim.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'عبد الحليم حافظ بطل أبي فوق الشجرة (1969)' },
  'film:ard': { u: '/images/film-meligy.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'محمود المليجي ويوسف وهبي في لقطة من فيلم سيف الجلاد (1944)، والمليجي بطل الأرض' },
  'film:zoza': { u: '/images/film-zoza.jpg', c: 'ويكيميديا كومنز · الملكية العامة', alt: 'سعاد حسني في لقطة من فيلم خلي بالك من زوزو (1972)' },
  'film:karnak': { u: '/images/film-karnak.jpg', c: 'ويكيميديا كومنز · الملكية العامة', alt: 'ملصق فيلم الكرنك (1975)' },
  'film:mummy': { u: '/images/film-mummy.jpg', c: 'ويكيميديا كومنز · الملكية العامة المصرية', alt: 'ملصق فيلم المومياء لعام ١٩٦٩' },
  'artist:mounira': { u: '/images/artist-mounira.jpg', c: 'ويكيميديا كومنز · الملكية العامة · Sherief1992', alt: 'منيرة المهدية في صورة شخصية' },
  'artist:fathia': { u: '/images/artist-fathia.jpg', c: 'ويكيميديا كومنز · الملكية العامة · alaraby.co.uk', alt: 'فتحية أحمد في صورة شخصية' },
  'artist:fawzi': { u: '/images/artist-fawzi.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'محمد فوزي في صورة شخصية' },
  'artist:imam': { u: '/images/artist-imam.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'الشيخ إمام يحمل عوده' },
  'artist:karem': { u: '/images/artist-karem.jpg', c: 'ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Dodo91085', alt: 'كارم محمود في صورة شخصية' },
  'artist:huda': { u: '/images/artist-huda.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'هدى سلطان في صورة شخصية' },
  'artist:soadmohamed': { u: '/images/artist-soadmohamed.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'سعاد محمد في صورة شخصية' },
  'artist:mekawy': { u: '/images/artist-mekawy.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'سيد مكاوي في صورة شخصية' },
  'artist:najah': { u: '/images/artist-najah.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'نجاح سلام في صورة شخصية' },
  'artist:fayza': { u: '/images/artist-fayza.jpg', c: 'ويكيميديا كومنز · الملكية العامة · تلفزيون ليبيا', alt: 'فايزة أحمد في صورة شخصية' },
  'artist:nagat': { u: '/images/artist-nagat.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'نجاة الصغيرة في صورة شخصية' },
  'artist:kassar': { u: '/images/artist-kassar.jpg', c: 'ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Bebo106', alt: 'علي الكسار في صورة شخصية' },
  'artist:hussein': { u: '/images/artist-hussein.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'حسين رياض في صورة شخصية' },
  'artist:aziza': { u: '/images/artist-aziza.jpg', c: 'ويكيميديا كومنز · الملكية العامة · Wadad Orfi', alt: 'عزيزة أمير في صورة من فيلم «ليلى» (١٩٢٧)' },
  'artist:asia': { u: '/images/artist-asia.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'آسيا داغر في صورة شخصية' },
  'artist:zaki': { u: '/images/artist-zaki.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'زكي رستم في صورة شخصية' },
  'artist:fatmarushdi': { u: '/images/artist-fatmarushdi.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'فاطمة رشدي في صورة شخصية' },
  'artist:bahiga': { u: '/images/artist-bahiga.jpg', c: 'ويكيميديا كومنز · الملكية العامة · Crimson2022 Alfred', alt: 'بهيجة حافظ في صورة شخصية' },
  'artist:emad': { u: '/images/artist-emad.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'عماد حمدي في صورة شخصية' },
  'artist:amina': { u: '/images/artist-amina.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'أمينة رزق في صورة شخصية' },
  'artist:zeinat': { u: '/images/artist-zeinat.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'زينات صدقي في صورة شخصية' },
  'artist:shokoko': { u: '/images/artist-shokoko.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'محمود شكوكو في صورة شخصية' },
  'artist:mary': { u: '/images/artist-mary.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'ماري كويني في صورة شخصية' },
  'artist:mazhar': { u: '/images/artist-mazhar.jpg', c: 'ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Bebo106', alt: 'أحمد مظهر في صورة شخصية' },
  'artist:madiha': { u: '/images/artist-madiha.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'مديحة يسري في صورة شخصية' },
  'artist:faridshawqi': { u: '/images/artist-faridshawqi.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'فريد شوقي في صورة شخصية' },
  'artist:madbouly': { u: '/images/artist-madbouly.jpg', c: 'ويكيميديا كومنز · CC BY-SA ٣٫٠ · Daliaamr', alt: 'عبد المنعم مدبولي في صورة شخصية' },
  'artist:mahmoudmorsy': { u: '/images/artist-mahmoudmorsy.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'محمود مرسي في صورة شخصية' },
  'artist:mohandes': { u: '/images/artist-mohandes.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'فؤاد المهندس في صورة شخصية' },
  'artist:shoukry': { u: '/images/artist-shoukry.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'شكري سرحان في صورة شخصية' },
  'artist:naima': { u: '/images/artist-naima.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'نعيمة عاكف في صورة شخصية' },
  'artist:sanaa': { u: '/images/artist-sanaa.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'سناء جميل في صورة شخصية' },
  'artist:mariam': { u: '/images/artist-mariam.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'مريم فخر الدين في صورة شخصية' },
  'artist:magda': { u: '/images/artist-magda.jpg', c: 'ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Bebo106', alt: 'ماجدة في صورة شخصية' },
  'artist:samiha': { u: '/images/artist-samiha.jpg', c: 'ويكيميديا كومنز · CC BY ٣٫٠ · Fujairah TV - تلفزيون الفجيرة', alt: 'سميحة أيوب في صورة شخصية' },
  'artist:lobna': { u: '/images/artist-lobna.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'لبنى عبد العزيز في صورة شخصية' },
  'artist:zubaida': { u: '/images/artist-zubaida.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'زبيدة ثروت في صورة شخصية' },
  'artist:togo': { u: '/images/artist-togo.jpg', c: 'ويكيميديا كومنز · CC BY-SA ٤٫٠ · Debastarr', alt: 'توجو مزراحي في صورة شخصية' },
  'artist:ahmedsalem': { u: '/images/artist-ahmedsalem.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'أحمد سالم في صورة شخصية' },
  'artist:mahmoudzulfikar': { u: '/images/artist-mahmoudzulfikar.jpg', c: 'ويكيميديا كومنز · الملكية العامة · Sweety 1990', alt: 'محمود ذو الفقار في صورة شخصية' },
  'artist:qasabgi': { u: '/images/artist-qasabgi.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'محمد القصبجي في صورة شخصية' },
  'artist:zakaria': { u: '/images/artist-zakaria.jpg', c: 'ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Classic 971', alt: 'زكريا أحمد في صورة شخصية' },
  'artist:aliismail': { u: '/images/artist-aliismail.jpg', c: 'ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Maggnum', alt: 'علي إسماعيل في صورة شخصية' },
  'artist:monir': { u: '/images/artist-monir.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'منير مراد في صورة شخصية' },
  'artist:tawil': { u: '/images/artist-tawil.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'كمال الطويل في صورة من خمسينيات القرن العشرين' },
  'artist:bayram': { u: '/images/artist-bayram.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'بيرم التونسي في صورة شخصية' },
  'artist:badie': { u: '/images/artist-badie.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'بديع خيري في صورة شخصية' },
  'artist:jahin': { u: '/images/artist-jahin.jpg', c: 'ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz', alt: 'صلاح جاهين في صورة شخصية' },
  'artist:shwikar': { u: '/images/artist-shwikar.jpg', c: 'ويكيميديا كومنز · الملكية العامة · غير معروف', alt: 'شويكار في صورة شخصية' },
  'artist:abdelazimmohamed': { u: '/images/artist-abdelazimmohamed.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "عبد العظيم محمد في صورة فوتوغرافية" },
  'artist:abdelmotaleb': { u: '/images/artist-abdelmotaleb.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "محمد عبد المطلب في صورة فوتوغرافية" },
  'artist:abdullahfarghaly': { u: '/images/artist-abdullahfarghaly.jpg', c: "ويكيميديا كومنز · الملكية العامة · The original uploader was Slmcom at Arabic Wikipedia.", alt: "عبد الله فرغلي في صورة فوتوغرافية" },
  'artist:abuzahra': { u: '/images/artist-abuzahra.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "عبد الرحمن أبو زهرة في صورة فوتوغرافية" },
  'artist:adelaadham': { u: '/images/artist-adelaadham.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "عادل أدهم في صورة فوتوغرافية" },
  'artist:adelmaamoun': { u: '/images/artist-adelmaamoun.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "عادل مأمون في صورة فوتوغرافية" },
  'artist:ahmedshafikkamel': { u: '/images/artist-ahmedshafikkamel.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "أحمد شفيق كامل في صورة فوتوغرافية" },
  'artist:ahmedsodky': { u: '/images/artist-ahmedsodky.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "أحمد صدقي في صورة فوتوغرافية" },
  'artist:alimahmoudtaha': { u: '/images/artist-alimahmoudtaha.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "علي محمود طه في صورة فوتوغرافية" },
  'artist:amin': { u: '/images/artist-amin.jpg', c: "ويكيبيديا العربية · استعمال عادل · إبراهيم والي", alt: "أمين الهنيدي في صورة فوتوغرافية" },
  'artist:barakat': { u: '/images/artist-barakat.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "هنري بركات في صورة فوتوغرافية" },
  'artist:bashara': { u: '/images/artist-bashara.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "بشارة واكيم في صورة فوتوغرافية" },
  'artist:daoudhosny': { u: '/images/artist-daoudhosny.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "داود حسني في صورة فوتوغرافية" },
  'artist:elsayedbeder': { u: '/images/artist-elsayedbeder.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "السيد بدير في صورة فوتوغرافية" },
  'artist:ezzat': { u: '/images/artist-ezzat.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "عزت العلايلي في صورة فوتوغرافية" },
  'artist:fatin': { u: '/images/artist-fatin.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "فطين عبد الوهاب في صورة فوتوغرافية" },
  'artist:ferdos': { u: '/images/artist-ferdos.jpg', c: "ويكيبيديا العربية · استعمال عادل · جولولي", alt: "فردوس محمد في صورة فوتوغرافية" },
  'artist:fouadnagm': { u: '/images/artist-fouadnagm.jpg', c: "ويكيبيديا العربية · استعمال عادل · موقع صحيفة الاقتصادية", alt: "أحمد فؤاد نجم في صورة فوتوغرافية" },
  'artist:galalsharqawy': { u: '/images/artist-galalsharqawy.jpg', c: "ويكيبيديا العربية · استعمال عادل · صحيفة في الفن", alt: "جلال الشرقاوي في صورة فوتوغرافية" },
  'artist:gamalmadkour': { u: '/images/artist-gamalmadkour.jpg', c: "ويكيبيديا العربية · استعمال عادل · dhliz.com", alt: "جمال مدكور في صورة فوتوغرافية" },
  'artist:gamel': { u: '/images/artist-gamel.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "جميل راتب في صورة فوتوغرافية" },
  'artist:moharam': { u: '/images/artist-moharam.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "محرم فؤاد في صورة فوتوغرافية" },
  'artist:nadiashokry': { u: '/images/artist-nadiashokry.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "نادية شكري في صورة فوتوغرافية" },
  'artist:samirwalidin': { u: '/images/artist-samirwalidin.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "سمير ولي الدين في صورة فوتوغرافية" },
  'artist:shafiknour': { u: '/images/artist-shafiknour.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "شفيق نور الدين في صورة فوتوغرافية" },
  'artist:abbasfares': { u: '/images/artist-abbasfares.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عباس فارس في صورة فوتوغرافية" },
  'artist:azizahilmy': { u: '/images/artist-azizahilmy.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عزيزة حلمي في صورة فوتوغرافية" },
  'artist:aqilarateb': { u: '/images/artist-aqilarateb.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عقيلة راتب في صورة فوتوغرافية" },
  'artist:nemat': { u: '/images/artist-nemat.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "نعمت مختار في صورة فوتوغرافية" },
  'artist:badiaasadek': { u: '/images/artist-badiaasadek.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "بديعة صادق في صورة فوتوغرافية" },
  'artist:soadmekawy': { u: '/images/artist-soadmekawy.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "سعاد مكاوي في صورة فوتوغرافية" },
  'artist:sayedesmail': { u: '/images/artist-sayedesmail.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "سيد إسماعيل في صورة فوتوغرافية" },
  'artist:shahrazad': { u: '/images/artist-shahrazad.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "شهرزاد في صورة من مجلة قديمة" },
  'artist:salehabdelhay': { u: '/images/artist-salehabdelhay.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "صالح عبد الحي في صورة فوتوغرافية" },
  'artist:abbasbalidi': { u: '/images/artist-abbasbalidi.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عباس البليدي في صورة فوتوغرافية" },
  'artist:abdelazizmahmoud': { u: '/images/artist-abdelazizmahmoud.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عبد العزيز محمود في صورة فوتوغرافية" },
  'artist:abdelghanisayed': { u: '/images/artist-abdelghanisayed.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عبد الغني السيد في صورة فوتوغرافية" },
  'artist:faydakamel': { u: '/images/artist-faydakamel.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "فايدة كامل في صورة فوتوغرافية" },
  'artist:lailanazmy': { u: '/images/artist-lailanazmy.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "ليلى نظمي في صورة فوتوغرافية" },
  'artist:kahlawy': { u: '/images/artist-kahlawy.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "محمد الكحلاوي في صورة فوتوغرافية" },
  'artist:abouelilamohamed': { u: '/images/artist-abouelilamohamed.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "أبو العلا محمد في صورة فوتوغرافية" },
  'artist:husseingonaid': { u: '/images/artist-husseingonaid.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "حسين جنيد في صورة فوتوغرافية" },
  'artist:nawira': { u: '/images/artist-nawira.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عبد الحليم نويرة في صورة فوتوغرافية" },
  'artist:mohamedsultan': { u: '/images/artist-mohamedsultan.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "محمد سلطان في صورة فوتوغرافية" },
  'artist:habrouk': { u: '/images/artist-habrouk.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "إسماعيل الحبروك في صورة فوتوغرافية" },
  'artist:salahabdelsabour': { u: '/images/artist-salahabdelsabour.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "صلاح عبد الصبور في صورة فوتوغرافية" },
  'artist:abdelfattahmostafa': { u: '/images/artist-abdelfattahmostafa.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عبد الفتاح مصطفى في صورة فوتوغرافية" },
  'artist:abdelwahabmohamed': { u: '/images/artist-abdelwahabmohamed.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عبد الوهاب محمد في صورة فوتوغرافية" },
  'artist:fouadhadad': { u: '/images/artist-fouadhadad.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "فؤاد حداد في صورة فوتوغرافية" },
  'artist:fathyqora': { u: '/images/artist-fathyqora.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "فتحي قورة في صورة فوتوغرافية" },
  'artist:ahmedbadrakhan': { u: '/images/artist-ahmedbadrakhan.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "أحمد بدرخان في صورة فوتوغرافية" },
  'artist:ahmedkamelmorsi': { u: '/images/artist-ahmedkamelmorsi.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "أحمد كامل مرسي في صورة فوتوغرافية" },
  'artist:ibrahimlama': { u: '/images/artist-ibrahimlama.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "إبراهيم لاما في صورة فوتوغرافية" },
  'artist:badrlama': { u: '/images/artist-badrlama.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "بدر لاما في صورة فوتوغرافية" },
  'artist:saadardash': { u: '/images/artist-saadardash.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "سعد أردش في صورة فوتوغرافية" },
  'artist:atefsalem': { u: '/images/artist-atefsalem.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عاطف سالم في صورة فوتوغرافية" },
  'artist:alibadrakhan': { u: '/images/artist-alibadrakhan.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "علي بدرخان في صورة فوتوغرافية" },
  'artist:nouraldemerdash': { u: '/images/artist-nouraldemerdash.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "نور الدمرداش في صورة فوتوغرافية" },
  'artist:omarhariri': { u: '/images/artist-omarhariri.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عمر الحريري في صورة فوتوغرافية" },
  'artist:samirasfouri': { u: '/images/artist-samirasfouri.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "سمير العصفوري في صورة فوتوغرافية" },
  'artist:fritzkramp': { u: '/images/artist-fritzkramp.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "فريتز كرامب في صورة فوتوغرافية" },
  'artist:abdulghanikamar': { u: '/images/artist-abdulghanikamar.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "عبد الغني قمر في صورة فوتوغرافية" },
  'artist:nahedgabr': { u: '/images/artist-nahedgabr.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "ناهد جبر في صورة فوتوغرافية" },
  'artist:samigohar': { u: '/images/artist-samigohar.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "سامي جوهر في صورة فوتوغرافية" },
  'artist:nagridi': { u: '/images/artist-nagridi.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "أحمد صبري النجريدي في صورة فوتوغرافية" },
  'artist:aminasherif': { u: '/images/artist-aminasherif.jpg', c: "صورة مقدَّمة من صاحب الموقع · بلا ترخيص مُعلن", alt: "أمينة شريف في صورة فوتوغرافية" },
  'artist:georges': { u: '/images/artist-georges.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "جورج سيدهم في صورة فوتوغرافية" },
  'artist:hamdyghaith': { u: '/images/artist-hamdyghaith.jpg', c: "ويكيبيديا العربية · استعمال عادل · مصطفى العقاد", alt: "حمدي غيث في صورة فوتوغرافية" },
  'artist:hanymotawa': { u: '/images/artist-hanymotawa.jpg', c: "ويكيبيديا العربية · استعمال عادل · بوابة القاهرة", alt: "هاني مطاوع في صورة فوتوغرافية" },
  'artist:hassanfayek': { u: '/images/artist-hassanfayek.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "حسن فايق في صورة فوتوغرافية" },
  'artist:hassanmostafa': { u: '/images/artist-hassanmostafa.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "حسن مصطفى في صورة فوتوغرافية" },
  'artist:hassanyoussef': { u: '/images/artist-hassanyoussef.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "حسن يوسف في صورة فوتوغرافية" },
  'artist:helmyrafla': { u: '/images/artist-helmyrafla.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "حلمي رفلة في صورة فوتوغرافية" },
  'artist:horreya': { u: '/images/artist-horreya.jpg', c: "ويكيبيديا العربية · استعمال عادل · صحيفة المصري اليوم", alt: "حورية حسن في صورة فوتوغرافية" },
  'artist:hossameldinmostafa': { u: '/images/artist-hossameldinmostafa.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "حسام الدين مصطفى في صورة فوتوغرافية" },
  'artist:husseinfawzi': { u: '/images/artist-husseinfawzi.jpg', c: "ويكيبيديا العربية · استعمال عادل · حسين فوزي", alt: "حسين فوزي في صورة فوتوغرافية" },
  'artist:husseinkamal': { u: '/images/artist-husseinkamal.jpg', c: "ويكيبيديا العربية · استعمال عادل · الأهرام", alt: "حسين كمال في صورة فوتوغرافية" },
  'artist:husseinsayed': { u: '/images/artist-husseinsayed.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "حسين السيد في صورة فوتوغرافية" },
  'artist:ibrahimhamouda': { u: '/images/artist-ibrahimhamouda.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "إبراهيم حمودة في صورة فوتوغرافية" },
  'artist:kamalshennawy': { u: '/images/artist-kamalshennawy.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "كمال الشناوي في صورة فوتوغرافية" },
  'artist:kamelsheikh': { u: '/images/artist-kamelsheikh.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "كمال الشيخ في صورة فوتوغرافية" },
  'artist:kandil': { u: '/images/artist-kandil.jpg', c: "ويكيبيديا العربية · استعمال عادل · اليوتيوب", alt: "محمد قنديل في صورة فوتوغرافية" },
  'artist:karima': { u: '/images/artist-karima.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "كريمة مختار في صورة فوتوغرافية" },
  'artist:maamounshennawy': { u: '/images/artist-maamounshennawy.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "مأمون الشناوي في صورة فوتوغرافية" },
  'artist:mahasabry': { u: '/images/artist-mahasabry.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "مها صبري في صورة فوتوغرافية" },
  'artist:mahmoudhassanismail': { u: '/images/artist-mahmoudhassanismail.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "محمود حسن إسماعيل في صورة فوتوغرافية" },
  'artist:mahmoudsharif': { u: '/images/artist-mahmoudsharif.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "محمود الشريف في صورة فوتوغرافية" },
  'artist:mahmoudyassin': { u: '/images/artist-mahmoudyassin.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "محمود ياسين في صورة فوتوغرافية" },
  'artist:mimishakib': { u: '/images/artist-mimishakib.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "ميمي شكيب في صورة فوتوغرافية" },
  'artist:mohamedhamza': { u: '/images/artist-mohamedhamza.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "محمد حمزة في صورة فوتوغرافية" },
  'artist:mohamedreda': { u: '/images/artist-mohamedreda.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "محمد رضا في صورة فوتوغرافية" },
  'artist:mohamedroshdy': { u: '/images/artist-mohamedroshdy.jpg', c: "ويكيبيديا العربية · استعمال عادل · موقع \"عمرو دياب سنتر\"", alt: "محمد رشدي في صورة فوتوغرافية" },
  'artist:monemibrahim': { u: '/images/artist-monemibrahim.jpg', c: "ويكيبيديا العربية · استعمال عادل · جريدة الانباء الكويتية", alt: "عبد المنعم إبراهيم في صورة فوتوغرافية" },
  'artist:mougy': { u: '/images/artist-mougy.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "محمد الموجي في صورة فوتوغرافية" },
  'artist:mursi': { u: '/images/artist-mursi.jpg', c: "ويكيبيديا العربية · استعمال عادل · التلفزيون المصري", alt: "مرسي جميل عزيز في صورة فوتوغرافية" },
  'artist:nagdyhafez': { u: '/images/artist-nagdyhafez.jpg', c: "ويكيبيديا العربية · استعمال عادل · warqawqalam.com", alt: "نجدي حافظ في صورة فوتوغرافية" },
  'artist:nazek': { u: '/images/artist-nazek.jpg', c: "ويكيبيديا العربية · استعمال عادل · أفلام محمد فوزي", alt: "نازك في صورة فوتوغرافية" },
  'artist:nazim': { u: '/images/artist-nazim.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "نظيم شعراوي في صورة فوتوغرافية" },
  'artist:rami': { u: '/images/artist-rami.jpg', c: "ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz · بورتريه مرسوم", alt: 'بورتريه مرسوم بريشة عصام عزوز، ليس صورة فوتوغرافية لأحمد رامي', kind: 'بورتريه مرسوم بريشة عصام عزوز، ليس صورة فوتوغرافية' },
  'artist:raqia': { u: '/images/artist-raqia.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "راقية إبراهيم في صورة فوتوغرافية" },
  'artist:riyadkasabgi': { u: '/images/artist-riyadkasabgi.jpg', c: "ويكيبيديا العربية · استعمال عادل · موقع اليوم السابع", alt: "رياض القصبجي في صورة فوتوغرافية" },
  'artist:saadarafa': { u: '/images/artist-saadarafa.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "سعد عرفة في صورة فوتوغرافية" },
  'artist:saidtarabik': { u: '/images/artist-saidtarabik.jpg', c: "ويكيبيديا العربية · استعمال عادل · السينما كوم", alt: "سعيد طرابيك في صورة فوتوغرافية" },
  'artist:salahkabil': { u: '/images/artist-salahkabil.jpg', c: "ويكيبيديا العربية · استعمال عادل · لقطة شاشة", alt: "صلاح قابيل في صورة فوتوغرافية" },
  'artist:salahsaadany': { u: '/images/artist-salahsaadany.jpg', c: "ويكيبيديا العربية · استعمال عادل · صحيفة اليوم", alt: "صلاح السعدني في صورة فوتوغرافية" },
  'artist:salehgawdat': { u: '/images/artist-salehgawdat.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "صالح جودت في صورة فوتوغرافية" },
  'artist:samirsabry': { u: '/images/artist-samirsabry.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "سمير صبري في صورة فوتوغرافية" },
  'artist:sayedshehab': { u: '/images/artist-sayedshehab.jpg', c: "ويكيبيديا العربية · استعمال عادل · www.baladnaelyoum.com", alt: "سيد حجاب في صورة فوتوغرافية" },
  'artist:sayedzayan': { u: '/images/artist-sayedzayan.jpg', c: "ويكيبيديا العربية · استعمال عادل · السينما كوم", alt: "سيد زيان في صورة فوتوغرافية" },
  'artist:yahyashahin': { u: '/images/artist-yahyashahin.jpg', c: "ويكيبيديا العربية · استعمال عادل · مجلة لها", alt: "يحيى شاهين في صورة فوتوغرافية" },
  'artist:younes': { u: '/images/artist-younes.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "يونس شلبي في صورة فوتوغرافية" },
  'artist:yousseffakhr': { u: '/images/artist-yousseffakhr.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "يوسف فخر الدين في صورة فوتوغرافية" },
  'artist:yousseffrances': { u: '/images/artist-yousseffrances.jpg', c: "ويكيبيديا العربية · استعمال عادل · غير معروف", alt: "يوسف فرنسيس في صورة فوتوغرافية" },
  'artist:youssefshaban': { u: '/images/artist-youssefshaban.jpg', c: "ويكيبيديا العربية · استعمال عادل · صحيفة سبق الالكترونية", alt: "يوسف شعبان في صورة فوتوغرافية" },
  'artist:zeinabsidki': { u: '/images/artist-zeinabsidki.jpg', c: "ويكيبيديا العربية · استعمال عادل · أفلام العالم العربي", alt: "زينب صدقي في صورة فوتوغرافية" },
};

function LinkName({ name }) {
  const a = A.find(x => x.ar === name || (x.aliases || []).includes(name));
  return a ? <a href={`/artist/${a.id}`}>{name}</a> : name;
}

const ARTIST_IMG_URLS=new Set(Object.entries(IMG).filter(([k])=>k.startsWith('artist:')).map(([,v])=>v.u));

function Placeholder({ label, cls = '', itemKey, caption }) {
  const image = itemKey ? IMG[itemKey] : null;
  if (image) { const note = image.kind || caption; const gold = ARTIST_IMG_URLS.has(image.u); return <figure className={`ph ${cls} photo${gold ? ' portrait-gold' : ''}`}><img src={image.u} alt={image.alt || label} loading="lazy" />{note && <figcaption>{note}</figcaption>}</figure>; }
  return <figure className={`ph ${cls}`} role="img" aria-label={label}>
    <span>{cls === 'portrait' ? 'صورة أرشيفية' : 'صورة'}<br />تُستكمل من مصدر موثّق</span>
  </figure>;
}

function Header({ openQuick }) {
  const [open, setOpen] = useState(false);
  const route = parse(currentPath()).route;
  const mapped = { artist: 'faces', film: 'works', song: 'works' }[route] || route;
  useEffect(() => setOpen(false), [route]);
  return <header className="bar">
    <a className="mark" href="/" aria-label="الرئيسية"><b>سينماتيك</b><i>Egyptian Golden Age</i></a>
    <div className="barl">
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(v => !v)}>القائمة</button>
      {route !== 'hakawati' && <a className="chatbtn" href="/hakawati" aria-label="افتح حكواتي">حكواتي</a>}
    </div>
    <nav id="nav" className={open ? 'open' : ''} aria-label="التصفح الرئيسي">
      <a href="/faces" aria-current={mapped === 'faces' || mapped === 'artists' ? 'page' : undefined}>الوجوه</a>
      <a href="/works" aria-current={mapped === 'works' ? 'page' : undefined}>الأعمال</a>
      <a href="/timeline" aria-current={mapped === 'timeline' ? 'page' : undefined}>العصور</a>
      <a href="/hakawati" aria-current={mapped === 'hakawati' ? 'page' : undefined}>حكواتي</a>
      <a id="sb" href="/search" aria-current={mapped === 'search' ? 'page' : undefined} onClick={e => { e.preventDefault(); openQuick(); }}>بحث</a>
    </nav>
  </header>;
}

function Crumb({ section, title, current }) {
  return <p className="crumb"><a href="/">الرئيسية</a><span>‹</span><a href={section}>{title}</a><span>‹</span>{current}</p>;
}

function PrevNext({ items, i, type }) {
  if (i < 0) return null;
  return <p className="pn">
    {i > 0 ? <a className="prev" href={`/${type}/${items[i - 1].id}`}>→ {items[i - 1].ar}</a> : <span />}
    {i < items.length - 1 ? <a className="next" href={`/${type}/${items[i + 1].id}`}>{items[i + 1].ar} ←</a> : <span />}
  </p>;
}

const SHARE_ICONS = {
  whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
  facebook: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  telegram: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
};

function ShareAndTail({ related = [], items, i, type, title, place }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const [native, setNative] = useState(false);
  const box = useRef(null);
  useEffect(() => { setNative(typeof navigator !== 'undefined' && typeof navigator.share === 'function'); }, []);
  useEffect(() => {
    if (!open) return;
    const outside = e => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', outside);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', outside); document.removeEventListener('keydown', esc); };
  }, [open]);
  const pageUrl = () => (typeof location === 'undefined' ? '' : location.origin + location.pathname);
  const pageName = title || (typeof document === 'undefined' ? '' : document.title.replace(/\s+—\s+سينماتيك$/, ''));
  const shareText = `${pageName} — سينماتيك`;
  const nets = [
    ['واتساب', 'whatsapp', `https://wa.me/?text=${encodeURIComponent(`${shareText} ${pageUrl()}`)}`],
    ['فيسبوك', 'facebook', `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl())}`],
    ['تيليجرام', 'telegram', `https://t.me/share/url?url=${encodeURIComponent(pageUrl())}&text=${encodeURIComponent(shareText)}`],
    ['إكس', 'x', `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl())}&text=${encodeURIComponent(shareText)}`]
  ];
  const copy = async () => {
    const u = pageUrl();
    let ok = true;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(u);
      else throw new Error('no clipboard');
    } catch {
      try {
        const t = document.createElement('textarea');
        t.value = u; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.top = '-1000px';
        document.body.appendChild(t); t.select(); ok = document.execCommand('copy'); t.remove();
      } catch { ok = false; }
    }
    setNote(ok ? 'تم نسخ الرابط' : 'لم يتم النسخ — انسخ العنوان من شريط المتصفح');
    setTimeout(() => setNote(''), 3200);
  };
  const nativeShare = async () => {
    try { await navigator.share({ title: shareText, text: shareText, url: pageUrl() }); setOpen(false); } catch {}
  };
  if (place !== 'top') {
    return <>
      {related.length > 0 && <div className="sec"><h2>قد يهمك أيضًا</h2><p>{related.map((x, n) => <React.Fragment key={x[0]}>{n ? ' · ' : ''}<a href={x[0]}>{x[1]}</a></React.Fragment>)}</p></div>}
      <PrevNext items={items} i={i} type={type} />
    </>;
  }
  return <>
    <div className="share share-top" ref={box}>
      <button className="sh shbtn" type="button" aria-expanded={open} aria-controls="sharebox" onClick={() => setOpen(v => !v)}>مشاركة الصفحة</button>
      {open && <div className="shbox" id="sharebox">
        {native && <button className="shnative" type="button" onClick={nativeShare}>مشاركة عبر جهازك…</button>}
        <ul className="shlist">
          {nets.map(([label, icon, href]) => <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={SHARE_ICONS[icon]} /></svg>
              <span>{label}</span>
            </a>
          </li>)}
        </ul>
        <button className="shcopy" type="button" onClick={copy}>نسخ الرابط</button>
        <p className="shnote" role="status" aria-live="polite">{note}</p>
      </div>}
    </div>
  </>;
}

function Home() {
  const featuredSong = SM.enta;
  const featuredFilm = FM.wedad;
  const featuredFilmImage = IMG[`film:${featuredFilm.id}`];
  const featuredArtist = AM.asmahan;
  const featuredArtistImage = IMG[`artist:${featuredArtist.id}`];
  const artistFilm = FM.intisar;
  const eras = [
    { href: '/timeline/1933', period: '١٩٢٧–١٩٣٩', title: 'البدايات', work: 'الوردة البيضاء · ١٩٣٣', image: IMG['film:wardaabyad'] },
    { href: '/timeline/1949', period: '١٩٤٠–١٩٥٩', title: 'زمن الكبار', work: 'غزل البنات · ١٩٤٩', image: IMG['film:ghazl'] },
    { href: '/timeline/1969', period: '١٩٦٠–١٩٧٧', title: 'الشاشة تتجدد', work: 'المومياء · ١٩٦٩', image: IMG['film:mummy'] }
  ];
  return <section className="view">
    <div className="home-grid">
      <div className="years" aria-hidden="true"><span>١٩٢٧</span><span className="dash"></span><span>١٩٧٧</span></div>
      <div className="home-lead">
        <p className="kicker">أرشيف ثقافي · نصف قرن من الفن المصري</p>
        <h1>كانت القاهرة <em>تُغنّي</em><br />وكانت الشاشة تُصغي</h1>
        <p className="lede">فهرس مفتوح لوجوه السينما والموسيقى المصرية بين أول فيلم روائي طويل ورحيل عبد الحليم. كل بطاقة تقود إلى أخرى: مطربة إلى ملحّنها، وفيلم إلى مخرجه، وأغنية إلى سنتها.</p>
        <a className="btn" href="/artists">افتح الفهرس</a>
      </div>
      <figure className="ph tall photo" aria-label="صورة أم كلثوم"><img src="/images/artist-umm.jpg" alt="أم كلثوم في صورة شخصية من عام ١٩٦٧" loading="lazy" /><figcaption>أم كلثوم · بطاقة رقم ٠٠١</figcaption></figure>
    </div>
    <div className="strip" aria-label="مختارات">
      <a href="/artist/umm"><small>٠٠١</small><b>أم كلثوم</b><i>Umm Kulthum</i></a>
      <a href="/artist/halim"><small>٠٠٢</small><b>عبد الحليم حافظ</b><i>Abdel Halim Hafez</i></a>
      <a href="/film/doaa"><small>فيلم</small><b>دعاء الكروان</b><i>١٩٥٩</i></a>
      <a href="/song/enta"><small>أغنية</small><b>أنت عمري</b><i>١٩٦٤</i></a>
    </div>
    <p className="counts">في الفهرس الآن: {ar(A.length)} اسمًا · {ar(F.length)} فيلمًا · {ar(S.length)} أغانٍ · {ar(P.length)} مسرحية</p>
    <section className="home-eras" aria-labelledby="home-eras-title">
      <header className="home-eras-head">
        <p className="kicker">من الأرشيف</p>
        <h2 id="home-eras-title">ابدأ الرحلة من هنا</h2>
        <p>ثلاث محطات في حكاية الغناء والسينما المصرية.</p>
      </header>
      <div className="home-era-grid">
        {eras.map(era => <a className="home-era-card" href={era.href} key={era.href}>
          <img src={era.image.u} alt={era.image.alt} loading="lazy" />
          <div className="home-era-copy">
            <small>{era.period}</small>
            <h3>{era.title}</h3>
            <span>{era.work}</span>
          </div>
        </a>)}
      </div>
    </section>
    <article className="home-story" aria-labelledby="home-story-title">
      <figure className="home-story-photo ph photo">
        <img src={IMG['artist:umm'].u} alt="أم كلثوم في صورة فوتوغرافية من عام ١٩٦٧" loading="lazy" />
        <figcaption>أم كلثوم</figcaption>
      </figure>
      <div className="home-story-copy">
        <p className="kicker">حكاية من الأرشيف · {ar(featuredSong.y)}</p>
        <h2 id="home-story-title"><a href={`/song/${featuredSong.id}`}>{featuredSong.ar}</a></h2>
        <p>من أشهر الأعمال المشتركة، وتنسج الأغنية حكاية حب طويلة في صياغة عاطفية.</p>
        <p className="home-story-credits"><b>غناء</b> <LinkName name={featuredSong.s} /> · <b>تلحين</b> <LinkName name={featuredSong.c} /> · <b>كلمات</b> {featuredSong.l}</p>
      </div>
    </article>
    <article className="home-story" aria-labelledby="home-film-title">
      <figure className="home-story-photo ph photo">
        <img src={featuredFilmImage.u} alt={featuredFilmImage.alt} loading="lazy" />
        <figcaption>{featuredFilm.ar} · {ar(featuredFilm.y)}</figcaption>
      </figure>
      <div className="home-story-copy">
        <p className="kicker">حكاية فيلم · {ar(featuredFilm.y)}</p>
        <h2 id="home-film-title"><a href={`/film/${featuredFilm.id}`}>{featuredFilm.ar}</a></h2>
        <p>ظهرت أم كلثوم في «وداد» في تجربة سينمائية مبكرة جمعت الغناء بالدراما على الشاشة.</p>
        <p className="home-story-credits"><b>إخراج</b> <LinkName name={featuredFilm.d} /> · <b>بطولة</b> {featuredFilm.c.split('،').map((name, index) => <React.Fragment key={name}>{index ? ' · ' : ''}<LinkName name={name} /></React.Fragment>)}</p>
      </div>
    </article>
    <article className="home-story home-person-story" aria-labelledby="home-person-title">
      <figure className="home-story-photo ph photo">
        <img src={featuredArtistImage.u} alt={featuredArtistImage.alt} loading="lazy" />
        <figcaption>{featuredArtist.ar}</figcaption>
      </figure>
      <div className="home-story-copy">
        <p className="kicker">وجه من الأرشيف</p>
        <h2 id="home-person-title"><a href={`/artist/${featuredArtist.id}`}>{featuredArtist.ar}</a></h2>
        <p>{featuredArtist.t}</p>
        <p className="home-story-credits"><b>من أفلامها</b> <a href={`/film/${artistFilm.id}`}>{artistFilm.ar}</a> · {ar(artistFilm.y)}</p>
      </div>
    </article>
  </section>;
}

function Artists({ filter = 'all' }) {
  const [role, setRole] = useState(['all', 'sing', 'act', 'dir', 'comp', 'lyr'].includes(filter) ? filter : 'all');
  const [decade, setDecade] = useState('all');
  const [type, setType] = useState('all');
  const decades = useMemo(() => decadeBuckets().filter(([d]) => d != null), []);
  const rows = useMemo(() => A.map((a, i) => ({ ...a, i })), []);
  const missingYear = useMemo(() => rows.filter(a => birthYear(a) == null).length, [rows]);
  const visible = rows.filter(a =>
    (role === 'all' || a.r.includes(role)) &&
    (decade === 'all' ? true : decade === 'none' ? decadeOf(a) == null : decadeOf(a) === Number(decade)) &&
    (type === 'all' || workTypesOf(a.id).has(type)));
  const letters = [...new Set(visible.map(a => nz(a.ar)[0]))].sort((a, b) => a.localeCompare(b, 'ar'));
  const groups = letters.map(c => ({ c, items: visible.filter(a => nz(a.ar)[0] === c) }));
  const active = role !== 'all' || decade !== 'all' || type !== 'all';
  const clear = () => { setRole('all'); setDecade('all'); setType('all'); navigate('/artists'); };
  return <section className="view"><header className="head"><p className="kicker">الفهرس العام</p><h1>الوجوه</h1>
    <p className="lede">كل اسم في السجل تحت حرفه، بلا صفحات ولا إخفاء. <a href="/faces">شبكة الوجوه</a> · <a href="/map/umm">خريطة العلاقات</a></p>
    <div className="filters" role="group" aria-label="المجال">
      {[['all', 'كل المجالات'], ['act', 'تمثيل'], ['sing', 'غناء'], ['dir', 'إخراج'], ['comp', 'تلحين'], ['lyr', 'كلمات']].map(([v, l]) =>
        <button key={v} type="button" className={role === v ? 'on' : ''} aria-pressed={role === v} onClick={() => setRole(v)}>{l}</button>)}
    </div>
    <div className="filters" role="group" aria-label="عقد الميلاد">
      {[['all', 'كل العقود'], ...decades.map(([d]) => [String(d), `مواليد ${ar(d)}`]), ['none', 'بلا سنة ميلاد']].map(([v, l]) =>
        <button key={v} type="button" className={decade === v ? 'on' : ''} aria-pressed={decade === v} onClick={() => setDecade(v)}>{l}</button>)}
    </div>
    <div className="filters" role="group" aria-label="نوع العمل">
      {[['all', 'كل الأعمال'], ['film', 'فيلم'], ['play', 'مسرح'], ['song', 'أغنية']].map(([v, l]) =>
        <button key={v} type="button" className={type === v ? 'on' : ''} aria-pressed={type === v} onClick={() => setType(v)}>{l}</button>)}
    </div>
    <p className="alpha" aria-label="فهرس أبجدي">{letters.map(c => <button key={c} type="button" className="al" onClick={() => document.getElementById(`l-${c}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{c}</button>)}</p>
    <p className="count" aria-live="polite">{ar(visible.length)} فنان</p>
    {active && <button className="clear" type="button" onClick={clear}>مسح التصفية</button>}
    {decade !== 'all' && decade !== 'none' && missingYear > 0 && <p className="note">{ar(missingYear)} اسمًا في السجل بلا سنة ميلاد مسجّلة، فلا يدخلون في تصفية العقود؛ يظهرون في «بلا سنة ميلاد» أو في «كل العقود».</p>}
    {type !== 'all' && <p className="note">تصفية نوع العمل تعتمد على الأعمال المسجّلة لكل اسم في هذا السجل، لا على فيلموجرافيا كاملة.</p>}
  </header>
  {groups.map(g => <div className="letter-group" key={g.c}>
    <h2 id={`l-${g.c}`}>{g.c} <span>{ar(g.items.length)}</span></h2>
    <ol className="index">{g.items.map(a => <li key={a.id} data-letter={nz(a.ar)[0]}><a href={`/artist/${a.id}`}><span className="no">{no(a.i)}</span><b>{a.ar}</b><i>{a.en}</i><span className="yr">{a.y}{a.w.length ? '' : a.wc ? '' : ' · بلا أعمال بعد'}</span></a></li>)}</ol>
  </div>)}
  {visible.length === 0 && <p className="empty">لا نتائج بهذه التصفية.</p>}
  </section>;
}

function Faces() {
  const withPhoto = A.filter(a => IMG[`artist:${a.id}`]);
  return <section className="view"><header className="head"><p className="kicker">شبكة الوجوه</p><h1>الوجوه</h1>
    <p className="lede">{ar(withPhoto.length)} صورة موثقة، و{ar(A.length - withPhoto.length)} اسمًا بلا صورة بعد، كل واحد في إطار باسمه حتى لا يغيب أحد. <a href="/artists">الفهرس</a></p>
    <p className="count">{ar(A.length)} فنان</p></header>
    <ul className="faces">{A.map(a => {
      const im = IMG[`artist:${a.id}`];
      return <li key={a.id}><a href={`/artist/${a.id}`}>
        {im ? <img src={im.u} alt={im.alt || `صورة ${a.ar}`} loading="lazy" /> : <span className="noname">{a.ar}</span>}
        <b>{a.ar}</b><i>{a.r.map(x => K[x]).join(' · ')}</i></a></li>;
    })}</ul>
  </section>;
}

function MapView({ trail = [] }) {
  const ids = trail.filter(id => AM[id]);
  const id = ids[ids.length - 1];
  const [ready, setReady] = useState(false);
  useEffect(() => { let on = true; ensureRegistry().then(() => { if (on) setReady(true); }).catch(() => {}); return () => { on = false; }; }, [id]);
  if (!id) return <NotFound />;
  const a = AM[id];
  const collab = collaboratorsOf(id);
  const works = worksOf(id).sort((x, y) => (x.year == null ? 9999 : x.year) - (y.year == null ? 9999 : y.year));
  const top = collab.filter(c => c.count > 1);
  return <section className="view"><Crumb section="/artists" title="الوجوه" current={`خريطة ${a.ar}`} />
    <header className="head"><p className="kicker">خريطة العلاقات</p><h1>{a.ar}</h1>
      <p className="lede">{ready ? `${ar(works.length)} عملًا في السجل، و${ar(collab.length)} اسمًا يشتركون معه فيها.` : 'جارٍ تحميل سجل الأعمال…'} اضغط أي اسم لتنتقل إليه، والرقم هو عدد الأعمال المشتركة.</p>
      {ids.length > 1 && <p className="trail">{ids.slice(0, -1).map((x, n) => <React.Fragment key={x}>{n ? ' ← ' : ''}<a href={`/map/${ids.slice(0, n + 1).join('/')}`}>{AM[x].ar}</a></React.Fragment>)} ← <b>{a.ar}</b></p>}
    </header>
    <div className="map-wrap">
      <div className="map-center"><Placeholder label={`صورة ${a.ar}`} cls="portrait" itemKey={`artist:${a.id}`} />
        <p className="note">{a.r.map(x => K[x]).join(' · ')} · <a href={`/artist/${a.id}`}>بطاقة {a.ar}</a></p></div>
      <div>
        <ol className="map-list">{collab.map(c => <li key={c.id}><a href={`/map/${[...ids, c.id].join('/')}`}><b>{AM[c.id].ar}</b><span className="cnt">{ar(c.count)}</span><i>{AM[c.id].r.map(x => K[x]).join(' · ')}</i></a></li>)}</ol>
        {collab.length === 0 && <p className="empty">لا أعمال مسجّلة لهذا الاسم بعد، فلا روابط تُعرض.</p>}
        {top.length > 0 && <p className="note">{ar(top.length)} منهم يشتركون معه في أكثر من عمل واحد، وأولهم {AM[top[0].id].ar} بـ{ar(top[0].count)} أعمال.</p>}
      </div>
    </div>
    {works.length > 0 && <div className="sec"><h2>الأعمال التي تجمعه بهم</h2><div className="tw"><table className="works"><thead><tr><th>السنة</th><th>العمل</th><th>النوع</th><th>الصفة</th><th>مع من</th></tr></thead><tbody>{works.map(w => <tr key={w.key}><td>{yearLabel(w.year)}</td><td>{w.href ? <a href={w.href}>{w.title}</a> : w.title}</td><td>{w.kind}</td><td>{w.role}</td><td>{(w.people || []).filter(p => p.id !== id).map(p => AM[p.id]?.ar).filter(Boolean).join(' · ') || '—'}</td></tr>)}</tbody></table></div></div>}
  </section>;
}

function Crew({ workKey }) {
  const meta = workMeta.get(workKey);
  if (!meta || !meta.people.length) return null;
  const byRole = new Map();
  for (const p of meta.people) { if (!byRole.has(p.role)) byRole.set(p.role, []); byRole.get(p.role).push(p.id); }
  return <div className="sec"><h2>الطاقم</h2><dl className="facts crew-facts">{[...byRole].map(([role, ids]) =>
    <div key={role}><dt>{role}</dt><dd>{ids.map((x, n) => <React.Fragment key={x}>{n ? ' · ' : ''}<a href={`/artist/${x}`}>{AM[x]?.ar}</a></React.Fragment>)}</dd></div>)}</dl>
    <p className="note">كل اسم هنا يفتح بطاقته، ومنها «اشتغل مع» وخريطة العلاقات.</p></div>;
}

function spotifyTrackId(record = {}, spotifyUrl = '') {
  if (record.spotifyTrackId) return String(record.spotifyTrackId).trim();
  if (record.trackId) return String(record.trackId).trim();
  const candidate = record.spotifyUrl || spotifyUrl;
  if (!candidate) return '';
  const match = String(candidate).match(/(?:open\.spotify\.com\/(?:embed\/)?track\/|spotify:track:)([A-Za-z0-9]+)/);
  return match?.[1] || '';
}

function formatAudioTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${String(remainder).padStart(2, '0')}`;
}

function AudioPlayer({ src, title, onPlayingChange, resumeKey, showVolume = false, preload = 'none' }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [volume, setVolume] = useState(1);
  const savedAt = useRef(0);
  const storeKey = resumeKey ? `cinematik:narration:${resumeKey}` : '';

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      setError('');
      try {
        await audio.play();
      } catch {
        setError('تعذر تشغيل المقطع. يرجى التحقق من مصدر الصوت والمحاولة مجددًا.');
      }
    } else {
      audio.pause();
    }
  };

  const updateDuration = event => {
    const audio = event.currentTarget;
    const audioDuration = audio.duration;
    setDuration(Number.isFinite(audioDuration) ? audioDuration : 0);
    if (storeKey && Number.isFinite(audioDuration) && audioDuration > 20) {
      const saved = Number(localStorage.getItem(storeKey) || 0);
      if (saved > 4 && saved < audioDuration - 8) { audio.currentTime = saved; setCurrentTime(saved); }
    }
  };

  const rememberPosition = event => {
    const time = event.currentTarget.currentTime;
    setCurrentTime(time);
    if (!storeKey) return;
    if (Math.abs(time - savedAt.current) < 3) return;
    savedAt.current = time;
    try { localStorage.setItem(storeKey, String(Math.floor(time))); } catch {}
  };

  const changeVolume = value => {
    const v = Number(value);
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
  };

  return <div>
    <audio
      ref={audioRef}
      className="audio-source"
      aria-hidden="true"
      preload={preload}
      src={src}
      onLoadStart={() => setLoading(true)}
      onCanPlay={() => setLoading(false)}
      onWaiting={() => setLoading(true)}
      onPlaying={() => setLoading(false)}
      onTimeUpdate={rememberPosition}
      onLoadedMetadata={updateDuration}
      onDurationChange={updateDuration}
      onPlay={() => { setPlaying(true); onPlayingChange?.(true); }}
      onPause={() => { setPlaying(false); onPlayingChange?.(false); }}
      onEnded={() => { setPlaying(false); setCurrentTime(0); onPlayingChange?.(false); }}
      onError={() => setError('تعذر تحميل المقطع الصوتي. يرجى المحاولة لاحقًا.')}
    />
    <div className="audio-player">
      <button
        className="audio-play"
        type="button"
        aria-label={`${playing ? 'إيقاف مؤقت' : 'تشغيل'} ${title}`}
        onClick={togglePlayback}
      >
        <span className="audio-icon" data-playing={playing} data-loading={loading} aria-hidden="true" />
      </button>
      {showVolume && <div className="audio-volume">
        <input
          type="range"
          dir="ltr"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          aria-label={`مستوى الصوت في ${title}`}
          onChange={event => changeVolume(event.target.value)}
        />
      </div>}
      <div className="audio-timeline">
        <input
          className="audio-seek"
          type="range"
          dir="ltr"
          min="0"
          max={duration || 0}
          step="0.1"
          value={Math.min(currentTime, duration)}
          aria-label={`موضع التشغيل في ${title}`}
          aria-valuetext={`${formatAudioTime(currentTime)} من ${formatAudioTime(duration)}`}
          disabled={!duration}
          onChange={event => {
            const time = Number(event.target.value);
            audioRef.current.currentTime = time;
            setCurrentTime(time);
          }}
        />
        <div className="audio-times" aria-hidden="true" dir="ltr">
          <span>{formatAudioTime(currentTime)}</span>
          <span>{formatAudioTime(duration)}</span>
        </div>
      </div>
    </div>
    {loading && !error && <p className="audio-status" role="status">جارٍ التحميل…</p>}
    {error && <p className="audio-error" role="status">{error}</p>}
  </div>;
}

function SpotifyEmbed({ record = {}, title = '', spotifyUrl = '', compact = false, onPlayingChange }) {
  const songSrc = songAudio(record.id);
  if (songSrc) {
    return <div className="spotify-player">
      {!compact && <h2>استماع</h2>}
      <AudioPlayer src={songSrc} title={title} onPlayingChange={onPlayingChange} />
    </div>;
  }
  const trackId = spotifyTrackId(record, spotifyUrl);
  if (!trackId) {
    return <p className="note">لا يتوفر تسجيل صوتي موثّق لأغنية «{title}» على الموقع حاليًا. البطاقة تُعرض للتوثيق فقط، دون مشغّل.</p>;
  }
  return <div className="spotify-player">
    {!compact && <h2>استماع على Spotify</h2>}
    <iframe
      title={`تشغيل ${title} على Spotify`}
      src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
      width="100%"
      height={compact ? '152' : '352'}
      frameBorder="0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      style={{ display: 'block', maxWidth: '100%', borderRadius: '12px' }}
    />
  </div>;
}

function ArtistPreviews({ artist, songs }) {
  const [open, setOpen] = useState(false);
  return <div className="sec">
    <h2>الموسيقى</h2>
    <p>تشغيل الأعمال المضافة سابقًا عبر المشغّلات المتاحة داخل الصفحة.</p>
    <button className="sh" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open}>
      {open ? 'إخفاء المعاينات' : 'تشغيل معاينات الأعمال'}
    </button>
    {open && songs.slice(0, 8).map(song => <div key={song.href}>
      <h2><a href={song.href}>{song.title}</a></h2>
      {(() => {
        const record = S.find(x => x.ar === song.title);
        return <SpotifyEmbed record={record} title={song.title} compact />;
      })()}
    </div>)}
  </div>;
}

function VerifiedBadge() {
  return <span className="vbadge" role="img" aria-label="موثّق">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path className="seal" d="M12.00 3.00 A2.54 2.54 0 0 1 7.13 4.43 A2.54 2.54 0 0 1 3.81 8.26 A2.54 2.54 0 0 1 3.09 13.28 A2.54 2.54 0 0 1 5.20 17.89 A2.54 2.54 0 0 1 9.46 20.64 A2.54 2.54 0 0 1 14.54 20.64 A2.54 2.54 0 0 1 18.80 17.89 A2.54 2.54 0 0 1 20.91 13.28 A2.54 2.54 0 0 1 20.19 8.26 A2.54 2.54 0 0 1 16.87 4.43 A2.54 2.54 0 0 1 12.00 3.00 Z" />
      <path className="tick" d="M7.6 12.2 L10.7 15.3 L16.6 8.9" />
    </svg>
  </span>;
}

function PaperCard({ id, title, head, tabs, children }) {
  return <section className="biocard" id={id}>
    <div className="tape tape-a" aria-hidden="true"></div>
    <div className="tape tape-b" aria-hidden="true"></div>
    <div className="biocard-head">
      <span>سينماتيك · بطاقة فنان</span>
      <span>{head}</span>
    </div>
    <div className="biocard-body">
      <h2 className="biocard-title">{title}</h2>
      {children}
    </div>
    {tabs}
    <div className="biocard-foot">
      <span>سينماتيك · أرشيف الغناء والسينما</span>
      <span>EGYPTIAN GOLDEN AGE</span>
    </div>
  </section>;
}

function Artist({ id }) {
  const a = AM[id];
  if (!a) return <NotFound />;
  const i = A.indexOf(a);
  const [wIndex, setWIndex] = useState(null);
  useEffect(() => { let on = true; Promise.all([ensureRegistry(), import('./works.js')]).then(([, mod]) => { if (on) setWIndex(mod.W); }).catch(() => {}); return () => { on = false; }; }, []);
  const roles = (a.r || []).map(x => K[x]).filter(Boolean).join(' · ');
  const works = a.w.map(x => {
    const kind = x[0];
    if (kind === 'p') {
      const o = PM[x.slice(2)];
      if (!o) return null;
      const role = [o.d === a.ar && 'إخراج', (o.c || '').includes(a.ar) && 'تمثيل'].filter(Boolean).join(' و') || '—';
      return { y: o.y, href: `/play/${o.id}`, title: o.ar, kind: 'مسرحية', role };
    }
    const film = kind === 'f';
    const o = (film ? FM : SM)[x.slice(2)];
    if (!o) return null;
    let role = '—';
    if (film) role = [o.d === a.ar && 'إخراج', o.c.includes(a.ar) && 'بطولة'].filter(Boolean).join(' و') || '—';
    else role = o.s === a.ar ? 'غناء' : o.c === a.ar ? 'تلحين' : o.l === a.ar ? 'كلمات' : '—';
    return { y: o.y, href: `/${film ? 'film' : 'song'}/${o.id}`, title: o.ar, kind: film ? 'فيلم' : 'أغنية', role };
  }).filter(Boolean).sort(byYear);
  const co = A.filter(b => b !== a && b.w.some(x => a.w.includes(x)));
  const collab = collaboratorsOf(a.id);
  const collabWorks = new Set(worksOf(a.id).map(w => w.key)).size;
  const related = AR.filter(b => b !== a && b.r[0] === a.r[0] && !co.includes(b)).slice(0, 5).map(b => [`/artist/${b.id}`, b.ar]);
  const linkedSongs = works.filter(w => w.kind === 'أغنية');
  const filmWorks = works.filter(w => w.kind === 'فيلم');
  const playWorks = works.filter(w => w.kind === 'مسرحية');
  const nonFilmWorks = works.filter(w => w.kind !== 'فيلم' && w.kind !== 'مسرحية');
  const curated = new Set(works.map(w => nz(w.title)));
  const moreWorks = (wIndex || []).filter(w => w.cr.some(c => c[0] === a.id) && !curated.has(nz(w.ar))).sort((x, y) => (x.y == null ? 9999 : x.y) - (y.y == null ? 9999 : y.y));
  const hasWorks = filmWorks.length > 0 || playWorks.length > 0 || nonFilmWorks.length > 0 || moreWorks.length > 0 || a.r.includes('act');
  return <section className="view"><div className="pagetop"><Crumb section="/artists" title="الوجوه" current={a.ar} /><ShareAndTail place="top" type="artist" title={a.ar} /></div>
    <article className={narrationAudio[a.id] ? 'profile has-card' : 'profile'}><Placeholder label={`صورة ${a.ar}`} cls="portrait" itemKey={`artist:${a.id}`} /><div className="profile-text">
      <p className="kicker">بطاقة {no(i)}{roles ? ` · ${roles}` : ''}</p><h1>{a.ar}</h1><p className="latin">{a.en}</p><p className="pull">{a.t}</p>
      <dl className="facts">
        {a.y && <div><dt>السنوات</dt><dd>{a.y}</dd></div>}
        {a.birthPlace && <div><dt>مكان الميلاد</dt><dd>{a.birthPlace}</dd></div>}
        {a.realName && <div><dt>الاسم الحقيقي</dt><dd>{a.realName}</dd></div>}
        {a.nickname && <div><dt>اسم الشهرة</dt><dd>{a.nickname}</dd></div>}
        {a.deathPlace && <div><dt>مكان الوفاة</dt><dd>{a.deathPlace}</dd></div>}
        {roles && <div><dt>المجال</dt><dd>{roles}</dd></div>}
      </dl>
      <div className="artist-flow">
      <PaperCard id="bio" title={<>{a.ar}<VerifiedBadge /></>} head="سيرة مكتوبة" tabs={<nav className="biocard-tabs" aria-label="أقسام البطاقة">
        <a href="#bio"><b>١</b><span>السيرة</span></a>
        {narrationAudio[a.id] && <a href="#narration"><b>٢</b><span>التعليق الصوتي</span></a>}
        {hasWorks && <a href="#works"><b>٣</b><span>الأعمال</span></a>}
      </nav>}>
        {a.bio ? a.bio.map((p, n) => <p key={n}>{p}</p>) : <p className="note">لم تُضف السيرة بعد.</p>}
      </PaperCard>
      {narrationAudio[a.id] && <div className="narration-block" id="narration">
        <p className="narration-label">الاستماع إلى السيرة · بصوت راوٍ</p>
        <AudioPlayer src={narrationAudio[a.id].u} title={`سيرة ${a.ar}`} resumeKey={a.id} showVolume preload="metadata" />
      </div>}
      {a.family && <div className="sec"><h2>الأسرة</h2><p>{a.family}</p></div>}
      {collab.length > 0 && <PaperCard id="crew" title="اشتغل مع" head="شبكة العمل">
        <p className="note">{ar(collab.length)} اسمًا ظهروا معه في العمل نفسه، في {ar(collabWorks)} عملًا مسجّلًا. الرقم بين القوسين هو عدد الأعمال المشتركة، وكل اسم يفتح بطاقته.</p>
        <ul className="crew">{collab.map(c => <li key={c.id}><a href={`/artist/${c.id}`}>{AM[c.id].ar}</a><span>({ar(c.count)})</span></li>)}</ul>
        <p className="related"><a href={`/map/${a.id}`}>خريطة العلاقات من {a.ar} ←</a></p>
      </PaperCard>}
      {hasWorks && <PaperCard id="works" title="الأعمال" head="فيلموغرافيا ومسرح">
      {a.r.includes('act') && <div className="sec"><h2>المسيرة السينمائية</h2>{filmWorks.length ? <div className="tw"><table className="works"><thead><tr><th>السنة</th><th>الفيلم</th><th>الصفة</th></tr></thead><tbody>{filmWorks.map(w => <tr key={w.href}><td>{yearLabel(w.y)}</td><td><a href={w.href}>{w.title}</a></td><td>{w.role}</td></tr>)}</tbody></table></div> : <p className="note">{moreWorks.length ? 'لا توجد أفلام مفصّلة في هذا السجل؛ الأفلام الموثقة في جدول الأعمال أدناه.' : a.wc ? 'لا توجد أفلام مفصّلة لهذا الاسم في السجل حتى الآن.' : 'لا توجد أفلام مفصّلة ولا موثقة لهذا الاسم في السجل حتى الآن.'}</p>}{a.filmographyUrl && <p><a href={a.filmographyUrl} target="_blank" rel="noreferrer">الفيلموجرافيا الكاملة للأفلام على السينما.كوم ↗</a></p>}</div>}
      {playWorks.length > 0 && <div className="sec"><h2>المسرح</h2><div className="tw"><table className="works"><thead><tr><th>السنة</th><th>المسرحية</th><th>الصفة</th></tr></thead><tbody>{playWorks.map(w => <tr key={w.href}><td>{yearLabel(w.y)}</td><td><a href={w.href}>{w.title}</a></td><td>{w.role}</td></tr>)}</tbody></table></div></div>}
      {nonFilmWorks.length > 0 && <div className="sec"><h2>{a.r.includes('act') ? 'أعمال أخرى' : 'أعماله'}</h2><div className="tw"><table className="works"><thead><tr><th>السنة</th><th>العمل</th><th>النوع</th><th>الصفة</th></tr></thead><tbody>{nonFilmWorks.map(w => <tr key={w.href}><td>{yearLabel(w.y)}</td><td><a href={w.href}>{w.title}</a></td><td>{w.kind}</td><td>{w.role}</td></tr>)}</tbody></table></div></div>}
      {moreWorks.length > 0 && <div className="sec"><h2>أعمال موثقة أخرى</h2><p className="note">{ar(moreWorks.length)} عملًا موثقًا من ويكي بيانات وويكيبيديا، خارج ما هو مفصّل أعلاه.</p><div className="tw"><table className="works"><thead><tr><th>السنة</th><th>العمل</th><th>النوع</th><th>الصفة</th><th>المصدر</th></tr></thead><tbody>{moreWorks.map(w => <tr key={w.id}><td>{yearLabel(w.y)}</td><td>{w.ar}</td><td>{w.t}</td><td>{w.cr.filter(c => c[0] === a.id).map(c => c[1]).join(' + ')}</td><td>{w.src ? <a href={w.src[0] === 'Q' ? `https://www.wikidata.org/wiki/${w.src}` : w.src} target="_blank" rel="noreferrer">المصدر ↗</a> : '—'}</td></tr>)}</tbody></table></div></div>}
      </PaperCard>}
      {linkedSongs.length > 0 && <ArtistPreviews artist={a} songs={linkedSongs} />}
      </div>
    </div>
  </article><ShareAndTail related={related} items={AR} i={AR.indexOf(a)} type="artist" title={a.ar} /></section>;
}

function Film({ id }) {
  const f = FM[id];
  if (!f) return <NotFound />;
  const i = F.indexOf(f);
  const related = F.filter(x => x !== f && (x.d === f.d || Math.abs(x.y - f.y) <= 3)).slice(0, 5).map(x => [`/film/${x.id}`, x.ar]);
  const samePlay = P.find(p => p.ar === f.ar);
  return <section className="view"><div className="pagetop"><Crumb section="/works" title="الأعمال" current={f.ar} /><ShareAndTail place="top" type="film" title={f.ar} /></div>
    <article className="profile"><Placeholder label={`صورة ${f.ar}`} caption={IMG[`film:${f.id}`]?.alt} cls="portrait" itemKey={`film:${f.id}`} /><div className="profile-text">
      <p className="kicker">بطاقة {no(i)} · فيلم</p><h1>{f.ar}</h1><p className="latin">{f.en}</p><p className="pull">{f.d ? `فيلم مصري من إخراج ${f.d}.` : 'فيلم مصري.'}</p>
      <dl className="facts">{f.d && <div><dt>إخراج</dt><dd><LinkName name={f.d} /></dd></div>}{f.c && <div><dt>بطولة</dt><dd>{(f.c||'').split('،').filter(Boolean).map((name, n) => <React.Fragment key={name}>{n ? ' · ' : ''}<LinkName name={name} /></React.Fragment>)}</dd></div>}{f.y != null && <div><dt>السنة</dt><dd>{ar(f.y)}</dd></div>}{f.author && <div><dt>المؤلف أو المصدر الأدبي</dt><dd>{f.author}</dd></div>}</dl>
      <Crew workKey={`f:${f.id}`} />
      {f.summary && <div className="sec"><h2>نبذة</h2><p>{f.summary}</p></div>}
      {samePlay && <div className="sec"><h2>عمل آخر بالعنوان نفسه</h2><p>هناك مسرحية بالعنوان نفسه: <a href={`/play/${samePlay.id}`}>«{samePlay.ar}»{samePlay.y != null ? ` (${ar(samePlay.y)})` : ''}</a>، من إخراج <LinkName name={samePlay.d} />.</p></div>}
    </div></article><ShareAndTail related={related} items={F} i={i} type="film" title={f.ar} /></section>;
}

function Play({ id }) {
  const p = PM[id];
  if (!p) return <NotFound />;
  const i = P.indexOf(p);
  const sameFilm = F.find(f => f.ar === p.ar);
  const related = [...P.filter(x => x !== p).map(x => [`/play/${x.id}`, x.ar]), ...F.filter(f => Math.abs(f.y - p.y) <= 4).map(f => [`/film/${f.id}`, f.ar])].slice(0, 5);
  const cast = (p.c || '').split('،').filter(Boolean);
  return <section className="view"><div className="pagetop"><Crumb section="/works" title="الأعمال" current={p.ar} /><ShareAndTail place="top" type="play" title={p.ar} /></div>
    <article className="profile"><Placeholder label={`صورة ${p.ar}`} cls="portrait" itemKey={`play:${p.id}`} /><div className="profile-text">
      <p className="kicker">مسرحية{p.y != null ? ` · ${ar(p.y)}` : ''}</p><h1>{p.ar}</h1><p className="latin">{p.en}</p><p className="pull">{p.d ? `مسرحية مصرية من إخراج ${p.d}.` : 'مسرحية مصرية.'}</p>
      <dl className="facts">{p.d && <div><dt>إخراج</dt><dd><LinkName name={p.d} /></dd></div>}{p.au && <div><dt>تأليف</dt><dd>{p.au}</dd></div>}{p.music && <div><dt>الموسيقى</dt><dd><LinkName name={p.music} /></dd></div>}{p.y != null && <div><dt>سنة العرض</dt><dd>{ar(p.y)}</dd></div>}</dl>
      <Crew workKey={`p:${p.id}`} />
      {p.summary && <div className="sec"><h2>نبذة</h2><p>{p.summary}</p></div>}
      {cast.length > 0 && <div className="sec"><h2>من طاقمها</h2><p>{cast.map((name, n) => <React.Fragment key={name}>{n ? ' · ' : ''}<LinkName name={name} /></React.Fragment>)}</p></div>}
      {sameFilm && <div className="sec"><h2>عمل آخر بالعنوان نفسه</h2><p>هناك فيلم بالعنوان نفسه: <a href={`/film/${sameFilm.id}`}>«{sameFilm.ar}»{sameFilm.y != null ? ` (${ar(sameFilm.y)})` : ''}</a>، وهو عمل مستقل بطاقم مختلف وليس تصويرًا لهذه المسرحية.</p></div>}
    </div></article><ShareAndTail related={related} items={P} i={i} type="play" title={p.ar} /></section>;
}

function Song({ id }) {
  const [playingSong, setPlayingSong] = useState(null);
  const s = SM[id];
  if (!s) return <NotFound />;
  const i = S.indexOf(s);
  const isPlaying = playingSong === id;
  const singer = A.find(artist => artist.ar === s.s);
  const singerPhoto = singer ? IMG[`artist:${singer.id}`] : null;
  const related = [...S.filter(x => x !== s).map(x => [`/song/${x.id}`, x.ar]), ...F.filter(x => s.y != null && Math.abs(x.y - s.y) <= 3).map(x => [`/film/${x.id}`, x.ar])].slice(0, 5);
  return <section className="view"><div className="pagetop"><Crumb section="/works" title="الأعمال" current={s.ar} /><ShareAndTail place="top" type="song" title={s.ar} /></div>
    <article className="song"><div className={`vinyl${isPlaying ? ' is-playing' : ''}`} aria-hidden="true">{singerPhoto && <img className="vinyl-portrait" src={singerPhoto.u} alt="" />}</div><div><p className="kicker">أغنية{ s.y == null ? '' : ` · ${ar(s.y)}` }</p><h1>{s.ar}</h1><p className="latin">{s.en}</p>
      <dl className="facts">{s.s && <div><dt>غناء</dt><dd><LinkName name={s.s} /></dd></div>}{s.c && <div><dt>تلحين</dt><dd><LinkName name={s.c} /></dd></div>}{s.l && <div><dt>كلمات</dt><dd><LinkName name={s.l} /></dd></div>}</dl>{!s.lyrics && <p>لم تُضف الكلمات بعد.</p>}</div></article>
    <SpotifyEmbed record={s} title={s.ar} onPlayingChange={playing => {
      setPlayingSong(current => {
        if (playing) return id;
        return current === id ? null : current;
      });
    }} />
      <Crew workKey={`s:${s.id}`} />
      {s.summary && <section className="sec"><h2>نبذة</h2><p>{s.summary}</p></section>}
      {s.lyrics && <section className="sec lyrics-section"><h2>كلمات الأغنية</h2><div className="lyrics-text" lang="ar" dir="rtl">{(Array.isArray(s.lyrics) ? s.lyrics : s.lyrics.split('\n')).filter(line => line.trim()).map((line, index) => <p key={index}>{line}</p>)}</div></section>}
    <ShareAndTail related={related} items={S} i={i} type="song" title={s.ar} /></section>;
}

function Works({ filter = 'all' }) {
  const [decade, setDecade] = useState('all');
  const works = [...F.map(o => ({ type: 'film', o })), ...P.map(o => ({ type: 'play', o })), ...S.map(o => ({ type: 'song', o }))].sort((a, b) => byYear(a.o, b.o));
  const visible = works.filter(w => (filter === 'all' || w.type === filter) && (decade === 'all' || (w.o.y != null && Math.floor(w.o.y / 10) * 10 === Number(decade))));
  return <section className="view"><header className="head"><p className="kicker">السينما والموسيقى</p><h1>الأعمال</h1>
    <div className="filters" role="group" aria-label="تصفية">{[['all','الكل'],['film','الأفلام'],['play','المسرحيات'],['song','الأغاني']].map(([v,l]) => <button key={v} type="button" className={filter === v ? 'on' : ''} onClick={() => navigate(`/works/${v}`)}>{l}</button>)}</div>
    <div className="filters" role="group" aria-label="العقد">{[['all','كل العقود'],['1930','الثلاثينيات'],['1940','الأربعينيات'],['1950','الخمسينيات'],['1960','الستينيات'],['1970','السبعينيات']].map(([v,l]) => <button key={v} type="button" className={decade === v ? 'on' : ''} onClick={() => setDecade(v)}>{l}</button>)}</div>
    <p className="count">{ar(visible.length)} نتيجة</p><button className="clear" type="button" hidden={filter === 'all' && decade === 'all'} onClick={() => { setDecade('all'); navigate('/works'); }}>مسح التصفية</button>
  </header><ol className="index">{visible.map((w, i) => <li key={`${w.type}-${w.o.id}`}><a href={`/${w.type}/${w.o.id}`}><span className="no">{no(i)}</span><b>{w.o.ar}</b><i>{w.o.en}</i><span className="yr">{w.type === 'film' ? 'فيلم · ' : w.type === 'play' ? 'مسرحية · ' : 'أغنية · '}{yearLabel(w.o.y)}</span></a></li>)}</ol>{visible.length === 0 && <p className="empty">لا نتائج بهذه التصفية.</p>}</section>;
}

function Timeline() {
  const ev = { 1927: ['صدور فيلم «ليلى»، من أوائل الأفلام الروائية الطويلة المصرية.'], 1934: ['بدء الإذاعة المصرية الرسمية.'], 1935: ['تأسيس استوديو مصر.'], 1952: ['ثورة يوليو وتحوّل المشهد الفني والإعلامي.'], 1975: [<><a href="/artist/umm">رحيل أم كلثوم</a>.</>], 1977: [<><a href="/artist/halim">رحيل عبد الحليم حافظ</a>.</>] };
  F.forEach(f => { ev[f.y] ||= []; ev[f.y].push(<>فيلم <a href={`/film/${f.id}`}>«{f.ar}»</a> · إخراج <LinkName name={f.d} /></>); });
  P.forEach(p => { ev[p.y] ||= []; ev[p.y].push(<>مسرحية <a href={`/play/${p.id}`}>«{p.ar}»</a> · إخراج <LinkName name={p.d} /></>); });
  S.filter(s => s.y != null).forEach(s => { ev[s.y] ||= []; ev[s.y].push(<>أغنية <a href={`/song/${s.id}`}>«{s.ar}»</a> · غناء <LinkName name={s.s} /></>); });
  const decades = [[1930,'الثلاثينيات'],[1940,'الأربعينيات'],[1950,'الخمسينيات'],[1960,'الستينيات'],[1970,'السبعينيات']];
  return <section className="view"><header className="head"><p className="kicker">نصف قرن</p><h1>العصور</h1></header>
    <ol className="tl">{Object.keys(ev).sort((a,b) => a-b).map(y => <li key={y}><time><a href={`/timeline/${y}`}>{ar(y)}</a></time><div>{ev[y].map((t,n) => <p key={n}>{t}</p>)}</div></li>)}</ol>
    <section className="decades"><h2>تصفّح بالعقود</h2><div id="dec">{decades.map(([start,title]) => {
      const items = [...F.map(f => [f.y, `/film/${f.id}`, f.ar]), ...P.map(p => [p.y, `/play/${p.id}`, p.ar]), ...S.map(s => [s.y, `/song/${s.id}`, s.ar])].filter(x => x[0] >= start && x[0] < start + 10).sort((a,b) => a[0]-b[0]);
      return <div className="dec" key={title}><h3>{title}</h3><ul>{items.map(x => <li key={x[1]}><small>{ar(x[0])}</small><a href={x[1]}>{x[2]}</a></li>)}</ul></div>;
    })}</div></section></section>;
}

const ERA_PROFILES = {
  1927: {
    title: 'بدايات السينما الغنائية',
    summary: 'يُعد عام ١٩٢٧ من أعلام التحول المبكر في السينما المصرية، إذ شهد صدور فيلم «ليلى» في مرحلة كانت فيها الشاشة العربية تبني لغتها السردية الخاصة وتنتقل تدريجيًا من التجارب القصيرة إلى الفيلم الروائي الطويل.',
    context: 'في هذه المرحلة بدأت مؤسسات صناعة الصورة تتكوّن، وظهر التقاء الموسيقى بالتمثيل بوصفه عنصرًا حاضرًا في الهوية البصرية والفنية للسينما المصرية.',
    singing: [
      'لم يكن الغناء في عام ١٩٢٧ قد استقر داخل نموذج الفيلم الروائي كما استقر لاحقًا في الثلاثينيات والأربعينيات. كانت الأغنية لا تزال تمتد عبر الحفلات والمناسبات الدينية والمجالس العامة وخشبة المسرح، بينما كان الجمهور يتعرّف إلى المطربين بصورة مباشرة أو عبر الأسطوانات والإذاعة النامية.',
      'جاءت العلاقة بين الغناء والسينما في بدايتها من خبرة ممثلين ومطربين عرفوا المسرح قبل الشاشة. لذلك لم تكن الأغنية مجرد إضافة تجارية؛ بل كانت طريقة لإنشاء شخصية الفنان، وإطالة اللحظة العاطفية، وصنع ذاكرة جماهيرية يمكن أن تعيش خارج العرض نفسه.',
      'اتسع دور المطربة والمطرب تدريجيًا ليصبح اسمًا يمكن أن يجذب الجمهور إلى المسرح والسينما معًا، وهي الصلة التي ستبلغ نضجها في أفلام محمد عبد الوهاب وأم كلثوم وفريد الأطرش وغيرهم.'
    ],
    cinema: [
      'يُذكَر عام ١٩٢٧ بصورة رئيسية بصدد أول فيلم روائي طويل في مصر وهو «ليلى»، بعد سلسلة من تجارب السينما المبكرة التي كانت قصيرة أو وثائقية أو مرتبطة بعروض مسرحية. كان التحول إلى الفيلم الروائي يعني ربط الصورة بقصة مترابطة وزمن طويل وشخصيات قادرة على بناء المعنى.',
      'كان منتجو تلك المرحلة والمخرجون والمصورون يحاولون اكتشاف قواعد المونتاج والإضاءة والإيقاع السينمائي، كما كان الجمهور يتعلم مشاهدته أيضًا. لذلك تحمل أولى الأعمال معالم التجريب والإصرار على نقل أنماط معروفة من المسرح والأدب إلى الشاشة.',
      'مهد ظهور «ليلى» لما سيصبح نموذجًا واضحًا في العقود التالية: النجوم الذين انتقلوا من المسرح والإذاعة إلى الشاشة، والملحنون الذين كتبوا لجمهور واسع، والمخرجون الذين جمعوا الكوميديا والدراما والغناء في فيلم واحد.'
    ],
    theater: [
      'كان المسرح قبل دخول الغناء والتمثيل بقوة إلى السينما هو المدرسة الأساسية للكثير من الممثلين والمطربين والمخرجين. تقدم الفرق المسرحية نصًا عربيًا أمام جمهور حاضر، وتبني الحوار والحركة والإيقاع والاتصال المباشر، وهي مهارات انتقلت إلى موقع التصوير.',
      'شهدت القاهرة والمدن المصرية في هذه المرحلة حراكًا مسرحيًا جمع المسرح الكوميدي والملحمى والغنائي والتمثيلي. وكانت شخصية الممثل المسرحي أقرب إلى النجومية في الشارع، مما جعل انتقاله إلى الفيلم خطوة طبيعية.',
      'ساعدت هذه الجذور في تشكيل الأسلوب المصري للدراما السينمائية المبكرة؛ فقد حافظت الكوميديا والملودراما واللقطات الموسيقية على أثر الخطاب المسرحي، حتى اكتسبت السينما تدريجيًا لغتها الخاصة.'
    ],
    image: null
  },
  1933: {
    title: 'بداية نجوم النصف القرن',
    summary: 'شهد عام ١٩٣٣ ظهور فيلم «الوردة البيضاء»، وهي محطة مبكرة في علاقة السينما بالغناء، وتقديم محمد عبد الوهاب في عمل جمع بين الصورة والموسيقى.',
    context: 'أسهمت أفلام هذا العقد في ترسيخ نجمة المطربين والمطربات داخل الشاشة، ومنح الجمهور نجومًا تتواصل شهرتهم عبر الإذاعة والسينما.',
    singing: [
      'بدأت الكلمة والألحان تتداخل بقوة مع شخصية الفنان السينمائي. فلم يعد المطرب مجرد صوت مسموع أو موهبة تسجيلية، بل أصبح صاحب حضور بصري يمكن للجمهور أن يتابعه في لحنه وحواره ودوره الدرامي.',
      'جاء محمد عبد الوهاب في «الوردة البيضاء» بوصفه مطربًا وملحّنًا وممثلًا، وقدمه السينما في صورة لم تكن شائعة بنفس الوضوح في الجيل السابق. ربط هذا النموذج بين الموسيقى وتأليف شخصية الفيلم، وأتاح للأغنية أن تتحول إلى جزء من القصة.',
      'خلال عشرينيات وثلاثينيات القرن، أصبحت الأسطوانات والإذاعة والأسواق الفنية عنصرًا واحدًا، حيث يخرج المطرب من الحفلة إلى الشاشة ويستمر ذكره بالأغنية والملصق والنقد.'
    ],
    cinema: [
      'كانت السينما في ١٩٣٣ تواجه تحديًا في الجمع بين الدراما والغناء دون تحويل الفيلم إلى عرض موسيقي منفصل. نجح «الوردة البيضاء» في تقديم هذا التوازن عبر شخصية شاب يريد الموسيقى ويتعلم ويواجه القواعد الاجتماعية.',
      'أدى محمد عبد الوهاب دورًا يقترب من سيرته الفنية دون أن يكون وثائقيًا صِرفًا، ما سمح للجمهور بتصديق المطرب بصفته بطلًا سينمائيًا. وتحول الازدواجية—المطرب والملحن—إلى قيمة فنية يمكن استغلالها في التأليف والإخراج.',
      'مثل هذا النوع من الأفلام قاعدة لما سيصبح نموذجًا موسيقيًا واضحًا في الخمسينيات والستينيات: مطرب يحمل فيلمًا، وأغنيات تُدعم الحبكة، وصناعة تضع الصورة والصوت في إنتاج واحد.'
    ],
    theater: [
      'ترسخت في هذه السنون أهمية الممثل المسرحي الذي يستطيع الغناء والتحدث والحركة أمام الكاميرا. وجد الممثلون خبرةً في بناء المشهد المسرحي، بينما اعتمدت السينما على المسرح لتوفير نجومها ونصوصها وطرائق حوارها.',
      'ساهمت الفرق المسرحية في انتشار أسلوب الأداء المسرحي المباشر، الذي كان مناسبًا لحالات الدراما والكوميديا الغنائية الأولى، قبل أن تتطور تقنيات الإخراج إلى مشاهد أقرب إلى الواقع.'
    ],
    image: 'film:wardaabyad'
  },
  1934: {
    title: 'الإذاعة المصرية تبدأ',
    summary: 'بدأت الإذاعة المصرية خدماتها الرسمية عام ١٩٣٤، فصارت الصوت حاضرًا بانتظام داخل البيوت المصرية ووسيلة جديدة لتكوين الذائقة العامة.',
    context: 'منحت الإذاعة الأغنية والتسجيلات الموسيقية انتشارًا واسعًا، وربطت نجوم المطربين بموعد ثابت للجمهور وحدثت حوارًا يوميًا وشهريًا مع الموسيقى.',
    image: null
  },
  1935: {
    title: 'تأسيس استوديو مصر',
    summary: 'تأسس استوديو مصر عام ١٩٣٥ ليصبح إحدى أهم القواعد الصناعية للسينما المصرية، ويجمع الإنتاج والإدارة والتقنيات الفنية في مؤسسة متخصصة.',
    context: 'مهد الاستوديو لعقدٍ من الإنتاج المتصل، وساهم في ظهور أفلام غنائية وروائية خالدة، وفي تنظيم العمل بين المخرجين والملحّنين والممثلين.',
    image: null
  },
  1936: {
    title: 'وداد ومسار الغناء السينمائي',
    summary: 'صدر عام ١٩٣٦ فيلم «وداد»، والذي جمع أم كلثوم في أحد أهم تجاربها السينمائية المبكرة مع الإخراج السينمائي والدراما الغنائية.',
    context: 'مثل هذا الفيلم لحظة واضحة في تطور نجمة الغناء على الشاشة، وتحول الأغنية إلى جزء من الحبكة وبناء الشخصيات.',
    image: 'film:wedad'
  },
  1949: {
    title: 'عام الكوميديا والفن الجماعي',
    summary: 'يُعد عام ١٩٤٩ محطة مزدحمة بظهور أفلام مثل «غزل البنات» و«عفريتة هانم»، في صورة تمزج الكوميديا والغناء والأغاني الشعبية.',
    context: 'جمعت هذه الأعمال نجومًا من مجالات التمثيل والغناء والرقص والإخراج، وأسهمت في تثبيت لغة السينما المصرية الواسعة الانتشار.',
    image: 'film:ghazl'
  },
  1952: {
    title: 'ثورة يوليو والمشهد الفني',
    summary: 'تعد ثورة يوليو ١٩٥٢ نقطة فاصلة في مصر، وامتد أثرها إلى الإعلام والسينما والمؤسسات الثقافية، وإلى موضوعات الفن وشكل الإنتاج.',
    context: 'تغيرت علاقات المجتمع بالدولة والإعلام، وبدأت الشاشة تتناول قضايا اجتماعية ووطنية أكثر وضوحًا إلى جانب الكوميديا والغناء.',
    image: null
  },
  1959: {
    title: 'كلاسيكيات الدراما الغنائية',
    summary: 'شهد عام ١٩٥٩ صدور «دعاء الكروان» و«بين الأطلال»، في لحظة نضجت فيها الدراما المصرية والاقتباس الأدبي والسينما الغنائية.',
    context: 'قامت هذه الأفلام على توظيف الممثلين والموسيقى والكلمات في سرد أعمق، وارتبطت ببدايات فيلم المطبخ الواقعي والدراما الجماهيرية.',
    image: 'film:doaa'
  },
  1969: {
    title: 'الواقعية والتجريب في شباك الستينيات',
    summary: 'جاء عام ١٩٦٩ بنهايات عقدٍ حافل، وشهد صدور «المومياء» و«أبي فوق الشجرة» في مسارين مختلفين من السينما المصرية.',
    context: 'بين التجريب البصري والدراما العاطفية، أكد هذا العام تنوع السينما المصرية وقدرتها على الجمع بين المآسي الشخصية والتفكير البصري.',
    image: 'film:mummy'
  },
  1975: {
    title: 'رحيل أم كلثوم',
    summary: 'رحلت أم كلثوم في عام ١٩٧٥ بعد مسيرة امتدت عبر الإذاعة والسينما والأغنية العربية، وتركت أثرًا يشمل الذائقة ووسائل الإنتاج والهوية الثقافية.',
    context: 'صُدرت أعمال سينمائية كبرى في العام نفسه، بما فيها «الكرنك»، في زمن انتهت فيه مرحلة من العصور الذهبية واستمر تأثيرها في الجيل التالي.',
    image: 'artist:umm'
  },
  1977: {
    title: 'رحيل عبد الحليم حافظ',
    summary: 'رحيل عبد الحليم حافظ عام ١٩٧٧ غيّر مشهد الغناء المصري والعربي، بعد مسيرة جمع فيها المطرب والممثل والأغنية السينمائية في صورة واحدة.',
    context: 'استمرت أغانيه وأفلامه حاضرةً في الذاكرة، وكرست ذكرى نجومية صنعتها السينما والإذاعة والتسجيلات في عقود متصلة.',
    image: 'artist:halim'
  }
};

function EraParagraphs({ value }) {
  const paragraphs = Array.isArray(value) ? value : [value];
  return paragraphs.filter(Boolean).map((paragraph, index) =>
    <p key={index}>{paragraph}</p>
  );
}

function Era({ id }) {
  const y = Number(id);
  const profile = ERA_PROFILES[y] || {
    title: `ذاكرة عام ${ar(y)}`,
    summary: `يتميّز عام ${ar(y)} بموضعه ضمن مسار السينما والموسيقى المصرية، وتظهر فيه الأعمال المرتبطة بعقله الفني ووجوهه المشاركة.`,
    context: [
      `يقدّم الأرشيف في هذه الصفحة أعمال عام ${ar(y)} وشركاءها الفنيين، بوصفها نقاط وصول إلى السياق الأوسع لعصر جمع الغناء والسينما والإذاعة والمسرح في منتج ثقافي واحد.`,
      `لا ينبغي قراءة الحدث الفني منفردًا؛ فالنجومية في هذا العصر كانت مبنية على الانتقال بين المنصات. المطرب يغني في الإذاعة ويظهر على الشاشة، والممثل يتعلم من خشبة المسرح، والملحن والشاعر يدعمان صورة النجوم وحكاياتهم.`,
      `تمنح أعمال الأرشيف المرتبطة بهذا العام طريقة لدراسة التداخل بين الفنون، لا باعتباره مجرد تخصصات منفصلة، بل باعتباره سوقًا ذاكرة وجمهورًا يتغيرون مع الموسيقى والإعلام والسياسة والحياة اليومية.`
    ],
    singing: [
      `يوثق الأرشيف في عام ${ar(y)} جانبًا من حركة الغناء المرتبط بالأفلام والألحان والمطربين. تتنوع أصوات هذا العام بين المطربين الذين سبق لهم الوصول إلى الجمهور والوجوه التي كانت في بداية الطريق.`,
      'كان الغناء قد أصبح صناعة تحتاج إلى اسم معروف وكلمات واضحة ولحن يلائم المقام الذي يعيشه الجمهور، كذلك إلى الإذاعة والأسطوانة والحفلات التي تحافظ على الاستمرارية.'
    ],
    cinema: [
      `ترتبط السينما في عام ${ar(y)} بالاتجاهات السائدة في الإخراج والتمثيل والدراما، سواء كانت الكوميديا أو الميلودراما أو الواقعية أو الفيلم الغنائي.`,
      'تعاون المخرجون مع مطربين وممثلين جاءوا من مسارح مختلفة، وتحولت نجومية الشاشة إلى علاقة مركبة تجمع الضحكة والوجع والتاريخ والصوت.'
    ],
    theater: [
      'ظل المسرح مصدرًا للكثير من الموهوبين الذين انتقلوا إلى السينما والإذاعة. الطقوس المسرحية في بناء الشخصية والحوار، وشدة وجود الممثل أمام الجمهور، ظلت حاضرة حتى في أفلام الاستوديو.',
      'تستحق المسرحيات والأدوار المسرحية لدورها في إعداد الجيل الفني؛ فهي بيئة التعليم والتعلم والتجريب، حيث يتقاطع النائب والراقص والمطرب والمخرج داخل فرقة واحدة.'
    ]
  };
  const films = F.filter(f => f.y === y);
  const songs = S.filter(s => s.y === y);
  const artists = [...new Set([
    ...films.flatMap(f => [f.d, ...(f.c || '').split('،').filter(Boolean)]),
    ...songs.flatMap(s => [s.s, s.c, s.l].filter(Boolean))
  ])];
  const image = profile.image ? IMG[profile.image] : null;
  const fixedYears = [1927,1934,1935,1952,1975,1977];
  const years = [...new Set([
    ...fixedYears,
    ...F.map(f => f.y).filter(Boolean),
    ...S.map(s => s.y).filter(Boolean)
  ])].sort((a,b) => a-b);
  const i = years.indexOf(y);
  return <section className="view era-page">
    <Crumb section="/timeline" title="العصور" current={ar(y)} />
    <article className="era-article">
      {image
        ? <figure className="era-hero ph photo"><img src={image.u} alt={image.alt} loading="lazy" /><figcaption>{image.c}</figcaption></figure>
        : <figure className="era-hero era-placeholder" role="img" aria-label={`أرشيف بصري لعام ${ar(y)}`}><span>{ar(y)}</span></figure>}
      <div className="era-content">
        <p className="kicker">صفحة عصر · {ar(y)}</p>
        <h1>{profile.title}</h1>
        <p className="era-year" dir="ltr">{ar(y)}</p>
        <p className="pull">{profile.summary}</p>
        <section className="era-overview"><h2>السياق الفني والثقافي</h2><EraParagraphs value={profile.context} /></section>
        <section className="era-domain">
          <h2><span>١</span> الغناء</h2>
          {profile.singing
            ? <EraParagraphs value={profile.singing} />
            : <EraParagraphs value={songs.length
              ? `برزت في هذا العام أغاني صنعت حضورها عبر الأصوات والملحّنين والكلمات، ومن أبرزها أعمال مسجلة في الأرشيف في هذا العام.`
              : `لم تُسجل أغنية ضمن فهرس الأعمال بعام ${ar(y)}، مع استمرار الغناء والإذاعة في التأثير على المشهد الفني العام.`} />}
          {songs.length > 0 && <div className="era-links"><b>الأغاني:</b>{songs.map((s,n) => <React.Fragment key={s.id}>{n ? ' · ' : ''}<a href={`/song/${s.id}`}>{s.ar}</a></React.Fragment>)}</div>}
        </section>
        <section className="era-domain">
          <h2><span>٢</span> التمثيل والسينما</h2>
          {profile.cinema
            ? <EraParagraphs value={profile.cinema} />
            : <EraParagraphs value={films.length
              ? `شهد عام ${ar(y)} حضورًا سينمائيًا توثقه أفلام الأرشيف، وتجمع هذه الأعمال بين إخراج وممثلين وطرائق سردية مختلفة.`
              : `لم تُسجل أفلام مفهرسة بعام ${ar(y)}، لكن يظل التمثيل السينمائي حاضرًا في تطور الصناعة وارتباطه بالمسرح والغناء.`} />}
          {films.length > 0 && <div className="era-links"><b>الأفلام:</b>{films.map((f,n) => <React.Fragment key={f.id}>{n ? ' · ' : ''}<a href={`/film/${f.id}`}>{f.ar}</a></React.Fragment>)}</div>}
          {films.length > 0 && <div className="era-links"><b>الممثلون وصنّاع السينما:</b>{artists.filter(name => A.find(a => a.ar === name && (a.r.includes('act') || a.r.includes('dir')))).map((name,n) => { const artist = A.find(a => a.ar === name); return <React.Fragment key={name}>{n ? ' · ' : ''}<a href={`/artist/${artist.id}`}>{name}</a></React.Fragment>; })}</div>}
        </section>
        <section className="era-domain">
          <h2><span>٣</span> المسرح</h2>
          {profile.theater
            ? <EraParagraphs value={profile.theater} />
            : <EraParagraphs value="كان المسرح مصدراً أساسياً للممثلين والدراما واللغة البصرية في المشهد المصري؛ وتدفقت خبراته إلى السينما والإذاعة والغناء طوال هذه المرحلة." />}
        </section>
        {artists.length > 0 && <section className="era-overview"><h2>وجوه مرتبطة بهذا العام</h2><p>{artists.map((name,n) => { const artist = A.find(a => a.ar === name); return <React.Fragment key={name}>{n ? ' · ' : ''}{artist ? <a href={`/artist/${artist.id}`}>{name}</a> : name}</React.Fragment>; })}</p></section>}
      </div>
    </article>
    <p className="pn">
      {i > 0 ? <a className="prev" href={`/timeline/${years[i-1]}`}>→ {ERA_PROFILES[years[i-1]]?.title || `ذاكرة عام ${ar(years[i-1])}`}</a> : <span />}
      {i < years.length - 1 ? <a className="next" href={`/timeline/${years[i+1]}`}>{ERA_PROFILES[years[i+1]]?.title || `ذاكرة عام ${ar(years[i+1])}`} ←</a> : <span />}
    </p>
  </section>;
}

function About() {
  return <section className="view about"><header className="head"><p className="kicker">عن المشروع</p><h1>عن الأرشيف</h1></header>
    <p>سينماتيك أرشيف عام يجمع وجوه الغناء والسينما المصرية ويربط بينها: كل فنان بأعماله، وكل عمل بصنّاعه وسنته.</p><h2>كيف نكتب المعلومات</h2>
    <p>نكتب ما نتأكد منه فقط. التواريخ المختلف عليها تُكتب «حوالي»، وما لا يُعرف يُترك فارغًا بدل التخمين.</p><h2>المصادر والتراخيص</h2>
    <p>تُوثّق مصادر الصور وتراخيصها في قائمة المراجع. إذا لم تتوفر صورة موثوقة للفيلم نفسه، نستخدم صورة موثقة لبطل أو بطلة العمل. لا نستخدم صورًا مولّدة على أنها تاريخية. تُضاف كلمات الأغاني عند توافر نص موثوق وحقوق نشره. المشروع في مرحلة الإعداد وتُراجع معلوماته قبل النشر.</p>
    <p><a href="/sources">راجع قائمة المراجع والتراخيص</a></p></section>;
}

function Sources() {
  const sourceRows = [
    ...A.filter(a => a.sources?.length).map(a => [a.ar, a.sources]),
    ...F.filter(f => f.sources?.length).map(f => [f.ar, f.sources]),
    ...S.filter(s => s.sources?.length).map(s => [s.ar, s.sources]),
    ...P.filter(p => p.sources?.length).map(p => [p.ar, p.sources])
  ];
  const unique = new Map();
  sourceRows.forEach(([label, sources]) => sources.forEach(url => {
    const current = unique.get(url) || [];
    if (!current.includes(label)) current.push(label);
    unique.set(url, current);
  }));
  const imageRows = [
    ["شادي عبد السلام","https://commons.wikimedia.org/wiki/File:Shadi_Abdel_Salam.jpg","ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author"],
    ["إبراهيم ناجي","https://commons.wikimedia.org/wiki/File:Ibrahim_Nagi-_Al-Alam,_V1,_Page_76.jpg","ويكيميديا كومنز · الملكية العامة · Khayr al-Din al-Zirikli"],
    ["محمد كريم","https://commons.wikimedia.org/wiki/File:Mohamed-Karim-Choice-2.jpg","ويكيميديا كومنز · الملكية العامة · unknown Author"],
    ["حسن الإمام","https://commons.wikimedia.org/wiki/File:Hassan_el-Imam_2.jpg","ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author"],
    ["عز الدين ذو الفقار","https://commons.wikimedia.org/wiki/File:Ezelddin.jpg","ويكيميديا كومنز · الملكية العامة · The original uploader was Barbarosa at Arabic Wikipedia."],
    ["نيازي مصطفى","https://commons.wikimedia.org/wiki/File:%D9%86%D9%8A%D8%A7%D8%B2%D9%8A_%D9%85%D8%B5%D8%B7%D9%81%D9%89.jpg","ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author"],
    ["محمد عوض","https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Mohamed_Awad.jpg","ويكيبيديا العربية · الملكية العامة · غير معروف"],
    ["توفيق الدقن","https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Tewfik_El_Dekn.jpg","ويكيبيديا العربية · الملكية العامة · غير معروف"],
    ["زكي طليمات","https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:ZakiTulaimat.jpg","ويكيبيديا العربية · الملكية العامة · غير معروف"],
    ["صلاح منصور","https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Salah_Mansour.jpg","ويكيبيديا العربية · الملكية العامة · غير معروف"],
    ["ماري منيب","https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Mary_Mounib_2.jpg","ويكيبيديا العربية · الملكية العامة · غير معروف"],
    ["وداد حمدي","https://commons.wikimedia.org/wiki/File:Wadad_Hamdi.jpg","ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author"],
    ["بليغ حمدي","https://commons.wikimedia.org/wiki/File:Baligh_hamdy.jpg","ويكيميديا كومنز · الملكية العامة · See the source at ar.wikipedia.org, http://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Baligh_hamdy.jpg"],
    ["نزار قباني","https://commons.wikimedia.org/wiki/File:Nizar_qabbani_01.jpg","ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author"],
    ["رياض السنباطي","https://commons.wikimedia.org/wiki/File:Riad_Sunbati.jpg","ويكيميديا كومنز · الملكية العامة · none"],
    ["صلاح أبو سيف","https://commons.wikimedia.org/wiki/File:Salah_Abu_Seif.jpg","ويكيميديا كومنز · الملكية العامة · elCinema"],
    ["يوسف شاهين","https://commons.wikimedia.org/wiki/File:Youssef_Chahine_in_Cairo_1986.jpg","ويكيميديا كومنز · الملكية العامة · First Published in Al - Ahram Daily News Paper when he launched his film (The 6th Day) - (اليوم السادس)"],
    ["أحمد عبد القادر","https://commons.wikimedia.org/wiki/File:Ahmed_Abdel_Kader_Portrait_1.jpg","ويكيميديا كومنز · CC BY-SA ٤٫٠ · ورثة أحمد عبد القادر \"Ahmed Abdel Kader Family\""],
    ["سميرة أحمد","https://commons.wikimedia.org/wiki/File:Samira_Ahmed_1.png","ويكيميديا كومنز · CC BY ٣٫٠ · Spot 2000 — لقطة من الحلقة ١٦ من مسلسل «يا ورد مين يشتريك»"],
    ["محمد عبد الوهاب","https://commons.wikimedia.org/wiki/File:Abdel_wahab.jpg","ويكيميديا كومنز · الملكية العامة المصرية · المؤلف غير معروف — الصورة حوالي ١٩٥٠"],
    ["إستيفان روستي","https://commons.wikimedia.org/wiki/File:Stephan_Rosti.JPG","ويكيميديا كومنز · الملكية العامة · Unknown authorUnknown author"],
    ['عادل إمام','https://commons.wikimedia.org/wiki/File:Adel_Imam_2009_cropped.jpg','ويكيميديا كومنز · CC BY ٢٫٠ · Adel Imam 2009.jpg'],
    ['نور الشريف','https://commons.wikimedia.org/wiki/File:Nour_El-Sherif.jpg','ويكيميديا كومنز · الملكية العامة · Raafat'],
    ['بوسي','https://commons.wikimedia.org/wiki/File:Poussi(2).jpg','ويكيميديا كومنز · CC BY ٢٫٠ · ISLAM KOTB'],
    ['حلمي بكر','https://commons.wikimedia.org/wiki/File:Helmy_Bakr.png','ويكيميديا كومنز · CC BY ٣٫٠ · EL Osboa الأسبوع'],
    ['نبيلة عبيد','https://commons.wikimedia.org/wiki/File:Nabila_Ebeid.png','ويكيميديا كومنز · CC BY ٣٫٠ · وكالة أنباء الشرق الأوسط'],
    ['محمد صبحي','https://commons.wikimedia.org/wiki/File:Mohamed_Sobhi.jpg','ويكيميديا كومنز · CC BY ٢٫٠ · daly3d abd'],
    ['عبد الرحمن الأبنودي','https://commons.wikimedia.org/wiki/File:%D8%A7%D9%84%D8%AE%D8%A7%D9%84_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86_%D8%A7%D9%84%D8%A3%D8%A8%D9%86%D9%88%D8%AF%D9%8A.jpg','ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz'],
    ['نادية الجندي','https://commons.wikimedia.org/wiki/File:Nadia_Al-Gindi,_MTV_Lebanon_-_Mar_2,_2020.jpg','ويكيميديا كومنز · CC BY ٣٫٠ · MTV Lebanon'],
    ['أحمد بدير','https://commons.wikimedia.org/wiki/File:Ahmed_Bedir.png','ويكيميديا كومنز · CC BY ٣٫٠ · EL Osboa الأسبوع'],
    ['محمود الجندي','https://commons.wikimedia.org/wiki/File:Mahmoud_El-Gendy.jpg','ويكيميديا كومنز · CC BY ٣٫٠ · Wada7 France'],
    ['هادي الجيار','https://commons.wikimedia.org/wiki/File:%D9%87%D8%A7%D8%AF%D9%8A_%D8%A7%D9%84%D8%AC%D9%8A%D8%A7%D8%B1_-_%D9%85%D8%B3%D9%84%D8%B3%D9%84_%D8%B4%D8%B7%D8%B1%D9%86%D8%AC.png','ويكيميديا كومنز · CC BY ٣٫٠ · Alhayah Series TV'],
    ['حسين فهمي','https://commons.wikimedia.org/wiki/File:Hussein_Fahmy.JPG','ويكيميديا كومنز · CC BY-SA ٣٫٠ · Raafat'],
    ['سهير البابلي','https://commons.wikimedia.org/wiki/File:Soheir_El_Bably.jpg','ويكيميديا كومنز · الملكية العامة · شركة الإنتاج'],
    ['سمير غانم','https://commons.wikimedia.org/wiki/File:Samir_Ghanem.jpg','ويكيميديا كومنز · CC BY ٢٫٠ · سباق المشاهدين'],
    ['محمود عبد العزيز','https://commons.wikimedia.org/wiki/File:Mahmoud_Abdel_Aziz_%D8%A7%D9%84%D8%B3%D8%A7%D8%AD%D8%B1_%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2.jpg','ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz · بورتريه مرسوم'],
    ['كامل الشناوي','https://commons.wikimedia.org/wiki/File:%D9%83%D8%A7%D9%85%D9%84_%D8%A7%D9%84%D8%B4%D9%86%D8%A7%D9%88%D9%8A.jpg','ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz · رسم توضيحي'],
    ['سيد درويش','https://commons.wikimedia.org/wiki/File:Sayed_Darwish_El_Bahr.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['كامل الخلعي','https://commons.wikimedia.org/wiki/File:Kamil_el_Khulai.JPG','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['رجاء عبده','https://commons.wikimedia.org/wiki/File:Ragaa_Abdu.jpg','ويكيميديا كومنز · CC0 · Bebo106'],
    ['زكي مراد','https://commons.wikimedia.org/wiki/File:%D8%B2%D9%83%D9%8A_%D9%85%D8%B1%D8%A7%D8%AF_(%D9%85%D8%BA%D9%86%D9%8A).jpg','ويكيميديا كومنز · CC BY-SA ٤٫٠ · Mithaq.g'],
    ['عايدة الشاعر','https://commons.wikimedia.org/wiki/File:Aida_El-Shaer_(1965).jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['علية التونسية','https://commons.wikimedia.org/wiki/File:Ouleya.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['نور الهدى','https://commons.wikimedia.org/wiki/File:Nour_el_Houdda_(4).jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['زهرة العلا','https://commons.wikimedia.org/wiki/File:Zahrat_El-Ola.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['زوزو نبيل','https://commons.wikimedia.org/wiki/File:Zozo_nabil.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['عبد السلام النابلسي','https://commons.wikimedia.org/wiki/File:Abdessalam_el_Nabulsi.jpg','ويكيميديا كومنز · الملكية العامة · Some production company photographer'],
    ['عبد الفتاح القصري','https://commons.wikimedia.org/wiki/File:Abdel-Fatah.jpg','ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Ahmed elsebay'],
    ['عبد الله غيث','https://commons.wikimedia.org/wiki/File:Abdullah_Gaith-Egyptian_actor.jpg','ويكيميديا كومنز · الملكية العامة · ALbayan'],
    ['ليلى فوزي','https://commons.wikimedia.org/wiki/File:Layla_Fawzi_1950-s_(facecrop).jpg','ويكيميديا كومنز · الملكية العامة · Armand'],
    ['ماجدة الخطيب','https://commons.wikimedia.org/wiki/File:Magda_El-Khatib.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['أم كلثوم','https://commons.wikimedia.org/wiki/File:Umm_Kulthum_1969.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['عبد الحليم حافظ','https://commons.wikimedia.org/wiki/File:Abdel_Halim_Hafez.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['صباح','https://commons.wikimedia.org/wiki/File:Sabah_(1961).jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['فاتن حمامة','https://commons.wikimedia.org/wiki/File:Faten_Hamama.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['شادية','https://commons.wikimedia.org/wiki/File:Shadia_1957.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['عمر الشريف','https://commons.wikimedia.org/wiki/File:Bridge_demonstratie_van_Omar_Sharif_in_RAI,_v.l.n.r._Van_Heusden_,_Omar_Sharif_,,_Bestanddeelnr_920-9137.jpg','ويكيميديا كومنز · CC0'],
    ['إسماعيل ياسين','https://commons.wikimedia.org/wiki/File:Ismail_Yassin.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['سعاد حسني','https://commons.wikimedia.org/wiki/File:Suad_Husni.jpg','ويكيميديا كومنز · الملكية العامة'],
    ['هند رستم','https://commons.wikimedia.org/wiki/File:Hind_Rostom_1950s.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['نادية لطفي','https://commons.wikimedia.org/wiki/File:Nadia_Lutfi_2.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['تحية كاريوكا','https://commons.wikimedia.org/wiki/File:Taheyya_Kariokka.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['سامية جمال','https://commons.wikimedia.org/wiki/File:Samia_Gamal.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['نجيب الريحاني','https://commons.wikimedia.org/wiki/File:Naguib_el-Rihani.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['يوسف وهبي','https://commons.wikimedia.org/wiki/File:Yousef_wahby.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['رشدي أباظة','https://commons.wikimedia.org/wiki/File:Rushdy_Abaza.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['صلاح ذو الفقار','https://commons.wikimedia.org/wiki/File:Salah_Zulfikar.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['أنور وجدي','https://commons.wikimedia.org/wiki/File:Anwar_Wagdi.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['محمود المليجي','https://commons.wikimedia.org/wiki/File:%D9%8A%D9%88%D8%B3%D9%81_%D9%88%D9%87%D8%A8%D9%8A_%D9%88%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%A7%D9%84%D9%85%D9%84%D9%8A%D8%AC%D9%8A.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['فريد الأطرش','https://commons.wikimedia.org/wiki/File:6464hoss.jpg','ويكيميديا كومنز · CC BY-SA ٣٫٠'],
    ['أسمهان','https://commons.wikimedia.org/wiki/File:Asmahan_photo.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['ليلى مراد','https://commons.wikimedia.org/wiki/File:Laila_Mourad.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['الوردة البيضاء','https://commons.wikimedia.org/wiki/File:The_White_Rose_(1933).jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['وداد','https://commons.wikimedia.org/wiki/File:Umm_kulthoum_as_Wedad.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['سلامة','https://commons.wikimedia.org/wiki/File:Umm_kulthoum_as_Salamah.png','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['غزل البنات','https://commons.wikimedia.org/wiki/File:%D8%BA%D8%B2%D9%84_%D8%A7%D9%84%D8%A8%D9%86%D8%A7%D8%AA.jpg','ويكيميديا كومنز · الملكية العامة'],
    ['عفريتة هانم','https://commons.wikimedia.org/wiki/File:Samiaetfarid.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['خلي بالك من زوزو','https://commons.wikimedia.org/wiki/File:Suad_Husni.jpg','ويكيميديا كومنز · الملكية العامة'],
    ['الكرنك','https://commons.wikimedia.org/wiki/File:El-Karnak.jpg','ويكيميديا كومنز · الملكية العامة'],
    ['انتصار الشباب – أسمهان','https://commons.wikimedia.org/wiki/File:Asmahan_photo.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['فاتن حمامة – صراع في الوادي، بين الأطلال، دعاء الكروان','https://commons.wikimedia.org/wiki/File:Faten_Hamama.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['إسماعيل ياسين – إسماعيل ياسين في الجيش','https://commons.wikimedia.org/wiki/File:Ismail_Yassin.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['عبد الحليم حافظ – لحن الوفاء، أبي فوق الشجرة','https://commons.wikimedia.org/wiki/File:Abdel_Halim_Hafez.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['شادية – شباب امرأة، الزوجة الثانية','https://commons.wikimedia.org/wiki/File:Shadia_1957.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['هند رستم – باب الحديد','https://commons.wikimedia.org/wiki/File:Hind_Rostom_1950s.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['محمود المليجي – الأرض','https://commons.wikimedia.org/wiki/File:%D9%8A%D9%88%D8%B3%D9%81_%D9%88%D9%87%D8%A8%D9%8A_%D9%88%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%A7%D9%84%D9%85%D9%84%D9%8A%D8%AC%D9%8A.jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['المومياء','https://commons.wikimedia.org/wiki/File:The_Night_of_Counting_the_Years_(1969).jpg','ويكيميديا كومنز · الملكية العامة المصرية'],
    ['منيرة المهدية','https://commons.wikimedia.org/wiki/File:Mounira_El_Mahdeya_(1885-1965).jpg','ويكيميديا كومنز · الملكية العامة · Sherief1992'],
    ['فتحية أحمد','https://commons.wikimedia.org/wiki/File:Fatheya_Ahmed_portrait.png','ويكيميديا كومنز · الملكية العامة · alaraby.co.uk'],
    ['محمد فوزي','https://commons.wikimedia.org/wiki/File:Mohamed_Fawzi.gif','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['الشيخ إمام','https://commons.wikimedia.org/wiki/File:Sheikh_Imam.gif','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['كارم محمود','https://commons.wikimedia.org/wiki/File:Karem_Mahmoud.jpg','ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Dodo91085'],
    ['هدى سلطان','https://commons.wikimedia.org/wiki/File:Huda_Sultan.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['سعاد محمد','https://commons.wikimedia.org/wiki/File:Souad_Mohamed.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['سيد مكاوي','https://commons.wikimedia.org/wiki/File:Sayed_Mekawy.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['نجاح سلام','https://commons.wikimedia.org/wiki/File:Najah_Salam_(Nagah_Salem)_-_1959.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['فايزة أحمد','https://commons.wikimedia.org/wiki/File:Faiza_Ahmed,_1976-01.jpg','ويكيميديا كومنز · الملكية العامة · تلفزيون ليبيا'],
    ['نجاة الصغيرة','https://commons.wikimedia.org/wiki/File:Nagat_El-Sagheera.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['علي الكسار','https://commons.wikimedia.org/wiki/File:Ali_Al-Kassar.jpg','ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Bebo106'],
    ['حسين رياض','https://commons.wikimedia.org/wiki/File:Hussein_Riyad.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['عزيزة أمير','https://commons.wikimedia.org/wiki/File:Aziza_Amir_in_%E2%80%98Laila%E2%80%99_1927.jpg','ويكيميديا كومنز · الملكية العامة · Wadad Orfi'],
    ['آسيا داغر','https://commons.wikimedia.org/wiki/File:Asia_Dagher.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['زكي رستم','https://commons.wikimedia.org/wiki/File:Zaki_rostom.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['فاطمة رشدي','https://commons.wikimedia.org/wiki/File:Fatma_Roushdi_1941.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['بهيجة حافظ','https://commons.wikimedia.org/wiki/File:Bahiga_Hafez.jpg','ويكيميديا كومنز · الملكية العامة · Crimson2022 Alfred'],
    ['عماد حمدي','https://commons.wikimedia.org/wiki/File:Imad_Hamdy_1962.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['أمينة رزق','https://commons.wikimedia.org/wiki/File:Amina_Rizk.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['زينات صدقي','https://commons.wikimedia.org/wiki/File:Zenat_sidke.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['محمود شكوكو','https://commons.wikimedia.org/wiki/File:Mahmoud_Shokoko_circa_1940s.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['ماري كويني','https://commons.wikimedia.org/wiki/File:Mary_Queeny.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['أحمد مظهر','https://commons.wikimedia.org/wiki/File:Ahmed_Mazhar.jpg','ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Bebo106'],
    ['مديحة يسري','https://commons.wikimedia.org/wiki/File:Madiha_Yousry.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['فريد شوقي','https://commons.wikimedia.org/wiki/File:Farid_Shawqi.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['عبد المنعم مدبولي','https://commons.wikimedia.org/wiki/File:Abdel_mom3em_madbawelyy.jpg','ويكيميديا كومنز · CC BY-SA ٣٫٠ · Daliaamr'],
    ['محمود مرسي','https://commons.wikimedia.org/wiki/File:Mahmoud_Mursi.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['فؤاد المهندس','https://commons.wikimedia.org/wiki/File:Fouad_el-Mohandes.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['شكري سرحان','https://commons.wikimedia.org/wiki/File:Shoukry_Sarhan_2.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['نعيمة عاكف','https://commons.wikimedia.org/wiki/File:Naima_Akef_(1960).jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['سناء جميل','https://commons.wikimedia.org/wiki/File:Sanaa_Gamil_1968_(facecrop).jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['مريم فخر الدين','https://commons.wikimedia.org/wiki/File:Mariam_Fakhr_Eddine_1958.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['ماجدة','https://commons.wikimedia.org/wiki/File:Magda_2.jpg','ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Bebo106'],
    ['سميحة أيوب','https://commons.wikimedia.org/wiki/File:Samiha_Ayoub_2019_(facecrop).png','ويكيميديا كومنز · CC BY ٣٫٠ · Fujairah TV - تلفزيون الفجيرة'],
    ['لبنى عبد العزيز','https://commons.wikimedia.org/wiki/File:Lobna_Abdel_Aziz_(1962).jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['زبيدة ثروت','https://commons.wikimedia.org/wiki/File:Zubaida_Tharwat_1960.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['توجو مزراحي','https://commons.wikimedia.org/wiki/File:Togo_Mizrahi_portrait.jpg','ويكيميديا كومنز · CC BY-SA ٤٫٠ · Debastarr'],
    ['أحمد سالم','https://commons.wikimedia.org/wiki/File:Ahmed_Salem.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['محمود ذو الفقار','https://commons.wikimedia.org/wiki/File:%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%B0%D9%88_%D8%A7%D9%84%D9%81%D9%82%D8%A7%D8%B1.jpg','ويكيميديا كومنز · الملكية العامة · Sweety 1990'],
    ['محمد القصبجي','https://commons.wikimedia.org/wiki/File:Qasabgi.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['زكريا أحمد','https://commons.wikimedia.org/wiki/File:Ahmad_zakaryia.jpg','ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Classic 971'],
    ['علي إسماعيل','https://commons.wikimedia.org/wiki/File:Ali-Ismael.jpg','ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Maggnum'],
    ['منير مراد','https://commons.wikimedia.org/wiki/File:Mounir_Mourad.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['كمال الطويل','https://commons.wikimedia.org/wiki/File:Kamal_at_Taweel.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['بيرم التونسي','https://commons.wikimedia.org/wiki/File:%D8%A8%D9%8A%D8%B1%D9%85_%D8%A7%D9%84%D8%AA%D9%88%D9%86%D8%B3%D9%8A.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['بديع خيري','https://commons.wikimedia.org/wiki/File:Badia_Khairi_1.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['صلاح جاهين','https://commons.wikimedia.org/wiki/File:%D8%B5%D9%84%D8%A7%D8%AD_%D8%AC%D8%A7%D9%87%D9%8A%D9%86.jpg','ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz'],
    ['أحمد زكي','https://commons.wikimedia.org/wiki/File:Ahmed_Zaki_(1979).jpg','ويكيميديا كومنز · الملكية العامة · شركة الإنتاج'],
    ['أحمد رمزي','https://commons.wikimedia.org/wiki/File:Ahmed_Ramzy.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['شمس البارودي','https://commons.wikimedia.org/wiki/File:Shams_albaroudi.jpg','ويكيميديا كومنز · الملكية العامة · رافع الملف على ويكيبيديا العربية: Slmcom'],
    ['ميرفت أمين','https://commons.wikimedia.org/wiki/File:Mervat_Amin_1980.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['نجلاء فتحي','https://commons.wikimedia.org/wiki/File:Naglaa_Fathi_2.jpg','ويكيميديا كومنز · الملكية العامة · شركة الإنتاج'],
    ['مديحة كامل','https://commons.wikimedia.org/wiki/File:Madiha_Kamel_1970s.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['ناهد شريف','https://commons.wikimedia.org/wiki/File:Nahed_Sherif_1973_(facecrop).jpg','ويكيميديا كومنز · الملكية العامة · شركة الإنتاج'],
    ['سهير رمزي','https://commons.wikimedia.org/wiki/File:Soheir_Ramzy_(1970s).jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['ليلى طاهر','https://commons.wikimedia.org/wiki/File:Laila_Taher.jpg','ويكيميديا كومنز · الملكية العامة · Ashkroft Bombai'],
    ['الضيف أحمد','https://commons.wikimedia.org/wiki/File:El_Deif_Ahmed.png','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['أبو بكر عزت','https://commons.wikimedia.org/wiki/File:Abu_Bakr_Izzat.jpg','ويكيميديا كومنز · الملكية العامة · مصور يعمل لصالح شركة الإنتاج'],
    ['سعيد صالح','https://commons.wikimedia.org/wiki/File:Sa%27eed_Saleh_(1973).jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],
    ['شويكار','https://commons.wikimedia.org/wiki/File:Shwikar3.jpg','ويكيميديا كومنز · الملكية العامة · غير معروف'],

    ["عبد العظيم محمد", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Abdelazim_Mohammed.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["محمد عبد المطلب", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Abd_El_Mottelib.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["عبد الله فرغلي", "https://commons.wikimedia.org/wiki/File:Abdullah_Farghali.jpg", "ويكيميديا كومنز · الملكية العامة · The original uploader was Slmcom at Arabic Wikipedia."],
    ["عبد الرحمن أبو زهرة", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86_%D8%A3%D8%A8%D9%88_%D8%B2%D9%87%D8%B1%D8%A9.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["عادل أدهم", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:AdelAdham.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["عادل مأمون", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B5%D9%88%D8%B1%D8%A9_%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9_%D8%B9%D8%A7%D8%AF%D9%84_%D9%85%D8%A3%D9%85%D9%88%D9%86.png", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["أحمد شفيق كامل", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Ahmed_Shafiq_Kamel.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["أحمد صدقي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Ahmed_Sedki.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["علي محمود طه", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B5%D9%88%D8%B1%D8%A9_%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9_%D8%B9%D9%84%D9%8A_%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%B7%D9%87.png", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["أمين الهنيدي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Amin_Henedi.jpg", "ويكيبيديا العربية · استعمال عادل · إبراهيم والي"],
    ["هنري بركات", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%87%D9%86%D8%B1%D9%8A_%D8%A8%D8%B1%D9%83%D8%A7%D8%AA.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["بشارة واكيم", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%A8%D8%B4%D8%A7%D8%B1%D8%A9_%D9%88%D8%A7%D9%83%D9%8A%D9%85.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["داود حسني", "https://en.wikipedia.org/wiki/File:Hasni,_Dawood.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["السيد بدير", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%A7%D9%84%D8%B3%D9%8A%D8%AF_%D8%A8%D8%AF%D9%8A%D8%B1.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["عزت العلايلي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B9%D8%B2%D8%AA_%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%8A%D9%84%D9%8A.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["فطين عبد الوهاب", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Fatin_Abdel_Wahab.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["فردوس محمد", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%81%D8%B1%D8%AF%D9%88%D8%B3_%D9%85%D8%AD%D9%85%D8%AF.jpg", "ويكيبيديا العربية · استعمال عادل · جولولي"],
    ["أحمد فؤاد نجم", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Ahmed_Fouad_Negm.jpg", "ويكيبيديا العربية · استعمال عادل · موقع صحيفة الاقتصادية"],
    ["جلال الشرقاوي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%AC%D9%84%D8%A7%D9%84_%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D8%A7%D9%88%D9%8A.jpeg", "ويكيبيديا العربية · استعمال عادل · صحيفة في الفن"],
    ["جمال مدكور", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Gamal_madkour-84fadfc2-ceb9-4a5b-99fa-e0a341ee8d19..thumb.jpg", "ويكيبيديا العربية · استعمال عادل · dhliz.com"],
    ["جميل راتب", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Gamil_Rateb.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["جورج سيدهم", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Goerg-Sedhom.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["حمدي غيث", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Hamdi_Ghaith.jpg", "ويكيبيديا العربية · استعمال عادل · مصطفى العقاد"],
    ["هاني مطاوع", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%87%D8%A7%D9%86%D9%8A_%D9%85%D8%B7%D8%A7%D9%88%D8%B9.jpg", "ويكيبيديا العربية · استعمال عادل · بوابة القاهرة"],
    ["حسن فايق", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Hassan-Fayek.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["حسن مصطفى", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Hasan_Mustafa.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["حسن يوسف", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B5%D9%88%D8%B1%D8%A9_%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9_%D8%AD%D8%B3%D9%86_%D9%8A%D9%88%D8%B3%D9%81.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["حلمي رفلة", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%AD%D9%84%D9%85%D9%8A_%D8%B1%D9%81%D9%84%D8%A9.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["حورية حسن", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%A7%D9%84%D9%81%D9%86%D8%A7%D9%86%D8%A9_%D8%AD%D9%88%D8%B1%D9%8A%D8%A9_%D8%AD%D8%B3%D9%86.jpg", "ويكيبيديا العربية · استعمال عادل · صحيفة المصري اليوم"],
    ["حسام الدين مصطفى", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Hossam_El_Din_Mostafa.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["حسين فوزي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Hussein_Fawzi.jpg", "ويكيبيديا العربية · استعمال عادل · حسين فوزي"],
    ["حسين كمال", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%AD%D8%B3%D9%8A%D9%86_%D9%83%D9%85%D8%A7%D9%84.jpg", "ويكيبيديا العربية · استعمال عادل · الأهرام"],
    ["حسين السيد", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Hussein_es-Sayyed.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["إبراهيم حمودة", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Ibrahem_Hamoda.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["كمال الشناوي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%83%D9%85%D8%A7%D9%84_%D8%A7%D9%84%D8%B4%D9%86%D8%A7%D9%88%D9%8A.webp", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["كمال الشيخ", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%83%D9%85%D8%A7%D9%84_%D8%A7%D9%84%D8%B4%D9%8A%D8%AE.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["محمد قنديل", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%85%D8%AD%D9%85%D8%AF_%D9%82%D9%86%D8%AF%D9%8A%D9%84_(%D9%85%D8%BA%D9%86).jpg", "ويكيبيديا العربية · استعمال عادل · اليوتيوب"],
    ["كريمة مختار", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%83%D8%B1%D9%8A%D9%85%D8%A9-%D9%85%D8%AE%D8%AA%D8%A7%D8%B1.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["مأمون الشناوي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Maamoun_esh_Shennawy.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["مها صبري", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Maha_Sabri.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["محمود حسن إسماعيل", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B5%D9%88%D8%B1%D8%A9_%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9_%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%AD%D8%B3%D9%86_%D8%A5%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84.png", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["محمود الشريف", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Mahmoud_el_Sherif.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["محمود ياسين", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D9%8A%D8%A7%D8%B3%D9%8A%D9%86.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["ميمي شكيب", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%85%D9%8A%D9%85%D9%8A_%D8%B4%D9%83%D9%8A%D8%A8.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["محمد حمزة", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Mohammed_Hamza_poet.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["محمد رضا", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%A7%D9%84%D9%85%D9%85%D8%AB%D9%84_%D9%85%D8%AD%D9%85%D8%AF_%D8%B1%D8%B6%D8%A7.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["محمد رشدي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%85%D8%AD%D9%85%D8%AF_%D8%B1%D8%B4%D8%AF%D9%8A_2.jpg", "ويكيبيديا العربية · استعمال عادل · موقع \"عمرو دياب سنتر\""],
    ["عبد المنعم إبراهيم", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Abdumenam_ibrahim.jpg", "ويكيبيديا العربية · استعمال عادل · جريدة الانباء الكويتية"],
    ["محمد الموجي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Mohammed_Mogui.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["مرسي جميل عزيز", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Morsi_Gamil_Aziz.jpg", "ويكيبيديا العربية · استعمال عادل · التلفزيون المصري"],
    ["نجدي حافظ", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%86%D8%AC%D8%AF%D9%8A-%D8%AD%D8%A7%D9%81%D8%B82.jpg", "ويكيبيديا العربية · استعمال عادل · warqawqalam.com"],
    ["نازك", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Nazik.png", "ويكيبيديا العربية · استعمال عادل · أفلام محمد فوزي"],
    ["نظيم شعراوي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Nazim_Sharawi.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["أحمد رامي", "https://commons.wikimedia.org/wiki/File:%D8%A7%D8%AD%D9%85%D8%AF_%D8%B1%D8%A7%D9%85%D9%8A.jpg", "ويكيميديا كومنز · CC BY-SA ٤٫٠ · Essam Azouz"],
    ["راقية إبراهيم", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Rakia_Ibrahim.JPG", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["رياض القصبجي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%A7%D9%84%D9%81%D9%86%D8%A7%D9%86_%D8%B1%D9%8A%D8%A7%D8%B6_%D8%A7%D9%84%D9%82%D8%B5%D8%A8%D8%AC%D9%8A.jpeg", "ويكيبيديا العربية · استعمال عادل · موقع اليوم السابع"],
    ["سعد عرفة", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B3%D8%B9%D8%AF_%D8%B9%D8%B1%D9%81%D8%A9.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["سعيد طرابيك", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%A7%D9%84%D9%85%D9%85%D8%AB%D9%84_%D8%B3%D8%B9%D9%8A%D8%AF_%D8%B7%D8%B1%D8%A7%D8%A8%D9%8A%D9%83.jpg", "ويكيبيديا العربية · استعمال عادل · السينما كوم"],
    ["صلاح قابيل", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Slalah_qabil.jpg", "ويكيبيديا العربية · استعمال عادل · لقطة شاشة"],
    ["صلاح السعدني", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B5%D9%84%D8%A7%D8%AD_%D8%A7%D9%84%D8%B3%D8%B9%D8%AF%D9%86%D9%8A.jpeg", "ويكيبيديا العربية · استعمال عادل · صحيفة اليوم"],
    ["صالح جودت", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B5%D9%88%D8%B1%D8%A9_%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9_%D8%B5%D8%A7%D9%84%D8%AD_%D8%AC%D9%88%D8%AF%D8%AA.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["سمير صبري", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Samir-sabri.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["سيد حجاب", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D8%B3%D9%8A%D8%AF_%D8%AD%D8%AC%D8%A7%D8%A8.jpg", "ويكيبيديا العربية · استعمال عادل · www.baladnaelyoum.com"],
    ["سيد زيان", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Sayed_Zayan.jpg", "ويكيبيديا العربية · استعمال عادل · السينما كوم"],
    ["يحيى شاهين", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%8A%D8%AD%D9%8A%D9%89_%D8%B4%D8%A7%D9%87%D9%8A%D9%86.jpg", "ويكيبيديا العربية · استعمال عادل · مجلة لها"],
    ["يونس شلبي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Younis_Shalabi.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["يوسف فخر الدين", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Fakhr-adin.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["يوسف فرنسيس", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:%D9%8A%D9%88%D8%B3%D9%81_%D9%81%D8%B1%D9%86%D8%B3%D9%8A%D8%B3.jpg", "ويكيبيديا العربية · استعمال عادل · غير معروف"],
    ["يوسف شعبان", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Youssef_Shaaban.jpeg", "ويكيبيديا العربية · استعمال عادل · صحيفة سبق الالكترونية"],
    ["زينب صدقي", "https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:Zeinab_Sedki.jpg", "ويكيبيديا العربية · استعمال عادل · أفلام العالم العربي"],
  ];
  return <section className="view about">
    <header className="head"><p className="kicker">المراجع والتراخيص</p><h1>قائمة المصادر</h1></header>
    <h2>المراجع المستخدمة</h2>
    {[...unique].map(([url, labels]) => <p key={url}><a href={url} target="_blank" rel="noreferrer">{url}</a><br /><span className="latin">{labels.join(' · ')}</span></p>)}
    <h2>اعتمادات الصور</h2>
    {imageRows.map(([label, url, license]) => <p key={label}><b>{label}</b><br /><a href={url} target="_blank" rel="noreferrer">{url}</a><br />{license}</p>)}
  </section>;
}

function NotFound() {
  return <section className="view"><header className="head"><p className="kicker">٤٠٤</p><h1>هذه البطاقة غير موجودة</h1></header><p>ربما تغيّر الرابط. ابدأ من <a href="/artists">الوجوه</a> أو <a href="/works">الأعمال</a>، أو اضغط <kbd>/</kbd> للبحث.</p></section>;
}

const allCards = [
  ...A.map(a => [a.ar, a.en, `/artist/${a.id}`, a.y, 'فنان', (a.aliases || []).join(' ')]),
  ...F.map(f => [f.ar, f.en, `/film/${f.id}`, `${f.y} ${f.d} ${f.c}`, 'فيلم']),
  ...P.map(p => [p.ar, p.en, `/play/${p.id}`, [p.y, p.d, p.au, p.c].filter(Boolean).join(' '), 'مسرحية']),
  ...S.map(s => [s.ar, s.en, `/song/${s.id}`, [s.y, s.l, s.c, s.s].filter(Boolean).join(' '), 'أغنية'])
];
function searchCards(query) {
  const q = dg(nz(query.trim()));
  if (!q) return [];
  return allCards.filter(i => dg(nz(`${i[0]} ${i[1]} ${i[3]} ${i[5] || ''}`)).includes(q));
}
function Search() {
  const [q, setQ] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => { let on = true; ensureRegistry().then(() => { if (on) setReady(true); }).catch(() => {}); return () => { on = false; }; }, []);
  const r = searchAll(q);
  const random = () => { const all = allCards.map(i => i[2]); navigate(all[Math.random() * all.length | 0]); };
  const show = q.trim().length > 0;
  return <section className="view"><header className="head"><p className="kicker">بحث في الفهرس</p><h1>ابحث</h1>
    <p className="lede">بحث واحد على {ar(stats.artists)} اسمًا، وعلى الأعمال المفصّلة وعلى {ar(stats.registryWorks)} عملًا في سجل الأعمال.</p>
    <p><button className="btn" type="button" onClick={random}>بطاقة عشوائية</button></p></header>
    <label className="sr" htmlFor="q">اسم أو عنوان</label>
    <div className="searchbar">
      <input id="q" type="search" placeholder="اكتب اسمًا أو عنوانًا…" autoComplete="off" value={q} onChange={e => setQ(e.target.value)} />
      {q && <button className="searchclear" type="button" aria-label="مسح البحث" onClick={() => setQ('')}>✕</button>}
    </div>
    {show && r.total === 0 && <p className="empty">لا نتائج</p>}
    {r.artists.length > 0 && <div className="resgroup"><h2>فنانون <span>{ar(r.artists.length)}</span></h2>
      <ul className="res">{r.artists.map(a => <li key={a.id}><a href={`/artist/${a.id}`}><b>{a.ar}</b><i>{a.en}</i><small>{a.r.map(x => K[x]).join(' · ')} · {a.y}</small></a></li>)}</ul></div>}
    {r.works.length > 0 && <div className="resgroup"><h2>أعمال <span>{ar(r.works.length)}</span></h2>
      <ul className="res">{r.works.map(w => <li key={w.key}><a href={w.href}><b>{w.title}</b><i>{w.kind}</i><small>{yearLabel(w.year)} · {w.people.map(p => AM[p.id]?.ar).filter(Boolean).slice(0, 3).join(' · ')}</small></a></li>)}</ul></div>}
    {r.registry.length > 0 && <div className="resgroup"><h2>من سجل الأعمال <span>{ar(r.registry.length)}</span></h2>
      <ul className="res">{r.registry.map(w => <li key={w.id}><span className="rowin"><b>{w.title}</b><i>{w.kind}</i><small>{yearLabel(w.year)}{w.names ? ` · ${w.names}` : ''}</small></span></li>)}</ul>
      <p className="note">هذه أعمال موثقة من ويكي بيانات وويكيبيديا، بلا صفحة مفصّلة بعد؛ تُذكر هنا لأن البحث يجب أن يصل إليها.</p></div>}
  </section>;
}

function Footer() {
  return <><footer className="foot"><div className="foot-grid"><div><h2>سينماتيك</h2><p>أرشيف ثقافي للغناء والسينما المصرية.</p></div><div><h2>الأقسام</h2><a href="/artists">الوجوه</a><a href="/works">الأعمال</a><a href="/timeline">العصور</a></div><div><h2>عن المشروع</h2><a href="/about">عن الأرشيف</a><a href="/sources">المراجع والتراخيص</a><a href="/search">بحث</a></div></div><p className="small">صور الأفلام وأبطالها موثقة المصدر والترخيص في قائمة المراجع.</p></footer><button className="top" aria-label="العودة لأعلى" onClick={() => scrollTo({top: 0, behavior: 'smooth'})}>↑</button></>;
}

function QuickSearch({ open, onClose }) {
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState(0);
  const results = searchCards(q).slice(0, 8);
  useEffect(() => { if (open) setTimeout(() => document.querySelector('#oq')?.focus(), 0); }, [open]);
  useEffect(() => setSelected(0), [q]);
  if (!open) return null;
  const choose = i => { navigate(i[2]); onClose(); };
  return <div className="ov" role="dialog" aria-modal="true" aria-label="بحث سريع" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="ovbox"><input id="oq" type="search" placeholder="اكتب اسمًا أو عنوانًا…" autoComplete="off" value={q} onChange={e => setQ(e.target.value)}
      onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(v => results.length ? (v + 1) % results.length : 0); } if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(v => results.length ? (v + results.length - 1) % results.length : 0); } if (e.key === 'Enter' && results[selected]) choose(results[selected]); }}/>
      <ul className="res">{q.trim() && results.length === 0 ? <li>لا نتائج</li> : results.map((i,n) => <li key={i[2]}><a href={i[2]} className={n === selected ? 'sel' : ''} onClick={onClose}><b>{i[0]}</b><i>{i[1]}</i><small>{i[4]}</small></a></li>)}</ul>
      <p className="hint">↑↓ للتنقل · Enter للفتح · Esc للإغلاق</p>
    </div></div>;
}

function App() {
  const [, setLoc] = useState(currentPath());
  const [quick, setQuick] = useState(false);
  useEffect(() => {
    const update = () => { setLoc(currentPath()); scrollTo(0, 0); setQuick(false); };
    addEventListener('popstate', update);
    const removeLinks = installLinkHandler();
    return () => { removeEventListener('popstate', update); removeLinks(); };
  }, []);
  useEffect(() => {
    const onScroll = () => document.querySelector('.top')?.classList.toggle('show', scrollY > 600);
    addEventListener('scroll', onScroll);
    return () => removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const key = e => {
      if (e.key === 'Escape') setQuick(false);
      if ((e.key === '/' || e.code === 'Slash') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); setQuick(true); }
      if (!quick && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const cls = e.key === 'ArrowRight' ? '.prev' : '.next';
        document.querySelector(`.view:not([hidden]) .pn ${cls}`)?.click();
      }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [quick]);
  const segs = currentPath().split('?')[0].split('/').filter(Boolean);
  const route = segs[0] || 'home';
  const id = segs[1];
  let view;
  if (route === 'home') view = <Home />;
  else if (route === 'artists') view = <Artists filter={id || 'all'} />;
  else if (route === 'faces') view = <Faces />;
  else if (route === 'map') view = <MapView trail={segs.slice(1)} />;
  else if (route === 'artist') view = <Artist id={id} />;
  else if (route === 'works') view = <Works filter={id || 'all'} />;
  else if (route === 'hakawati') view = <HakawatiPage getImage={k => IMG[k]} />;
  else if (route === 'film') view = <Film id={id} />;
  else if (route === 'play') view = <Play id={id} />;
  else if (route === 'song') view = <Song id={id} />;
  else if (route === 'timeline' && id) view = <Era id={id} />;
  else if (route === 'timeline') view = <Timeline />;
  else if (route === 'about') view = <About />;
  else if (route === 'sources') view = <Sources />;
  else if (route === 'search') view = <Search />;
  else view = <NotFound />;
  useEffect(() => {
    const m = metaFor(route, id, route === 'timeline' && id ? ERA_PROFILES[Number(id)]?.title : null);
    const title = m.title, desc = m.desc, path = m.path, type = m.type, ld = m.ld;
    const SITE = SITE_URL;
    document.title = title;
    const setMeta = (key, val, attr = 'name') => {
      if (val == null) return;
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
      el.setAttribute('content', val);
    };
    setMeta('description', desc);
    const noindex = route === 'nf' || route === 'map' || ((route === 'artists' || route === 'works') && id) || String(title).startsWith('غير موجود');
    setMeta('robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    setMeta('og:title', title, 'property'); setMeta('og:description', desc, 'property');
    setMeta('og:url', SITE + path, 'property'); setMeta('og:type', type, 'property');
    setMeta('og:image', m.image, 'property'); setMeta('og:site_name', 'سينماتيك — Egyptian Golden Age', 'property');
    setMeta('twitter:card', 'summary_large_image'); setMeta('twitter:title', title); setMeta('twitter:description', desc); setMeta('twitter:image', m.image);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.setAttribute('rel', 'canonical'); document.head.appendChild(link); }
    link.setAttribute('href', SITE + path);
    let ldEl = document.getElementById('page-ld');
    if (!ldEl) { ldEl = document.createElement('script'); ldEl.type = 'application/ld+json'; ldEl.id = 'page-ld'; document.head.appendChild(ldEl); }
    ldEl.textContent = JSON.stringify(ld || { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description: desc, url: SITE + path, inLanguage: 'ar' });
  }, [route, id]);
  return <><a className="skip" href="#main" onClick={e => {e.preventDefault(); document.querySelector('#main')?.focus();}}>تخطَّ إلى المحتوى</a><Header openQuick={() => setQuick(true)} /><main id="main" tabIndex="-1">{view}</main>{route !== 'hakawati' && <Footer />}<QuickSearch open={quick} onClose={() => setQuick(false)} /><Hakawati /></>;
}

createRoot(document.getElementById('root')).render(<App />);
