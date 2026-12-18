import { localAudio } from "./audio.js";
const baseA=[{"id":"umm","ar":"أم كلثوم","en":"Umm Kulthum","y":"حوالي ١٨٩٨ – ١٩٧٥","k":"sing+act","r":["sing","act"],"t":"مطربة مصرية عُرفت بحفلاتها الشهرية الطويلة عبر الإذاعة، وتعاونت مع كبار الملحّنين.","w":["s:enta","s:atlal","f:wedad","f:salama","s:alf","s:rubaiyat"]},{"id":"halim","ar":"عبد الحليم حافظ","en":"Abdel Halim Hafez","y":"١٩٢٩ – ١٩٧٧","k":"sing+act","r":["sing","act"],"t":"مطرب وممثل مصري، ارتبط اسمه بالأغنية العاطفية وبأفلام الخمسينيات والستينيات.","w":["s:sig-halim-1","s:sig-halim-2","s:sig-halim-4","s:sig-halim-6","f:lahn","f:abi","s:qariat"]},{"id":"wahab","ar":"محمد عبد الوهاب","en":"Mohamed Abdel Wahab","y":"حوالي ١٩٠٢ – ١٩٩١","k":"sing+comp+act","r":["sing","comp","act"],"t":"مطرب وملحّن مصري لحّن لكثير من أصوات عصره وشارك في السينما.","w":["s:sig-wahab-1","s:sig-wahab-2","s:sig-wahab-3","s:sig-wahab-4","s:sig-wahab-5","s:sig-wahab-6","s:enta","f:wardaabyad"]},{"id":"farid","ar":"فريد الأطرش","en":"Farid al-Atrash","y":"١٩١٠ – ١٩٧٤","k":"sing+comp+act","r":["sing","comp","act"],"t":"مطرب وملحّن وعازف عود، من أبرز وجوه الغناء السينمائي.","w":["s:sig-farid-1","s:sig-farid-2","s:sig-farid-3","f:intisar","f:afrita"]},{"id":"asmahan","ar":"أسمهان","en":"Asmahan","y":"١٩١٢ – ١٩٤٤","k":"sing+act","r":["sing","act"],"t":"مطربة وممثلة غنّت في السينما المصرية، ورحلت شابة عام ١٩٤٤.","w":["s:sig-asmahan-1","s:sig-asmahan-2","s:sig-asmahan-5","s:sig-asmahan-6","f:intisar"]},{"id":"laila","ar":"ليلى مراد","en":"Laila Murad","y":"١٩١٨ – ١٩٩٥","k":"sing+act","r":["sing","act"],"t":"مطربة وممثلة مصرية، من نجمات الأفلام الغنائية في الأربعينيات.","w":["s:sig-laila-1","s:sig-laila-2","s:sig-laila-3","f:ghazl"]},{"id":"sabah","ar":"صباح","en":"Sabah","y":"١٩٢٧ – ٢٠١٤","k":"sing+act","r":["sing","act"],"t":"مطربة وممثلة لبنانية شاركت في أفلام مصرية كثيرة.","w":["s:sig-sabah-2","s:sig-sabah-4","s:sig-sabah-6",]},{"id":"warda","ar":"وردة","en":"Warda","y":"١٩٣٩ – ٢٠١٢","k":"sing","r":["sing"],"t":"مطربة عربية استقرت في القاهرة وغنّت لكبار الملحّنين.","w":["s:sig-warda-1","s:sig-warda-2","s:sig-warda-3",]},{"id":"faten","ar":"فاتن حمامة","en":"Faten Hamama","y":"١٩٣١ – ٢٠١٥","k":"act","r":["act"],"t":"ممثلة مصرية لُقّبت بـ«سيدة الشاشة العربية».","w":["f:doaa","f:sira","f:bayn"]},{"id":"shadia","ar":"شادية","en":"Shadia","y":"١٩٣١ – ٢٠١٧","k":"act+sing","r":["act","sing"],"t":"ممثلة ومطربة مصرية، شاركت في عشرات الأفلام الغنائية والدرامية.","w":["s:sig-shadia-2","s:sig-shadia-3","s:sig-shadia-5","f:lahn","f:shabab","f:zawja"]},{"id":"omar","ar":"عمر الشريف","en":"Omar Sharif","y":"١٩٣٢ – ٢٠١٥","k":"act","r":["act"],"t":"ممثل مصري بدأ مشواره في السينما المصرية ثم اشتهر عالميًا.","w":["f:sira"]},{"id":"ismail","ar":"إسماعيل ياسين","en":"Ismail Yassin","y":"١٩١٢ – ١٩٧٢","k":"act","r":["act"],"t":"ممثل كوميدي مصري قُدّمت باسمه سلسلة أفلام شهيرة.","w":["f:ismailg"]},{"id":"soad","ar":"سعاد حسني","en":"Soad Hosny","y":"١٩٤٣ – ٢٠٠١","k":"act","r":["act"],"t":"ممثلة مصرية لُقّبت بـ«سندريلا الشاشة».","w":["s:sig-soad-1","s:sig-soad-2","s:sig-soad-3","s:sig-soad-4","s:sig-soad-5","s:sig-soad-6","f:karnak","f:zawja","f:zoza"]},{"id":"hind","ar":"هند رستم","en":"Hind Rostom","y":"١٩٣١ – ٢٠١١","k":"act","r":["act"],"t":"ممثلة مصرية، من أبرز نجمات الخمسينيات.","w":["f:bab"]},{"id":"nadia","ar":"نادية لطفي","en":"Nadia Lutfi","y":"١٩٣٧ – ٢٠٢٠","k":"act","r":["act"],"t":"ممثلة مصرية من نجمات الستينيات.","w":["f:abi","f:mummy"]},{"id":"tahia","ar":"تحية كاريوكا","en":"Tahia Carioca","y":"١٩١٥ – ١٩٩٩","k":"act","r":["act"],"t":"ممثلة وراقصة مصرية.","w":["f:shabab"]},{"id":"samia","ar":"سامية جمال","en":"Samia Gamal","y":"١٩٢٤ – ١٩٩٤","k":"act","r":["act"],"t":"راقصة وممثلة مصرية من نجمات الأربعينيات والخمسينيات.","w":["f:afrita"]},{"id":"rihani","ar":"نجيب الريحاني","en":"Naguib al-Rihani","y":"١٨٨٩ – ١٩٤٩","k":"act","r":["act"],"t":"ممثل كوميدي ومسرحي مصري، من رواد الكوميديا المصرية.","w":["f:ghazl"]},{"id":"wahbi","ar":"يوسف وهبي","en":"Youssef Wahbi","y":"١٨٩٨ – ١٩٨٢","k":"act","r":["act"],"t":"ممثل ومخرج مسرحي وسينمائي مصري لُقّب بـ«عميد المسرح العربي».","w":["f:ghazl"]},{"id":"meligy","ar":"محمود المليجي","en":"Mahmoud al-Meligy","y":"١٩١٠ – ١٩٨٣","k":"act","r":["act"],"t":"ممثل مصري من أبرز وجوه الشاشة في منتصف القرن.","w":["f:ard"]},{"id":"rushdy","ar":"رشدي أباظة","en":"Rushdy Abaza","y":"١٩٢٦ – ١٩٨٠","k":"act","r":["act"],"t":"ممثل مصري من نجوم الخمسينيات والستينيات.","w":["f:bayn"]},{"id":"zulfikar","ar":"صلاح ذو الفقار","en":"Salah Zulfikar","y":"١٩٢٦ – ١٩٩٣","k":"act","r":["act"],"t":"ممثل ومنتج مصري.","w":[]},{"id":"chahine","ar":"يوسف شاهين","en":"Youssef Chahine","y":"١٩٢٦ – ٢٠٠٨","k":"dir","r":["dir"],"t":"مخرج مصري عُرضت أفلامه في مهرجانات دولية.","w":["f:bab","f:sira","f:ard"]},{"id":"abuseif","ar":"صلاح أبو سيف","en":"Salah Abu Seif","y":"١٩١٥ – ١٩٩٦","k":"dir","r":["dir"],"t":"مخرج مصري من رواد الواقعية في السينما المصرية.","w":["f:shabab","f:zawja"]},{"id":"barakat","ar":"هنري بركات","en":"Henry Barakat","y":"١٩١٤ – ١٩٩٧","k":"dir","r":["dir"],"t":"مخرج مصري أخرج عددًا من كلاسيكيات السينما المصرية.","w":["f:doaa"]},{"id":"shadi","ar":"شادي عبد السلام","en":"Shadi Abdel Salam","y":"١٩٣٠ – ١٩٨٦","k":"dir","r":["dir"],"t":"مخرج ومصمم مصري اشتهر بفيلم «المومياء».","w":["f:mummy"]},{"id":"sunbati","ar":"رياض السنباطي","en":"Riyad al-Sunbati","y":"١٩٠٦ – ١٩٨١","k":"comp","r":["comp"],"t":"ملحّن مصري لحّن لأم كلثوم أعمالًا كثيرة.","w":["s:atlal","s:rubaiyat"]},{"id":"baligh","ar":"بليغ حمدي","en":"Baligh Hamdi","y":"١٩٣١ – ١٩٩٣","k":"comp","r":["comp"],"t":"ملحّن مصري تعاون مع كبار مطربي عصره.","w":["s:alf"]},{"id":"mougy","ar":"محمد الموجي","en":"Mohamed al-Mougy","y":"١٩٢٣ – ١٩٩٥","k":"comp","r":["comp"],"t":"ملحّن مصري لحّن لعبد الحليم حافظ.","w":["s:qariat"]},{"id":"rami","ar":"أحمد رامي","en":"Ahmed Rami","y":"١٨٩٢ – ١٩٨١","k":"lyr","r":["lyr"],"t":"شاعر مصري كتب كلمات أغانٍ كثيرة لأم كلثوم، وترجم رباعيات الخيام إلى العربية.","w":["s:rubaiyat"]},{"id":"naji","ar":"إبراهيم ناجي","en":"Ibrahim Nagi","y":"١٨٩٨ – ١٩٥٣","k":"lyr","r":["lyr"],"t":"طبيب وشاعر مصري، صاحب قصيدة «الأطلال».","w":["s:atlal"]},{"id":"qabbani","ar":"نزار قباني","en":"Nizar Qabbani","y":"١٩٢٣ – ١٩٩٨","k":"lyr","r":["lyr"],"t":"شاعر سوري، غنّى عبد الحليم حافظ من كلماته.","w":["s:qariat"]},{"id":"mursi","ar":"مرسي جميل عزيز","en":"Mursi Gamil Aziz","y":"١٩٢١ – ١٩٨٠","k":"lyr","r":["lyr"],"t":"شاعر وكاتب أغانٍ مصري.","w":["s:alf"]},{"id":"wagdi","ar":"أنور وجدي","en":"Anwar Wagdi","y":"حوالي ١٩٠٤ – ١٩٥٥","k":"dir+act","r":["dir","act"],"t":"ممثل ومخرج ومنتج مصري.","w":["f:ghazl"]},{"id":"karim","ar":"محمد كريم","en":"Mohamed Karim","y":"١٨٩٦ – ١٩٧٢","k":"dir","r":["dir"],"t":"مخرج مصري، من رواد الإخراج السينمائي.","w":["f:wardaabyad"]},{"id":"hassan","ar":"حسن الإمام","en":"Hassan al-Imam","y":"١٩١٩ – ١٩٨٨","k":"dir","r":["dir"],"t":"مخرج مصري أخرج أفلامًا كثيرة من الميلودراما والأفلام الغنائية.","w":["f:zoza"]},{"id":"ezz","ar":"عز الدين ذو الفقار","en":"Ezz El-Dine Zulficar","y":"١٩١٩ – ١٩٦٣","k":"dir","r":["dir"],"t":"مخرج مصري.","w":["f:bayn"]},{"id":"fatin","ar":"فطين عبد الوهاب","en":"Fatin Abdel Wahab","y":"١٩١٣ – ١٩٧٢","k":"dir","r":["dir"],"t":"مخرج مصري اشتهر بالكوميديا.","w":["f:ismailg"]},{"id":"niazi","ar":"نيازي مصطفى","en":"Niazi Mostafa","y":"١٩١٠ – ١٩٨٦","k":"dir","r":["dir"],"t":"مخرج مصري.","w":["f:afrita"]},
{"id":"mounira","ar":"منيرة المهدية","en":"Mounira El-Mahdeya","y":"١٨٨٥ – ١٩٦٥","k":"sing","r":["sing"],"t":"أول سيدة تقف على خشبة المسرح في مصر، وأول مطربة عربية سُجّلت لها أسطوانات، ولُقّبت بسلطانة الطرب.","w":["s:sig-mounira-1","s:sig-mounira-2","s:sig-mounira-3","s:sig-mounira-4","s:sig-mounira-5","s:sig-mounira-6",]},
{"id":"fathia","ar":"فتحية أحمد","en":"Fathia Ahmed","y":"حوالي ١٨٩٨ – ١٩٧٥","k":"sing","r":["sing"],"t":"من مطربات الجيل الأول في الإذاعة المصرية، ارتبطت بصوتها القوي وأداء القصائد والأدوار.","w":["s:sig-fathia-1","s:sig-fathia-2","s:sig-fathia-3","s:sig-fathia-4","s:sig-fathia-5","s:sig-fathia-6",]},
{"id":"fawzi","ar":"محمد فوزي","en":"Mohamed Fawzi","y":"١٩١٨ – ١٩٦٦","k":"sing","r":["sing"],"t":"مطرب وملحّن ومنتج صنع نموذج الفيلم الغنائي المبتهج، وأسّس شركة إنتاج خاصة قدّمت أفلامًا وأصواتًا جديدة.","w":["s:sig-fawzi-1","s:sig-fawzi-2","s:sig-fawzi-3","s:sig-fawzi-4","s:sig-fawzi-5","s:sig-fawzi-6",]},
{"id":"imam","ar":"الشيخ إمام","en":"Sheikh Imam","y":"١٩١٨ – ١٩٩٥","k":"sing","r":["sing"],"t":"مغنٍّ وملحّن حوّل شعر العامية إلى أغنية سياسية تُغنّى في الشارع، وشكّل مع أحمد فؤاد نجم ثنائيًا مؤثرًا.","w":["s:sig-imam-1","s:sig-imam-2","s:sig-imam-3","s:sig-imam-4","s:sig-imam-5","s:sig-imam-6",]},
{"id":"karem","ar":"كارم محمود","en":"Karem Mahmoud","y":"١٩٢٢ – ١٩٩٥","k":"sing","r":["sing"],"t":"من أصوات الإذاعة المصرية في الخمسينيات، جمع بين الغناء العاطفي والتلحين لنفسه، ولُقّب في وسط الفن بـ«الكروان».","w":["s:sig-karem-1","s:sig-karem-2","s:sig-karem-3","s:sig-karem-4","s:sig-karem-5","s:sig-karem-6",]},
{"id":"huda","ar":"هدى سلطان","en":"Huda Sultan","y":"١٩٢٥ – ٢٠٠٦","k":"sing","r":["sing"],"t":"مطربة وممثلة انتقلت من الغناء إلى الدراما التلفزيونية، وبقيت عاملة على الشاشة خمسين عامًا.","w":["s:sig-huda-1","s:sig-huda-2",]},
{"id":"soadmohamed","ar":"سعاد محمد","en":"Soad Mohamed","y":"١٩٢٦ – ٢٠١١","k":"sing","r":["sing"],"t":"مطربة مصرية وُلدت في بيروت ونشأت بين مصر والشام، غنّت للوطن والعاطفة في الإذاعة.","w":["s:sig-soadmohamed-1","s:sig-soadmohamed-2","s:sig-soadmohamed-3","s:sig-soadmohamed-4","s:sig-soadmohamed-5","s:sig-soadmohamed-6",]},
{"id":"mekawy","ar":"سيد مكاوي","en":"Sayed Mekawy","y":"١٩٢٧ – ١٩٩٧","k":"sing","r":["sing"],"t":"ملحّن ومغنٍّ أعاد للتواشيح والأغنية الشعبية مكانتها، ولُقّب بشيخ الملحنين.","w":["s:sig-mekawy-1","s:sig-mekawy-2","s:sig-mekawy-3","s:sig-mekawy-4","s:sig-mekawy-5","s:sig-mekawy-6",]},
{"id":"najah","ar":"نجاح سلام","en":"Najah Salam","y":"١٩٣١ – ٢٠٢٣","k":"sing","r":["sing"],"t":"مطربة لبنانية صنعت اسمها في مصر، عُرفت بالأغنية الوطنية والابتهال وبصوتها الحادّ الواضح.","w":["s:sig-najah-1","s:sig-najah-2","s:sig-najah-3","s:sig-najah-4","s:sig-najah-5","s:sig-najah-6",]},
{"id":"moharam","ar":"محرم فؤاد","en":"Moharam Fouad","y":"١٩٣٤ – ٢٠٠٢","k":"sing","r":["sing"],"t":"صوت الأغنية الرومانسية في الستينيات، دخل السينما من بوابة «حسن ونعيمة» ولحّن له بليغ حمدي وفريد الأطرش.","w":["s:sig-moharam-1","s:sig-moharam-2","s:sig-moharam-3",]},
{"id":"fayza","ar":"فايزة أحمد","en":"Fayza Ahmed","y":"١٩٣٤ – ١٩٨٣","k":"sing","r":["sing"],"t":"مغنية سورية حملت الجنسية المصرية، وأدّت أغنية الستينيات العاطفية بصوت قوي وحضور مسرحي.","w":["s:sig-fayza-1","s:sig-fayza-2","s:sig-fayza-3","s:sig-fayza-4","s:sig-fayza-5","s:sig-fayza-6",]},
{"id":"nagat","ar":"نجاة الصغيرة","en":"Nagat El-Saghira","y":"مواليد ١٩٣٨","k":"sing","r":["sing"],"t":"من أرقّ أصوات الخمسينيات والستينيات، جمعت الغناء الهادئ بالتمثيل ثم اعتزلت الغناء سنوات طويلة.","w":["s:sig-nagat-1","s:sig-nagat-2","s:sig-nagat-3",]},
{"id":"kassar","ar":"علي الكسار","en":"Ali El-Kassar","y":"١٨٨٧ – ١٩٥٧","k":"act","r":["act"],"t":"من رواد الكوميديا المصرية، صاحب شخصية «عثمان عبد الباسط» التي جمعت الفكاهة الشعبية بالغناء.","w":[]},
{"id":"hussein","ar":"حسين رياض","en":"Hussein Riad","y":"١٨٩٧ – ١٩٦٥","k":"act","r":["act"],"t":"من أكثر الممثلين عملًا في تاريخ السينما المصرية، أدّى الأب والموظف والرجل البسيط في مئات الأفلام.","w":[]},
{"id":"aziza","ar":"عزيزة أمير","en":"Aziza Amir","y":"١٩٠١ – ١٩٥٢","k":"act","r":["act"],"t":"أم السينما المصرية: أنتجت «ليلى» ١٩٢٧ أول فيلم روائي مصري طويل، ومثّلت وأخرجت وكتبت.","w":[]},
{"id":"asia","ar":"آسيا داغر","en":"Assia Dagher","y":"١٩٠١ – ١٩٨٦","k":"act","r":["act"],"t":"منتجة لبنانية عملت في مصر، لُقّبت برائدة الفيلم التاريخي، وقدمت نجومًا كثرًا في الثلاثينيات.","w":[]},
{"id":"zaki","ar":"زكي رستم","en":"Zaki Rostom","y":"١٩٠٣ – ١٩٧٢","k":"act","r":["act"],"t":"ممثل مدرسة الاندماج، صاحب حضور ثقيل في أدوار الشر والأب والباشا، وأحد أهم ممثلي السينما المصرية.","w":[]},
{"id":"fatmarushdi","ar":"فاطمة رشدي","en":"Fatma Rushdi","y":"١٩٠٨ – ١٩٩٦","k":"act","r":["act"],"t":"رائدة المسرح والسينما، كوّنت فرقتها المسرحية وقدّمت أدوارًا نسائية جريئة في الثلاثينيات.","w":[]},
{"id":"bahiga","ar":"بهيجة حافظ","en":"Bahiga Hafez","y":"حوالي ١٩٠٨ – ١٩٨٣","k":"act","r":["act"],"t":"أول امرأة تؤلف موسيقى تصويرية لفيلم مصري، ومن أوائل المنتجات والمخرجات في الثلاثينيات.","w":[]},
{"id":"emad","ar":"عماد حمدي","en":"Emad Hamdy","y":"١٩٠٩ – ١٩٨٤","k":"act","r":["act"],"t":"من نجوم البطولة الرومانسية في الأربعينيات والخمسينيات، وممثل حاضر في مئات الأفلام.","w":[]},
{"id":"amina","ar":"أمينة رزق","en":"Amina Rizk","y":"١٩١٠ – ٢٠٠٣","k":"act","r":["act"],"t":"صاحبة واحدة من أطول المسيرات في السينما العربية، من أفلام ١٩٢٨ إلى التسعينيات، وأستاذة في أداء الأم.","w":[]},
{"id":"zeinat","ar":"زينات صدقي","en":"Zeinat Sedki","y":"١٩١٢ – ١٩٧٨","k":"act","r":["act"],"t":"كوميديانة الأدوار الثانية، صاحبة الوجه والنبرة التي لا تُنسى في أفلام الأربعينيات والخمسينيات.","w":[]},
{"id":"shokoko","ar":"محمود شكوكو","en":"Mahmoud Shokoko","y":"١٩١٢ – ١٩٨٥","k":"act","r":["act"],"t":"صاحب المونولوج الشعبي، صنع من نفسه شخصية النجار ابن البلد بصوته وتماثيله الصغيرة.","w":["s:sig-shokoko-1","s:sig-shokoko-2","s:sig-shokoko-3","s:sig-shokoko-4","s:sig-shokoko-5","s:sig-shokoko-6",]},
{"id":"mary","ar":"ماري كويني","en":"Mary Queeny","y":"١٩١٣ – ٢٠٠٣","k":"act","r":["act"],"t":"منتجة وممثلة لبنانية المولد، شريكة في تأسيس ستوديو جلال وأحد أعمدة صناعة السينما المصرية.","w":[]},
{"id":"mazhar","ar":"أحمد مظهر","en":"Ahmed Mazhar","y":"١٩١٧ – ٢٠٠٢","k":"act","r":["act"],"t":"فارس السينما المصرية، ضابط سابق أدّى أدوار البطولة الرجولية في الخمسينيات والستينيات.","w":[]},
{"id":"madiha","ar":"مديحة يسري","en":"Madiha Yousri","y":"حوالي ١٩١٨ – ٢٠١٨","k":"act","r":["act"],"t":"من نجمات الأربعينيات، عاشت قرنًا كاملًا وشهدت كل تحولات السينما المصرية.","w":[]},
{"id":"faridshawqi","ar":"فريد شوقي","en":"Farid Shawqi","y":"١٩٢٠ – ١٩٩٨","k":"act","r":["act"],"t":"نجم أفلام الحركة والفتوة، وكاتب ومنتج غزير الإنتاج صنع جزءًا كبيرًا من سينما الخمسينيات والستينيات الشعبية.","w":[]},
{"id":"madbouly","ar":"عبد المنعم مدبولي","en":"Abdel Moneim Madbouly","y":"١٩٢١ – ٢٠٠٦","k":"act","r":["act"],"t":"مؤسس مدرسة في الكوميديا الراقية، ومسرحي كوّن فرقًا خاصة وقدّم نجومًا كبارًا للسينما.","w":[]},
{"id":"mahmoudmorsy","ar":"محمود مرسي","en":"Mahmoud Morsi","y":"١٩٢٣ – ٢٠٠٤","k":"act","r":["act"],"t":"ممثل الأداء المحكم، خلّد شخصية عتريس في «شيء من الخوف» وهي من علامات السينما المصرية.","w":[]},
{"id":"mohandes","ar":"فؤاد المهندس","en":"Fouad El-Mohandes","y":"١٩٢٤ أو ١٩٢٧ – ٢٠٠٦","k":"act","r":["act"],"t":"أستاذ الكوميديا اللغوية، بطل مسرح القطاع الخاص في الستينيات والسبعينيات وشريك شويكار على الخشبة.","w":[]},
{"id":"shoukry","ar":"شكري سرحان","en":"Shoukry Sarhan","y":"حوالي ١٩٢٥ – ١٩٩٧","k":"act","r":["act"],"t":"ممثل الأدوار الواقعية الصغيرة، ارتبط بأفلام صلاح أبو سيف وبشخصية الفتى الذي تبتلعه المدينة.","w":[]},
{"id":"naima","ar":"نعيمة عاكف","en":"Naima Akef","y":"١٩٢٩ – ١٩٦٦","k":"act","r":["act"],"t":"أشهر راقصة استعراضية في الخمسينيات، جمعت الرقص بالأكروبات وقدّمت أفلامًا استعراضية كاملة.","w":[]},
{"id":"sanaa","ar":"سناء جميل","en":"Sanaa Gamil","y":"١٩٣٠ – ٢٠٠٢","k":"act","r":["act"],"t":"ممثلة المسرح والفصحى، من أوائل خريجات المعهد العالي للفنون المسرحية وأحد أعمدة المسرح القومي.","w":[]},
{"id":"mariam","ar":"مريم فخر الدين","en":"Mariam Fakhr Eddine","y":"١٩٣١ – ٢٠١٤","k":"act","r":["act"],"t":"لُقّبت بحسناء الشاشة، جمعت بين الأداء الرصين والأدوار الرومانسية في الخمسينيات والستينيات.","w":[]},
{"id":"magda","ar":"ماجدة","en":"Magda","y":"١٩٣١ – ٢٠٢٠","k":"act","r":["act"],"t":"من نجمات الخمسينيات، ثم منتجة قدمت أفلامًا جادة منها «العمر لحظة» و«أين عمري».","w":[]},
{"id":"samiha","ar":"سميحة أيوب","en":"Samiha Ayoub","y":"١٩٣٢ – ٢٠٢٥","k":"act","r":["act"],"t":"سيدة المسرح العربي، صاحبة أطول مسيرة تمثيل في السينما العربية، من ١٩٤٧ إلى رحيلها.","w":[]},
{"id":"lobna","ar":"لبنى عبد العزيز","en":"Lobna Abdelaziz","y":"مواليد ١٩٣٥","k":"act","r":["act"],"t":"بطلة «الوسادة الخالية» أمام عبد الحليم حافظ، اعتزلت في ذروة نجوميتها ثم عادت بعد سنوات.","w":[]},
{"id":"zubaida","ar":"زبيدة ثروت","en":"Zubaida Tharwat","y":"١٩٤٠ – ٢٠١٦","k":"act","r":["act"],"t":"من أجمل وجوه السينما المصرية في الستينيات، بدأت مع عبد الحليم حافظ في «يوم من عمري».","w":[]},
{"id":"togo","ar":"توجو مزراحي","en":"Togo Mizrahi","y":"١٩٠١ – ١٩٨٦","k":"dir","r":["dir"],"t":"من أكثر المخرجين إنتاجًا في الثلاثينيات، صاحب شخصية «شالوم» الكوميدية وأفلام الأحياء الشعبية.","w":[]},
{"id":"ahmedsalem","ar":"أحمد سالم","en":"Ahmed Salem","y":"١٩١٠ – ١٩٤٩","k":"dir","r":["dir"],"t":"أول مذيع في الإذاعة المصرية، وممثل ومنتج ومخرج شارك في تأسيس ستوديو مصر.","w":[]},
{"id":"mahmoudzulfikar","ar":"محمود ذو الفقار","en":"Mahmoud Zulfikar","y":"١٩١٤ – ١٩٧٠","k":"dir","r":["dir"],"t":"مخرج غزير الإنتاج في الأربعينيات والخمسينيات، عمل مهندسًا ثم مثّل وأخرج وأنتج أكثر من مئة فيلم.","w":[]},
{"id":"qasabgi","ar":"محمد القصبجي","en":"Mohamed El-Qasabgi","y":"١٨٩٢ – ١٩٦٦","k":"comp","r":["comp"],"t":"زعيم التجديد في الموسيقى الشرقية، وأستاذ العود، وصاحب أهم أعمال أم كلثوم وأسمهان.","w":[]},
{"id":"zakaria","ar":"زكريا أحمد","en":"Zakaria Ahmed","y":"١٨٩٦ – ١٩٦١","k":"comp","r":["comp"],"t":"ملحّن الأزجال والقصائد، نقل ألوان الطرب البلدي إلى الإذاعة والسينما ووصل بها إلى أم كلثوم.","w":[]},
{"id":"aliismail","ar":"علي إسماعيل","en":"Ali Ismail","y":"١٩٢٢ – ١٩٧٤","k":"comp","r":["comp"],"t":"صاحب الموسيقى التصويرية لأكثر من ٣٥٠ فيلمًا، وأحد من نقلوا التوزيع الموسيقي إلى السينما المصرية.","w":[]},
{"id":"monir","ar":"منير مراد","en":"Monir Morad","y":"١٩٢٢ – ١٩٨١","k":"comp","r":["comp"],"t":"ملحّن الأغنية الخفيفة والاستعراضية، شقيق ليلى مراد، وصاحب أشهر الثنائيات الغنائية في السينما.","w":[]},
{"id":"tawil","ar":"كمال الطويل","en":"Kamal El-Tawil","y":"حوالي ١٩٢٣ – ٢٠٠٣","k":"comp","r":["comp"],"t":"من ملحني عبد الحليم حافظ الأساسيين، وآخر من بقي من ملحني أم كلثوم.","w":[]},
{"id":"bayram","ar":"بيرم التونسي","en":"Bayram El-Tunsi","y":"١٨٩٣ – ١٩٦١","k":"lyr","r":["lyr"],"t":"شاعر العامية المصرية الكبير، كتب للأزجال والمسرح ولأم كلثوم أعمالًا ما زالت تُغنّى.","w":[]},
{"id":"badie","ar":"بديع خيري","en":"Badi Khayri","y":"١٨٩٣ – ١٩٦٦","k":"lyr","r":["lyr"],"t":"أول من كتب للسينما المصرية، وشريك نجيب الريحاني في أشهر مسرحياته الغنائية.","w":[]},
{"id":"jahin","ar":"صلاح جاهين","en":"Salah Jahin","y":"١٩٣٠ – ١٩٨٦","k":"lyr","r":["lyr"],"t":"شاعر ورسام كاريكاتير، كتب للأغنية الوطنية والمسرح الغنائي وأدخل الرباعية العامية إلى الشعر المصري.","w":[]},
{"id":"shwikar","ar":"شويكار","en":"Shwikar","y":"١٩٣٨ – ٢٠٢٠","k":"act","r":["act"],"t":"ممثلة مصرية برعت في الكوميديا على المسرح، وشكّلت مع فؤاد المهندس ثنائيًا من أشهر ثنائيات المسرح والسينما.","w":[]},
];
const baseF=[{"id":"wardaabyad","ar":"الوردة البيضاء","en":"The White Rose","y":1933,"d":"محمد كريم","c":"محمد عبد الوهاب"},{"id":"wedad","ar":"وداد","en":"Weddad","y":1936,"d":"فريتز كرامب","c":"أم كلثوم"},{"id":"intisar","ar":"انتصار الشباب","en":"Intisar al-Shabab","y":1941,"d":"أحمد بدرخان","c":"فريد الأطرش،أسمهان"},{"id":"salama","ar":"سلامة","en":"Salama","y":1945,"d":"توجو مزراحي","c":"أم كلثوم"},{"id":"ghazl","ar":"غزل البنات","en":"Ghazl al-Banat","y":1949,"d":"أنور وجدي","c":"ليلى مراد،نجيب الريحاني،يوسف وهبي،أنور وجدي"},{"id":"afrita","ar":"عفريتة هانم","en":"Afrita Hanem","y":1949,"d":"نيازي مصطفى","c":"فريد الأطرش،سامية جمال"},{"id":"sira","ar":"صراع في الوادي","en":"Struggle in the Valley","y":1954,"d":"يوسف شاهين","c":"فاتن حمامة،عمر الشريف"},{"id":"ismailg","ar":"إسماعيل ياسين في الجيش","en":"Ismail Yassin in the Army","y":1955,"d":"فطين عبد الوهاب","c":"إسماعيل ياسين"},{"id":"lahn","ar":"لحن الوفاء","en":"Lahn al-Wafa","y":1955,"d":"أحمد بدرخان","c":"عبد الحليم حافظ،شادية"},{"id":"shabab","ar":"شباب امرأة","en":"A Woman’s Youth","y":1956,"d":"صلاح أبو سيف","c":"شادية،تحية كاريوكا"},{"id":"bab","ar":"باب الحديد","en":"Cairo Station","y":1958,"d":"يوسف شاهين","c":"هند رستم"},{"id":"bayn","ar":"بين الأطلال","en":"Among the Ruins","y":1959,"d":"عز الدين ذو الفقار","c":"فاتن حمامة،رشدي أباظة"},{"id":"doaa","ar":"دعاء الكروان","en":"The Nightingale's Prayer","y":1959,"d":"هنري بركات","c":"فاتن حمامة"},{"id":"zawja","ar":"الزوجة الثانية","en":"The Second Wife","y":1967,"d":"صلاح أبو سيف","c":"شادية،سعاد حسني"},{"id":"abi","ar":"أبي فوق الشجرة","en":"My Father Is Up the Tree","y":1969,"d":"حسين كمال","c":"عبد الحليم حافظ،نادية لطفي"},{"id":"mummy","ar":"المومياء","en":"The Night of Counting the Years","y":1969,"d":"شادي عبد السلام","c":"نادية لطفي"},{"id":"ard","ar":"الأرض","en":"The Land","y":1970,"d":"يوسف شاهين","c":"محمود المليجي"},{"id":"zoza","ar":"خلي بالك من زوزو","en":"Take Care of Zouzou","y":1972,"d":"حسن الإمام","c":"سعاد حسني"},{"id":"karnak","ar":"الكرنك","en":"Karnak","y":1975,"d":"علي بدرخان","c":"سعاد حسني"}];
const baseS=[{"id":"rubaiyat","ar":"رباعيات الخيام","en":"Rubaiyat al-Khayyam","y":1950,"l":"أحمد رامي","c":"رياض السنباطي","s":"أم كلثوم"},{"id":"enta","ar":"أنت عمري","en":"Enta Omri","y":1964,"l":"أحمد شفيق كامل","c":"محمد عبد الوهاب","s":"أم كلثوم"},{"id":"atlal","ar":"الأطلال","en":"Al-Atlal","y":1966,"l":"إبراهيم ناجي","c":"رياض السنباطي","s":"أم كلثوم"},{"id":"alf","ar":"ألف ليلة وليلة","en":"Alf Leila wa Leila","y":1969,"l":"مرسي جميل عزيز","c":"بليغ حمدي","s":"أم كلثوم"},{"id":"qariat","ar":"قارئة الفنجان","en":"Qariat al-Fingan","y":1976,"l":"نزار قباني","c":"محمد الموجي","s":"عبد الحليم حافظ"},{"id":"sig-shadia-2","ar":"مصر اليوم في عيد","en":"","y":null,"l":"","c":"","s":"شادية","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/شادية"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-shadia-3","ar":"ادخلوها آمنين","en":"","y":null,"l":"","c":"","s":"شادية","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/شادية"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-shadia-5","ar":"وحياة عنيك","en":"","y":null,"l":"","c":"","s":"شادية","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/شادية"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fawzi-1","ar":"حبيبي وعينيه","en":"","y":null,"l":"","c":"","s":"محمد فوزي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمد_فوزي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fawzi-2","ar":"شحات الغرام","en":"","y":null,"l":"","c":"","s":"محمد فوزي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمد_فوزي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fawzi-3","ar":"تملي في قلبي","en":"","y":null,"l":"","c":"","s":"محمد فوزي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمد_فوزي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fawzi-4","ar":"وحشونا الحبايب","en":"","y":null,"l":"","c":"","s":"محمد فوزي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمد_فوزي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fawzi-5","ar":"ماما زمانها جاية","en":"","y":null,"l":"","c":"","s":"محمد فوزي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمد_فوزي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fawzi-6","ar":"بلدي أحببتك يا بلدي","en":"","y":null,"l":"","c":"","s":"محمد فوزي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمد_فوزي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fayza-1","ar":"أحبه كثيرًا","en":"","y":null,"l":"","c":"","s":"فايزة أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فايزة_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fayza-2","ar":"أنا قلبي إليك ميال","en":"","y":1959,"l":"","c":"","s":"فايزة أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فايزة_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fayza-3","ar":"فينك وفيني","en":"","y":null,"l":"","c":"","s":"فايزة أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فايزة_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fayza-4","ar":"ست الحبايب","en":"","y":1959,"l":"","c":"","s":"فايزة أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فايزة_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fayza-5","ar":"يا بو الحبايب","en":"","y":null,"l":"","c":"","s":"فايزة أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فايزة_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fayza-6","ar":"يا غالي عليا","en":"","y":null,"l":"","c":"","s":"فايزة أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فايزة_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-imam-1","ar":"الحمد لله","en":"","y":null,"l":"","c":"","s":"الشيخ إمام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/الشيخ_إمام"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-imam-2","ar":"بقرة حاحا","en":"","y":null,"l":"","c":"","s":"الشيخ إمام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/الشيخ_إمام"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-imam-3","ar":"شرفت يا نكسون بابا","en":"","y":null,"l":"","c":"","s":"الشيخ إمام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/الشيخ_إمام"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-imam-4","ar":"صباح الخير على الورد","en":"","y":null,"l":"","c":"","s":"الشيخ إمام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/الشيخ_إمام"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-imam-5","ar":"يا خواجه يا ويكا","en":"","y":null,"l":"","c":"","s":"الشيخ إمام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/الشيخ_إمام"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-imam-6","ar":"مصر يمه يا بهية","en":"","y":null,"l":"","c":"","s":"الشيخ إمام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/الشيخ_إمام"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mekawy-1","ar":"الأرض بتتكلم عربي","en":"","y":null,"l":"","c":"","s":"سيد مكاوي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سيد_مكاوي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mekawy-2","ar":"اسأل مرة عليّا","en":"","y":null,"l":"","c":"","s":"سيد مكاوي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سيد_مكاوي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mekawy-3","ar":"مبروك عليك يا معجباني","en":"","y":null,"l":"","c":"","s":"سيد مكاوي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سيد_مكاوي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mekawy-4","ar":"إتوصى بيا","en":"","y":null,"l":"","c":"","s":"سيد مكاوي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سيد_مكاوي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mekawy-5","ar":"قلت لأبوكي عليكي","en":"","y":null,"l":"","c":"","s":"سيد مكاوي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سيد_مكاوي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mekawy-6","ar":"كل مرة لما أواعدك","en":"","y":null,"l":"","c":"","s":"سيد مكاوي","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سيد_مكاوي"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-shokoko-1","ar":"جرحوني وقفلوا الأجازخانات","en":"","y":null,"l":"","c":"","s":"محمود شكوكو","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمود_شكوكو"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-shokoko-2","ar":"حمودة فايت يا بنت الجيران","en":"","y":null,"l":"","c":"","s":"محمود شكوكو","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمود_شكوكو"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-shokoko-3","ar":"فستان الحلوة","en":"","y":null,"l":"","c":"","s":"محمود شكوكو","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمود_شكوكو"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-shokoko-4","ar":"لعل وعسى","en":"","y":null,"l":"","c":"","s":"محمود شكوكو","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمود_شكوكو"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-shokoko-5","ar":"يا واد يا حدقة","en":"","y":null,"l":"","c":"","s":"محمود شكوكو","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمود_شكوكو"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-shokoko-6","ar":"ع الأراجوز يا سلام سلم","en":"","y":null,"l":"","c":"","s":"محمود شكوكو","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/محمود_شكوكو"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mounira-1","ar":"أسمر ملك روحي","en":"","y":null,"l":"","c":"","s":"منيرة المهدية","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/منيرة_المهدية"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mounira-2","ar":"يمامة حلوة","en":"","y":null,"l":"","c":"","s":"منيرة المهدية","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/منيرة_المهدية"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mounira-3","ar":"حبك يا سيدي","en":"","y":null,"l":"","c":"","s":"منيرة المهدية","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/منيرة_المهدية"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mounira-4","ar":"يا زهر البساتين","en":"","y":null,"l":"","c":"","s":"منيرة المهدية","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/منيرة_المهدية"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mounira-5","ar":"ما اقدريش أحب","en":"","y":null,"l":"","c":"","s":"منيرة المهدية","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/منيرة_المهدية"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-mounira-6","ar":"هويت بخاطري","en":"","y":null,"l":"","c":"","s":"منيرة المهدية","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/منيرة_المهدية"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-aidaelshaer-1","ar":"كايدة العزال","en":"","y":null,"l":"","c":"","s":"عايدة الشاعر","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/عايدة_الشاعر"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-aidaelshaer-2","ar":"أنا من يومي","en":"","y":null,"l":"","c":"","s":"عايدة الشاعر","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/عايدة_الشاعر"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-aidaelshaer-3","ar":"والطشت قالي","en":"","y":null,"l":"","c":"","s":"عايدة الشاعر","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/عايدة_الشاعر"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-aidaelshaer-4","ar":"فالح يا وله","en":"","y":null,"l":"","c":"","s":"عايدة الشاعر","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/عايدة_الشاعر"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-aidaelshaer-5","ar":"عقبال عندكم يا حبايب","en":"","y":null,"l":"","c":"","s":"عايدة الشاعر","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/عايدة_الشاعر"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-aidaelshaer-6","ar":"قمر ١٤","en":"","y":1950,"l":"","c":"","s":"عايدة الشاعر","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/عايدة_الشاعر"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fathia-1","ar":"يا حلاوة الدنيا","en":"","y":null,"l":"","c":"","s":"فتحية أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فتحية_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fathia-2","ar":"يا ليل يابو الكشاكش","en":"","y":null,"l":"","c":"","s":"فتحية أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فتحية_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fathia-3","ar":"مظلومة","en":"","y":null,"l":"","c":"","s":"فتحية أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فتحية_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fathia-4","ar":"امرك عجيب","en":"","y":null,"l":"","c":"","s":"فتحية أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فتحية_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fathia-5","ar":"يا ترى نسي ليه","en":"","y":null,"l":"","c":"","s":"فتحية أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فتحية_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-fathia-6","ar":"طلعت يا محلا نورها","en":"","y":null,"l":"","c":"","s":"فتحية أحمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/فتحية_أحمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-warda-1","ar":"في يوم وليلة","en":"","y":null,"l":"","c":"","s":"وردة","no":0,"spotifyUrl":"","previewUrl":"","sources":["http://www.3ain.net/Article/53979/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-warda-2","ar":"بودعك","en":"","y":null,"l":"","c":"","s":"وردة","no":0,"spotifyUrl":"","previewUrl":"","sources":["http://www.3ain.net/Article/53979/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-warda-3","ar":"بعمرى كله حبيتك","en":"","y":null,"l":"","c":"","s":"وردة","no":0,"spotifyUrl":"","previewUrl":"","sources":["http://www.3ain.net/Article/53979/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-halim-1","ar":"صافيني مرة","en":"","y":null,"l":"","c":"","s":"عبد الحليم حافظ","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.dostor.org/5481409"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-halim-2","ar":"على قد الشوق","en":"","y":null,"l":"","c":"","s":"عبد الحليم حافظ","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.dostor.org/5481409"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-halim-4","ar":"سواح","en":"","y":null,"l":"","c":"","s":"عبد الحليم حافظ","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.dostor.org/5481409"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-halim-6","ar":"بحلم بيك","en":"","y":null,"l":"","c":"","s":"عبد الحليم حافظ","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.dostor.org/5481409"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-wahab-1","ar":"أنا والعذاب وهواك","en":"","y":null,"l":"","c":"","s":"محمد عبد الوهاب","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://akhbarelyom.com/news/newdetails/4039130/1/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-wahab-2","ar":"يا ورد مين يشتريك","en":"","y":null,"l":"","c":"","s":"محمد عبد الوهاب","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://akhbarelyom.com/news/newdetails/4039130/1/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-wahab-3","ar":"أحبه مهما أشوف منه","en":"","y":null,"l":"","c":"","s":"محمد عبد الوهاب","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://akhbarelyom.com/news/newdetails/4039130/1/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-wahab-4","ar":"المية تروى العطشان","en":"","y":null,"l":"","c":"","s":"محمد عبد الوهاب","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://akhbarelyom.com/news/newdetails/4039130/1/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-wahab-5","ar":"اجرى اجرى","en":"","y":null,"l":"","c":"","s":"محمد عبد الوهاب","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://akhbarelyom.com/news/newdetails/4039130/1/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-wahab-6","ar":"همسة حائرة","en":"","y":null,"l":"","c":"","s":"محمد عبد الوهاب","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://akhbarelyom.com/news/newdetails/4039130/1/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-huda-1","ar":"إن كنت ناسي أفكرك","en":"","y":null,"l":"","c":"","s":"هدى سلطان","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.dostor.org/5667979"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-huda-2","ar":"يا ضاربين الودع","en":"","y":null,"l":"","c":"","s":"هدى سلطان","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.dostor.org/5667979"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-farid-1","ar":"الربيع","en":"","y":null,"l":"","c":"","s":"فريد الأطرش","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://arabmusicmagazine.org/item/1403-2023-01-02-11-16-20"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-farid-2","ar":"أول همسة","en":"","y":null,"l":"","c":"","s":"فريد الأطرش","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://arabmusicmagazine.org/item/1403-2023-01-02-11-16-20"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-farid-3","ar":"يا سلام على حبي وحبك","en":"","y":1957,"l":"","c":"","s":"فريد الأطرش","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://arabmusicmagazine.org/item/1403-2023-01-02-11-16-20"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-najah-1","ar":"الشاب الأسمر جنني","en":"","y":null,"l":"","c":"","s":"نجاح سلام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://jawak.com/نجاح-سلام-السينما-الأغاني-79718"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-najah-2","ar":"عاشقة مصر","en":"","y":null,"l":"","c":"","s":"نجاح سلام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://jawak.com/نجاح-سلام-السينما-الأغاني-79718"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-najah-3","ar":"يا أغلى اسم في الوجود","en":"","y":null,"l":"","c":"","s":"نجاح سلام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://jawak.com/نجاح-سلام-السينما-الأغاني-79718"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-najah-4","ar":"على مسرحك يا دنيا","en":"","y":null,"l":"","c":"","s":"نجاح سلام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://jawak.com/نجاح-سلام-السينما-الأغاني-79718"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-najah-5","ar":"برهوم حاكيني","en":"","y":null,"l":"","c":"","s":"نجاح سلام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://jawak.com/نجاح-سلام-السينما-الأغاني-79718"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-najah-6","ar":"ميل يا غزال","en":"","y":null,"l":"","c":"","s":"نجاح سلام","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://jawak.com/نجاح-سلام-السينما-الأغاني-79718"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-nagat-1","ar":"كلا الكلام","en":"","y":null,"l":"","c":"","s":"نجاة الصغيرة","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2017/1/3/3038273"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-nagat-2","ar":"عيون القلب","en":"","y":null,"l":"","c":"","s":"نجاة الصغيرة","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2017/1/3/3038273"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-nagat-3","ar":"ليلة من الليالي","en":"","y":null,"l":"","c":"","s":"نجاة الصغيرة","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2017/1/3/3038273"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-laila-1","ar":"أبجد هوز","en":"","y":null,"l":"","c":"","s":"ليلى مراد","no":0,"spotifyUrl":"","previewUrl":"","sources":["http://www.soutalomma.com/Article/125488"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-laila-2","ar":"أتمخطرى يا خيل","en":"","y":null,"l":"","c":"","s":"ليلى مراد","no":0,"spotifyUrl":"","previewUrl":"","sources":["http://www.soutalomma.com/Article/125488"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-laila-3","ar":"يا مسافر وناسى هواك","en":"","y":null,"l":"","c":"","s":"ليلى مراد","no":0,"spotifyUrl":"","previewUrl":"","sources":["http://www.soutalomma.com/Article/125488"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-sabah-2","ar":"عاشقة وغلبانة","en":"","y":null,"l":"","c":"","s":"صباح","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.filfan.com/news/44139"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-sabah-4","ar":"يا دلع يا دلع","en":"","y":null,"l":"","c":"","s":"صباح","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.filfan.com/news/44139"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-sabah-6","ar":"البساطة","en":"","y":null,"l":"","c":"","s":"صباح","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.filfan.com/news/44139"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-asmahan-1","ar":"أيها النائم","en":"","y":null,"l":"","c":"","s":"أسمهان","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2026/7/14/7479856"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-asmahan-2","ar":"ليالي الأنس في فيينا","en":"","y":null,"l":"","c":"","s":"أسمهان","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2026/7/14/7479856"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-asmahan-5","ar":"محلاها عيشة الفلاح","en":"","y":null,"l":"","c":"","s":"أسمهان","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2026/7/14/7479856"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-asmahan-6","ar":"غير مجدٍ في ملتي واعتقادي","en":"","y":null,"l":"","c":"","s":"أسمهان","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2026/7/14/7479856"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-karem-1","ar":"على شط بحر الهوى","en":"","y":null,"l":"","c":"","s":"كارم محمود","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.e3lam.com/277265/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-karem-2","ar":"سمره يا سمره","en":"","y":null,"l":"","c":"","s":"كارم محمود","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.e3lam.com/277265/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-karem-3","ar":"أمانة يا ليل طول","en":"","y":null,"l":"","c":"","s":"كارم محمود","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.e3lam.com/277265/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-karem-4","ar":"يا حلو ناديلي","en":"","y":null,"l":"","c":"","s":"كارم محمود","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.e3lam.com/277265/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-karem-5","ar":"مشغول عليك","en":"","y":null,"l":"","c":"","s":"كارم محمود","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.e3lam.com/277265/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-karem-6","ar":"أمجاد يا عرب أمجاد","en":"","y":null,"l":"","c":"","s":"كارم محمود","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.e3lam.com/277265/"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soadmohamed-1","ar":"قد كفاني","en":"","y":null,"l":"","c":"","s":"سعاد محمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سعاد_محمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soadmohamed-2","ar":"أوعدك","en":"","y":null,"l":"","c":"","s":"سعاد محمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سعاد_محمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soadmohamed-3","ar":"وحشتني","en":"","y":null,"l":"","c":"","s":"سعاد محمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سعاد_محمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soadmohamed-4","ar":"كم ناشد المختار ربه","en":"","y":null,"l":"","c":"","s":"سعاد محمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سعاد_محمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soadmohamed-5","ar":"يا رسول الله","en":"","y":null,"l":"","c":"","s":"سعاد محمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سعاد_محمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soadmohamed-6","ar":"يا محمد","en":"","y":null,"l":"","c":"","s":"سعاد محمد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://ar.wikipedia.org/wiki/سعاد_محمد"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-moharam-1","ar":"يا واحشني رد عليا","en":"","y":null,"l":"","c":"","s":"محرم فؤاد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2019/6/25/4302381"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-moharam-2","ar":"رمش عينه","en":"","y":null,"l":"","c":"","s":"محرم فؤاد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2019/6/25/4302381"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-moharam-3","ar":"يا حبيبي قوللي","en":"","y":null,"l":"","c":"","s":"محرم فؤاد","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2019/6/25/4302381"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soad-1","ar":"الدنيا ربيع","en":"","y":null,"l":"","c":"","s":"سعاد حسني","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2017/1/26/3072792"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soad-2","ar":"أميرة حبي أنا","en":"","y":null,"l":"","c":"","s":"سعاد حسني","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2017/1/26/3072792"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soad-3","ar":"يا واد يا تقيل","en":"","y":null,"l":"","c":"","s":"سعاد حسني","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2017/1/26/3072792"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soad-4","ar":"بمبي","en":"","y":null,"l":"","c":"","s":"سعاد حسني","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2017/1/26/3072792"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soad-5","ar":"بانو بانو","en":"","y":null,"l":"","c":"","s":"سعاد حسني","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2017/1/26/3072792"],"verified":false,"notes":"","lyrics":"","summary":""},{"id":"sig-soad-6","ar":"خلي بالك من زوزو","en":"","y":null,"l":"","c":"","s":"سعاد حسني","no":0,"spotifyUrl":"","previewUrl":"","sources":["https://www.youm7.com/story/2017/1/26/3072792"],"verified":false,"notes":"","lyrics":"","summary":""}];

const catalogSource = (artist, query, deezerId) => [
`https://music.apple.com/eg/search?term=${encodeURIComponent(`${query} ${artist}`)}`,
`https://api.deezer.com/artist/${deezerId}/top?limit=50`
];
const addedSongs=[
{id:"ahwak",ar:"أهواك",en:"Ahwak",y:null,l:"",c:"",s:"عبد الحليم حافظ",sources:catalogSource("عبد الحليم حافظ","Ahwak",210960)},
{id:"gana-el-hawa",ar:"جانا الهوى",en:"Gana El Hawa",y:null,l:"",c:"",s:"عبد الحليم حافظ",sources:catalogSource("عبد الحليم حافظ","Gana El Hawa",210960)},
{id:"ala-hasab-wedad",ar:"على حسب وداد",en:"Ala Hasab Wedad",y:null,l:"",c:"",s:"عبد الحليم حافظ",sources:catalogSource("عبد الحليم حافظ","Ala Hasab Wedad",210960)},
{id:"ya-mesafer-wahdak",ar:"يا مسافر وحدك",en:"Ya Mesafer Wahdak",y:null,l:"",c:"",s:"محمد عبد الوهاب",sources:catalogSource("محمد عبد الوهاب","Ya Mesafer Wahdak",241625)},
{id:"kol-dah-kan-leih",ar:"كل ده كان ليه",en:"Kol Dah Kan Leih",y:null,l:"",c:"",s:"محمد عبد الوهاب",sources:catalogSource("محمد عبد الوهاب","Kol Dah Kan Leih",241625)},
{id:"la-mosh-ana-ely-abky",ar:"لا مش أنا اللي أبكي",en:"La Mosh Ana Ely Abky",y:null,l:"",c:"",s:"محمد عبد الوهاب",sources:catalogSource("محمد عبد الوهاب","La Mosh Ana Ely Abky",241625)},
{id:"emta-el-zaman",ar:"امتى الزمان",en:"Emta El Zaman",y:null,l:"",c:"",s:"محمد عبد الوهاب",sources:catalogSource("محمد عبد الوهاب","Emta El Zaman",241625)},
{id:"ya-habaybi-ya-ghaybin",ar:"يا حبايبي يا غايبين",en:"Ya Habaybi Ya Ghaybin",y:null,l:"",c:"",s:"فريد الأطرش",sources:catalogSource("فريد الأطرش","Ya Habaybi Ya Ghaybin",1343888)},
{id:"wayak-wayak",ar:"وياك وياك",en:"Wayak Wayak",y:null,l:"",c:"",s:"فريد الأطرش",sources:catalogSource("فريد الأطرش","Wayak Wayak",1343888)},
{id:"hebbina-hebbina",ar:"حبينا حبينا",en:"Hebbina Hebbina",y:null,l:"",c:"",s:"فريد الأطرش",sources:catalogSource("فريد الأطرش","Hebbina Hebbina",1343888)},
{id:"kalby-we-moftaho",ar:"قلبي ومفتاحه",en:"Kalby We Moftaho",y:null,l:"",c:"",s:"فريد الأطرش",sources:catalogSource("فريد الأطرش","Kalby We Moftaho",1343888)},
{id:"alayk-salat-allah",ar:"عليك صلاة الله",en:"Alaik Salat Allah",y:null,l:"",c:"",s:"أسمهان",sources:catalogSource("أسمهان","Alaik Salat Allah",55514)},
{id:"ana-ahwa",ar:"أنا أهوى",en:"Ana Ahwa",y:null,l:"",c:"",s:"أسمهان",sources:catalogSource("أسمهان","Ana Ahwa",55514)},
{id:"ya-habibi-taala-elhaani",ar:"يا حبيبي تعالى الحقني",en:"Ya Habibi Taala Elhaani",y:null,l:"",c:"",s:"أسمهان",sources:catalogSource("أسمهان","Ya Habibi Taala Elhaani",55514)},
{id:"ya-touyour",ar:"يا طيور",en:"Ya Touyour",y:null,l:"",c:"",s:"أسمهان",sources:catalogSource("أسمهان","Ya Touyour",55514)},
{id:"otlob-enaya",ar:"اطلب عنايا",en:"Otlob Enaya",y:null,l:"",c:"",s:"ليلى مراد",sources:catalogSource("ليلى مراد","Otlob Enaya",1217881)},
{id:"malich-amal",ar:"ماليش أمل",en:"Malich Amal",y:null,l:"",c:"",s:"ليلى مراد",sources:catalogSource("ليلى مراد","Malich Amal",1217881)},
{id:"leh-khaletny-ahebak",ar:"ليه خلتني أحبك",en:"Leh Khaletny Ahebak",y:null,l:"",c:"",s:"ليلى مراد",sources:catalogSource("ليلى مراد","Leh Khaletny Ahebak",1217881)},
{id:"yalli-shaghalti-elalb",ar:"يا اللي شغلتلي القلب",en:"Yalli Shaghalti El Alb",y:null,l:"",c:"",s:"ليلى مراد",sources:catalogSource("ليلى مراد","Yalli Shaghalti El Alb",1217881)},
{id:"saat-saat",ar:"ساعات ساعات",en:"Saat Saat",y:null,l:"",c:"",s:"صباح",sources:catalogSource("صباح","Saat Saat",388925)},
{id:"zi-el-asal",ar:"زي العسل",en:"Ze El Asal",y:null,l:"",c:"",s:"صباح",sources:catalogSource("صباح","Ze El Asal",388925)},
{id:"yana-yana",ar:"يانا يانا",en:"Yana Yana",y:null,l:"",c:"",s:"صباح",sources:catalogSource("صباح","Yana Yana",388925)},
{id:"ba-habbak",ar:"ب فتحة با بحبك",en:"B Fatha Ba Bahebak",y:null,l:"",c:"",s:"صباح",sources:catalogSource("صباح","B Fatha Ba Bahebak",388925)},
{id:"batwanes-beek",ar:"بتونس بيك",en:"Batwanes Beek",y:null,l:"",c:"",s:"وردة",sources:catalogSource("وردة","Batwanes Beek",210845)},
{id:"haremt-ahebak",ar:"حرمت أحبك",en:"Haremt Ahebak",y:null,l:"",c:"",s:"وردة",sources:catalogSource("وردة","Haremt Ahebak",210845)},
{id:"ya-leil-warda",ar:"يا ليل",en:"Ya Leil",y:null,l:"",c:"",s:"وردة",sources:catalogSource("وردة","Ya Leil",210845)},
{id:"nar-el-ghera",ar:"نار الغيرة",en:"Nar El Ghera",y:null,l:"",c:"",s:"وردة",sources:catalogSource("وردة","Nar El Ghera",210845)},
{id:"wehyat-eineik",ar:"وحياة عينيك",en:"Wehyat Eineik",y:null,l:"",c:"",s:"شادية",sources:catalogSource("شادية","Wehyat Eineik",1211378)},
{id:"asmarani-el-loon",ar:"اسمراني اللون",en:"Asmarani El Loon",y:null,l:"",c:"",s:"شادية",sources:catalogSource("شادية","Asmarani El Loon",1211378)},
{id:"in-rah-menak-ya-ain",ar:"إن راح منك يا عين",en:"In Rah Menak Ya Ain",y:null,l:"",c:"",s:"شادية",sources:catalogSource("شادية","In Rah Menak Ya Ain",1211378)},
{id:"ya-habibty-ya-masr",ar:"يا حبيبتي يا مصر",en:"Ya Habebty Ya Masr",y:null,l:"",c:"",s:"شادية",sources:catalogSource("شادية","Ya Habebty Ya Masr",1211378)}
];
const addedSongWorks={
halim:["ahwak","gana-el-hawa","ala-hasab-wedad"],
wahab:["ya-mesafer-wahdak","kol-dah-kan-leih","la-mosh-ana-ely-abky","emta-el-zaman"],
farid:["ya-habaybi-ya-ghaybin","wayak-wayak","hebbina-hebbina","kalby-we-moftaho"],
asmahan:["alayk-salat-allah","ana-ahwa","ya-habibi-taala-elhaani","ya-touyour"],
laila:["otlob-enaya","malich-amal","leh-khaletny-ahebak","yalli-shaghalti-elalb"],
sabah:["saat-saat","zi-el-asal","yana-yana","ba-habbak"],
warda:["batwanes-beek","haremt-ahebak","ya-leil-warda","nar-el-ghera"],
shadia:["wehyat-eineik","asmarani-el-loon","in-rah-menak-ya-ain","ya-habibty-ya-masr"]
};
const wikipediaSource = title => `https://ar.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
const artistOverrides={
"umm":{
"no":1,"realName":"فاطمة إبراهيم السيد البلتاجي","nickname":"كوكب الشرق","birthPlace":"قرية طماي الزهايرة، مركز السنطة، محافظة الغربية","deathPlace":"القاهرة","family":"لا تتوفر معلومات موثقة تتطلب ذكر أبناء أو أحفاد؛ تزوجت حسن رفعت حسين حفناوي في ١٩٥٤ ولم ينجبا.",
"bio":[
"حين يذكر اسم أم كلثوم، لا يظهر فقط مطربة ناجحة، بل صورة طويلة من تاريخ الغناء المصري والإذاعة العربية. ارتبط صوتها بالعروض الطويلة والجمهور الذي ينتظر برنامجها الشهري في موعده، وبمكانة أصبحت فيها جزءًا من ذاكرة القاهرة والمنطقة العربية.",
"نشأت فاطمة إبراهيم السيد البلتاجي في قرية طماي الزهايرة بمحافظة الغربية، في أسرة ريفية نشطت فيها الأسرة على الغناء ضمن المناسبات الدينية والقروية. بدأت الغناء مع والدها الشيخ إبراهيم السيد، الذي علّمها الإنشاد، ثم انتقلت إلى ضواحي الدلتا مع أخيها خالد لتقديم نشاط فني متصل ومجموعة صغيرة من الأدوار. ظلت السنوات الأولى تقودها إلى القاهرة، لا بوصفها انطلاقًا فجائيًا، بل بسلسلة ترديد وحفظ وتدرّج في المقام.",
"في القاهرة دخلت بيئة الاستديو والتمثيل والنقد الفني، وتولّت العمل مع شعراء ومؤلفين بارزين. طورت أداءها بعيدًا عن نمط العروض القصيرة، فحافظت على مسار يتيح للشعر والموسيقى أن ينميا أمام المستمع. توثقت حياتها بشراكات فنية مع محمد القصبجي ومحمد عبد الوهاب وأحمد رامي، فيما مهدت إطلالاتها السينمائية الأولى خطواتها إلى جمهور واسع.",
"بلغت شهرة أم كلثوم ذروتها في حفلاتها الإذاعية الشهرية، وفي لقاءات الغناء التي وصل بثها إلى ملايين المستمعين. توافت أعمالها في أغنيات وأفلام وطلبات وطنية بارزة، ومن أشهر ما ظهر في مسارها «أنت عمري»، و«الأطلال»، و«رباعيات الخيام»، و«ألف ليلة وليلة». وقد أحيت بدورها في دراما موسيقية مبكرة مع فيلمي «وداد» و«سلامة»، فوسعت حضورها خارج الإذاعة.",
"لم تكن حياتها الرسمية هي الجانب الوحيد الذي اهتم به الرأي العام. عُرف عنها انضباطها في التحضير وحرصها على اختيار الكلمات والملحنين، وإصرارها على سلامة النطق والوقت الموسيقي. توفيت في القاهرة في ٣ فبراير ١٩٧٥، وامتد جنازها إلى حضور شعبي وصفه مؤرخو الحدث بأنه عكس المكانة التي وصلت إليها.",
"يظل إرث أم كلثوم مرتبطًا بنموذج المطربة التي تجمع بين الغناء والخطاب الإذاعي والحضور الوطني. لم تختصر أعمالها في أغنية واحدة؛ بل تركت موسوعة من التجارب الطويلة التي تتخذ النص شعلة، ومنذ وفاتها ما زالت حفلاتها وتسجيلاتها تحتل مكانًا بارزًا في الثقافة العربية."
],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D9%85_%D9%83%D9%84%D8%AB%D9%88%D9%85_(%D9%85%D8%B7%D8%B1%D8%A8%D8%A9)","https://en.wikipedia.org/wiki/Umm_Kulthum","https://www.britannica.com/biography/Umm-Kulthum"],"verified":true,"notes":"يوجد خلاف في بعض المصادر حول سنة الميلاد؛ التاريخ الأدق المتفق عليه غالبًا هو ٤ مايو ١٨٩٨، مع بقاء الاستخدام القريب للحيرة «حوالي ١٨٩٨» وفق معلومات السجل."
},
"halim":{
"no":2,"realName":"عبد الحليم علي شبانة","nickname":"العندليب الأسمر","birthPlace":"قرية الحلوات، محافظة الشرقية","deathPlace":"لندن","family":"لا تتوفر معلومات موثقة بزوجة أو أبناء؛ لم يتزوج ولم ينجب.",
"bio":[
"منح عبد الحليم حافظ اسم «العندليب الأسمر» حضورًا يتجاوز الغناء إلى الوجوه التي جمعت بين الظرافة الموسيقية والحنين الوطني. عُرف بصوت رقيق وحضور هادئ، وبقدرة على أن يجعل الأغنية الواحدة محطة في حياة المستمع.",
"ولد عبد الحليم علي شبانة في ٢١ يونيو ١٩٢٩ بقرية الحلوات بمحافظة الشرقية. نشأ في بيئة ريفية فقد فيها والدته مبكرًا، وتوفي والداه في مراحل مختلفة من طفولته، فانتقل بين الأقارب وتعلم العزف على الآلات الموسيقية قبل دخوله المعهد العربي للموسيقى. بدأ ممارسته المهنية في الغناء مع فرقة الإذاعة، ثم اختبر قدميه أمام الجمهور وسط تسجيلات وإذاعات.",
"جاء أول نجاحاته عبر الإذاعة في مطلع الخمسينيات، حين شارك في تقديم الأغاني ذات السمة العاطفية والوطنية. ساعدته موسيقاه وأفلامه على بناء جمهور واسع، وقدمته شراكات مع محمد الموجي وبليغ حمدي ومحمد عبد الوهاب ونزار قباني إلى أعمال بقيت في ذاكرة الغناء العربي.",
"من أشهر محطاته «قارئة الفنجان»، و«لحن الوفاء»، و«أبي فوق الشجرة»، و«مداح القمر»، و«أغنية على الموعاد». في السينما تنوعت أدواره بين الميلودراما والرومانسية والاجتماع، ولا سيما في «أبي فوق الشجرة» و«لحن الوفاء».",
"كان الحليم معروفًا بصياغة بعيدة عن الاستعراض الصاخب، وباهتمامه بتقليل الحركة والانتباه إلى جودة الكلمة واللحن. أنهى تعاونه مع الملحنين ومن كتبوا له مسارًا يربط الأغنية بالسرد السينمائي والإعلام الإذاعي.",
"توفي في لندن في ٣٠ مارس ١٩٧٧ عن سبعة وأربعين عامًا، بعد فترة طويلة من تدهور صحته. جاءت جنازته في القاهرة بحضور جماهيري واسع، واستمر تذكاره مرتبطًا بأغنيات مواضيعها الحب والوطن والذكريات.",
"يستمر إرثه في إعادة الاستماع إلى أغانيه ومشاهد أفلامه، وفي أثره على مطربين لاحقين اتبعوا أسلوبه في الجمع بين العاطفة والوضوح الموسيقي."
],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%AD%D9%84%D9%8A%D9%85_%D8%AD%D8%A7%D9%81%D8%B8","https://en.wikipedia.org/wiki/Abdel_Halim_Hafez"],"verified":true,"notes":"تذكر بعض السير مكانًا للدفن أو تفاصيل أسرة لا تتوفر في مصدرين موثوقين؛ ترددت في البطاقة الحالية ضمن الوقائع المعلنة فقط."
},
"farid":{
"no":4,"y":"١٩١٠ أو ١٩١٧ – ١٩٧٤","realName":"فريد فهد فرحان إسماعيل الأطرش","nickname":"ملك العود","birthPlace":"قرية المقرية قرب السويداء","deathPlace":"بيروت","family":"لا تتوفر معلومات موثقة بزوجة أو أبناء.",
"bio":[
"جمع فريد الأطرش بين العود والغناء والتمثيل، فقدم مسارًا في الأضلاع الثلاثة بدل الاكتفاء بصوت أو عزف منفردين. ظل اسمه مرتبطًا بصفاء عود إيقاعي وبأفلام موسيقية كانت تمزج الرواية بلون الألحان.",
"ولد فريد الأطرش في ١٩ أكتوبر من سنة تختلف فيها المصادر بين ١٩١٠ و١٩١٧، وقد ذكرت أسرته العامين معًا، وتتفاوت المصادر كذلك في مكان الميلاد الدقيق. انتقلت أسرته إلى مصر وهو طفل، وتأثر أسلافه وأسرته بالدراما الفنية. نشأت أسمهان كذلك في هذه الأسرة، وانطلق الأخوان في مسارات متوازية.",
"في مصر درس فريد الموسيقى وعمل على العود، وبدأ الغناء والإنتاج بتعاون مع الملحنين وممثلي السينما. ظهرت موهبته كمؤلف ومطرب وممثل، فعمل في أكثر من جانب دون فصل بينه وبين كتابة اللحن وقيادة الأداء.",
"ظهر في «انتصار الشباب»، و«عفريتة هانم»، وأعمال موسيقية أخرى، وشارك أسمهان وفرقته في السينما والغناء. جمع بين الأغنية الوطنية والعاطفية والأغنية ذات الإيقاع الساحلي، وعرفته مقطوعات غنائية وألحانًا كان العود حاضرًا فيها.",
"كان من جيله فنانون قليلون جمعوا هذه المناصب، فاعتمدت أفلامه على شخصيته كفاعل ومغنٍ ومؤلف. توفي في بيروت في ٢٦ ديسمبر ١٩٧٤.",
"يعد إرثه واحدًا من الحضور الذي دخل مع العود إلى الأغنية العربية الحديثة، وأثره موضح في تراث العازفين والمطربين الذين جمعوا أداء الإيقاع والرقصة والغناء بعده."
],"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%B1%D9%8A%D8%AF_%D8%A7%D9%84%D8%A3%D8%B7%D8%B1%D8%B4","https://en.wikipedia.org/wiki/Farid_al-Atrash"],"verified":true,"notes":"سنة الميلاد موضع خلاف بين المصادر: الأسرة ذكرت ١٩١٠ و١٩١٧، والمصادر الإنجليزية تذكر ١٩١٠. البطاقة تعرض «١٩١٠ أو ١٩١٧» وفق رواية الأسرة."
},
"asmahan":{
"no":5,"realName":"آمال فهد الأطرش","nickname":"أسمهان","birthPlace":"المحيط البحري خلال سفر الأسرة","deathPlace":"منصورة، مصر","family":"أخت فريد الأطرش؛ تزوجت الأمير حسن الأتاسي ثم أريفا الزهراوي، ولا تثبت معلومات موثقة بشأن أبناء.",
"bio":[
"اختصرت أسمهان في مسيرة قصيرة حضورًا صوتيًا نادرًا؛ قدمت أغنيات كان لها في التلحين والدخول إلى السينما أثر واضح، وماتت قبل اكتمال المحطات التي كانت تبدو أمامها.",
"ولدت آمال فهد الأطرش في ٢٥ نوفمبر ١٩١٢، ونشأت في أسرة لبنانية سورية نجحت في مصر بعد الهجرة، وكانت أسرة فريد الأطرش مركزًا في رعايتها للموسيقى والتمثيل. تعلقت بالمجتمع الفني المبكر، وتعرفت على محمد عبد الوهاب ومحمد القصبجي وداود حسني، وسمحت لها مواقفها الفنية بالدخول إلى التسجيل والإذاعة مبكرًا.",
"ظهرت في منتصف الثلاثينيات على مسرح الغناء والتسجيل، وقدمت أغنيات مثل «يا طير يا طاير» و«ليالي الأنس». جمعت بين الطابع الكلاسيكي والغناء الشمالي، وكان صوتها محوريًا في جدل النقد والفن حين كانت أم كلثوم محورًا رئيسيًا للمشهد.",
"جاءت إطلالتها على الشاشة في «انتصار الشباب» عام ١٩٤١ مع فريد الأطرش، فوضعت اسمها في تاريخ السينما الغنائية المصرية. اتسع حضورها في الراديو والأفلام، مع الحفاظ على مسارها كمطربة حرة في ألحانها واختيارها.",
"كانت حياتها الشخصية، بما في ذلك الإشاعات حول علاقاتها السياسية، مادة صحفية كثيفة، لكن المصادر الموثوقة تميز بين المعلومات والشائعات ولا تثبت أدوارًا مؤكدة كعميلة. توفيت في حادث سيارة قرب المنصورة في ١٤ يوليو ١٩٤٤.",
"يظل إرثها مرتبكًا بالإشارة إلى ضياع مسيرة قصيرة، وفيه دروس لقوة الصوت الذي أدخل مزيجًا من المدرسة العربية والإيقاع السوري واللبناني إلى القاهرة."
],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%B3%D9%85%D9%87%D8%A7%D9%86","https://en.wikipedia.org/wiki/Asmahan"],"verified":true,"notes":"هناك خلاف في المصادر حول مكان ميلادها ومرحلة انتقال الأسرة؛ السجل يذكر الميلاد على متن سفينة في المتوسط وفق المصدر الإنجليزي، ويترك تفاصيل غير موثقة خارج النبذة."
},
"laila":{
"no":6,"realName":"ليليان زاكريا موراد مرقص","nickname":"ليلى مراد","birthPlace":"القاهرة","deathPlace":"القاهرة","family":"ابنة زكي مراد وسلوى عدس؛ تزوجت أنور وجدي ومن بعده فطين عبد الوهاب، وتذكر المصادر أيضًا زواجًا بعلو فكر الصباحي.",
"bio":[
"تألق ليلى مراد في مرحلة مبكرة جعلتها واحدة من أصوات السينما الغنائية في مصر، وشكلت صورتها الفنية حوارًا بين الأغنية والتمثيل والكوميديا الرومانسية.",
"ولدت ليلى مراد باسم ليليان زاكريا موراد مرقص في القاهرة في ١٧ فبراير ١٩١٨، وترعرعت في أسرة يهودية مصرية ارتبط والدها زكي مراد بالموسيقى والترجمة. عملت في بداياتها بالغناء والتمثيل، وتركت أثرًا واضحًا في الانتقال من نجمة صوتية إلى ممثلة شابة.",
"بدأت مسيرتها السينمائية في الأربعينيات، وكان أنور وجدي أحد المخرجين والممثلين الذين قدموا لها أدوارًا بارزة. ظهرت في «غزل البنات» عام ١٩٤٩، ولاحقًا شاركت في عشرات الأفلام التي جمعت الأغنية بالرواية.",
"بجانب الغناء ارتبط اسمها بأفلام راقية ساعدت على رسم ذائقة موسيقية شعبية، وكانت أوقاتها النشطة بين ١٩٤٠ و١٩٥٥. اختارت مسارًا خاصًا بعد زواجها ونشاطها السينمائي، وانصرفت تدريجيًا عن العمل الفني.",
"تذكر السير عائلتها الفنية، ولا سيما والدها زكي مراد وشقيقها إسماعيل زاكريا، وتضعها في طليعة الفنانات اللواتي جمعن اللغة والموسيقى والتمثيل.",
"توفيت في القاهرة في ٢١ نوفمبر ١٩٩٥."
],"sources":["https://ar.wikipedia.org/wiki/%D9%84%D9%8A%D9%84%D9%89_%D9%85%D8%B1%D8%A7%D8%AF","https://en.wikipedia.org/wiki/Leila_Mourad"],"verified":true,"notes":"تظهر بعض المصادر خلافًا حول مكان الميلاد بين القاهرة والإسكندرية؛ يفضل في البطاقة الحالية الحياد إلى القاهرة مع تسجيل الخلاف في الملاحظات."
},
"sabah":{
"birthPlace":"بدادون، قضاء بعبدا، لبنان","bio":[
"بدأت جانيت جرجس فغالي، المعروفة فنيًا باسم صباح، رحلتها من لبنان إلى مسار فني عربي واسع امتد بين الغناء والسينما والمسرح. أكسبها حضورها الغنائي وشخصيتها المرحة مكانة مميزة في الأفلام المصرية منذ الأربعينيات.",
"وُلدت في بدادون بلبنان، وظهرت موهبتها الغنائية في سن مبكرة. انتقلت إلى مصر مع بداية عملها الفني، حيث ساعدتها التسجيلات والظهور السينمائي على الوصول إلى جمهور يتجاوز بلدها.",
"شاركت في أفلام غنائية ودرامية، وواصلت العمل في السينما والمسرح والتلفزيون إلى جانب تسجيل الأغاني. امتدت مسيرتها عقودًا، وأصبحت من الفنانات اللبنانيات الأكثر حضورًا في الإنتاج المصري والعربي."
],"sources":[wikipediaSource("صباح (مغنية)")],"verified":true
},
"warda":{
"k":"sing+act","r":["sing","act"],"t":"مطربة جزائرية نشأت بين باريس وبيروت، ثم صنعت في مصر مسيرة جمعت الأغنية والسينما.",
"realName":"وردة محمد فتوكي","nickname":"وردة الجزائرية","birthPlace":"باريس، فرنسا","deathPlace":"القاهرة، مصر",
"bio":[
"وُلدت وردة محمد فتوكي في باريس يوم ٢٢ يوليو ١٩٣٩، لأب جزائري من سوق أهراس وأم لبنانية. نشأت بين ثقافات عربية متعددة، وأصبح اسمها الفني «وردة الجزائرية» علامة على صلتها بالجزائر وبجمهور عربي واسع.",
"بدأت الغناء وهي صغيرة في باريس، وظهرت في برامج إذاعية قبل أن تغني في ملهى «تام تام» الذي كان يديره والدها. وبعد انتقال الأسرة إلى بيروت واصلت الغناء، وسجلت أعمالًا مبكرة وتدربت على أداء القصيدة والطرب.",
"بعد استقلال الجزائر عادت إليها، ثم توقفت عن الغناء سنوات. عادت إلى المسرح في ١٩٧٢ في احتفال استقلال الجزائر، وانتقلت بعدها إلى مصر؛ وهناك تزوجت الملحن بليغ حمدي واستأنفت مسيرتها مع كبار الملحنين.",
"جمعت وردة بين الحفلات والتسجيل والتمثيل السينمائي، وامتد نشاطها الفني عقودًا. ومن الأغنيات المرتبطة بمرحلتها المصرية «بتونس بيك» و«حرمت أحبك»، كما تعاونت مع بليغ حمدي ومحمد عبد الوهاب ورياض السنباطي."
],"sources":[wikipediaSource("وردة الجزائرية"),"https://en.wikipedia.org/wiki/Warda_Al-Jazairia"],"verified":true
},
"wahab":{
"birthPlace":"القاهرة","bio":[
"محمد عبد الوهاب مطرب وملحن وممثل مصري، جمع بين الأداء الصوتي والتأليف الموسيقي والعمل السينمائي. أثر أسلوبه في أجيال من المطربين والملحنين، وصار اسمه مرتبطًا بتحديث الموسيقى العربية.",
"بدأ الغناء على المسرح في طفولته، ثم درس العود في معهد الموسيقى العربية، وعمل في فرقة فوزي الجزايرلي. ساعدت معرفته بالموسيقى الكلاسيكية والشرقية على تطوير لحنه، كما قرّبه تعاونه مع أحمد شوقي من القصيدة المغناة.",
"عمل في الإذاعة منذ الثلاثينيات، ودخل السينما ممثلًا ومطربًا في «الوردة البيضاء» عام ١٩٣٣. واصل التلحين لأم كلثوم وعبد الحليم حافظ وليلى مراد وغيرهم، وظل حاضرًا في الحياة الموسيقية المصرية حتى وفاته."
],"sources":[wikipediaSource("محمد عبد الوهاب")],"verified":true
},
"faten":{
"birthPlace":"المنصورة، محافظة الدقهلية","bio":[
"تُعد فاتن حمامة من أبرز ممثلات السينما المصرية، وقد عُرفت باختيار أدوار تضع الشخصية النسائية في قلب الحكاية. امتدت مسيرتها من طفلة على الشاشة إلى بطولات شكلت مراحل مختلفة من تاريخ السينما.",
"وُلدت في المنصورة، وبدأت العمل في سن صغيرة؛ ظهرت في فيلم «يوم سعيد» عام ١٩٤٠ وهي طفلة. واصلت دراستها بالتوازي مع التمثيل، ثم انتقلت إلى أدوار أكبر مع نضجها الفني.",
"تدرجت بين الميلودراما والرومانسية والأعمال الاجتماعية، وتعاونت مع مخرجين وكتّاب بارزين. رسخت مكانتها في الخمسينيات والستينيات، وظلت تختار أدوارًا سينمائية وتلفزيونية حتى مراحل متأخرة من حياتها الفنية."
],"sources":[wikipediaSource("فاتن حمامة")],"verified":true
},
"shadia":{
"birthPlace":"القاهرة","bio":[
"تنقلت شادية بين الكوميديا والرومانسية والدراما، وجمعت في مسيرتها بين التمثيل والغناء. صارت من وجوه السينما المصرية المحبوبة، وقدمت شخصيات غنائية ودرامية متنوعة.",
"وُلدت فاطمة أحمد كمال شاكر في القاهرة، وبدأت مشوارها السينمائي في أواخر الأربعينيات بعد اجتياز اختبارات التمثيل. ساعدها حضورها أمام الكاميرا وصوتها على الانتقال سريعًا من الأدوار الأولى إلى البطولة.",
"قدمت أفلامًا غنائية وكوميدية واجتماعية، ووسعت حضورها عبر الأغاني التي ارتبطت بأفلامها. واصلت العمل لعقود، ثم ابتعدت عن الأضواء وكرست سنواتها الأخيرة للحياة الخاصة والعمل الخيري."
],"sources":[wikipediaSource("شادية")],"verified":true
},
"omar":{
"birthPlace":"الإسكندرية","bio":[
"بدأ عمر الشريف في السينما المصرية، ثم عبر إلى الإنتاج العالمي ليصبح أحد أشهر الممثلين العرب دوليًا. اتسمت مسيرته بالتنقل بين الدراما المصرية والأدوار في أفلام أوروبية وأمريكية.",
"وُلد ميشيل ديمتري شلهوب في الإسكندرية، ودرس الرياضيات والفيزياء في جامعة القاهرة قبل دخوله عالم التمثيل. اختاره يوسف شاهين لبطولة «صراع في الوادي» عام ١٩٥٤، وهناك التقى فاتن حمامة التي أصبحت شريكته في عدد من الأفلام.",
"فتح نجاحه في مصر الطريق إلى هوليوود، فشارك في «لورنس العرب» و«دكتور جيفاغو» ونال ترشيحًا للأوسكار وجوائز غولدن غلوب. واصل التمثيل بين الإنتاجين العربي والعالمي حتى سنواته الأخيرة."
],"sources":[wikipediaSource("عمر الشريف")],"verified":true
},
"ismail":{
"birthPlace":"السويس","bio":[
"كان إسماعيل ياسين من أشهر نجوم الكوميديا في مصر، واشتهر بأدائه الجسدي وإيقاعه السريع وشخصية سينمائية حملت اسمه. لم تقتصر مسيرته على التمثيل؛ فقد بدأ بالغناء والاسكتشات الكوميدية.",
"وُلد في السويس، وانتقل إلى القاهرة بحثًا عن فرصة فنية. عمل في الغناء المنفرد، ثم انضم إلى فرقة بديعة مصابني، حيث لفتت موهبته انتباه صناع المسرح والسينما.",
"بدأ ظهوره السينمائي في أواخر الثلاثينيات، وتدرج من الأدوار المساعدة إلى البطولة. وفي الخمسينيات حققت سلسلة أفلام تحمل اسمه نجاحًا واسعًا، إلى جانب عمله المسرحي والإذاعي."
],"sources":[wikipediaSource("إسماعيل ياسين")],"verified":true
},
"soad":{
"birthPlace":"القاهرة","bio":[
"جمعت سعاد حسني بين التمثيل والغناء والاستعراض، وقدمت شخصيات قريبة من الناس بقدرة على الانتقال بين الكوميديا والدراما. لُقبت بسندريلا الشاشة العربية.",
"وُلدت في القاهرة، وبدأت حضورها الفني عبر الإذاعة والبرامج الغنائية وهي صغيرة. اكتشفها الشاعر والكاتب عبد الرحمن الخميسي، وقدمت أول أدوارها السينمائية في «حسن ونعيمة» عام ١٩٥٩.",
"توسعت أدوارها في الستينيات والسبعينيات، فعملت مع مخرجين بارزين وقدمت أفلامًا غنائية واجتماعية وسياسية. بقيت أفلامها حاضرة في تاريخ السينما المصرية، كما عُرفت بأدائها الغنائي والاستعراضي."
],"sources":[wikipediaSource("سعاد حسني")],"verified":true
},
"hind":{
"birthPlace":"الإسكندرية","bio":[
"أصبحت هند رستم من أبرز نجمات السينما المصرية في الخمسينيات والستينيات، وتميزت بحضور قوي وأداء متنوع جمع بين الأدوار الرومانسية والشخصيات المركبة.",
"وُلدت في الإسكندرية، وبدأت الظهور في السينما بأدوار صغيرة قبل أن تلفت الانتباه بموهبتها وحضورها أمام الكاميرا. انتقلت تدريجيًا إلى أدوار البطولة مع اتساع خبرتها.",
"عملت مع عدد من كبار المخرجين والممثلين، وقدمت أدوارًا بقيت في ذاكرة الجمهور، ومنها مشاركتها في «باب الحديد». اعتزلت التمثيل في أواخر السبعينيات بعد مسيرة سينمائية امتدت عقودًا."
],"sources":[wikipediaSource("هند رستم")],"verified":true
},
"nadia":{
"birthPlace":"حي عابدين، القاهرة","bio":[
"قدمت نادية لطفي مسيرة سينمائية واسعة تنقلت فيها بين الدراما الاجتماعية والرومانسية والأدوار الجادة. عُرفت بحضورها الهادئ وقدرتها على أداء شخصيات مختلفة.",
"وُلدت في حي عابدين بالقاهرة باسم بولا محمد مصطفى شفيق، واتخذت اسمها الفني «نادية لطفي» قبل انطلاقتها السينمائية. بدأت الظهور في نهاية الخمسينيات، ثم رسخت مكانتها بين نجمات الستينيات.",
"شاركت في أفلام مع مخرجين وممثلين بارزين، ومنها «أبي فوق الشجرة» و«المومياء». واصلت العمل السينمائي حتى الثمانينيات، ثم عُرفت لاحقًا بمواقفها الإنسانية ومساندتها للفنانين."
],"sources":[wikipediaSource("نادية لطفي")],"verified":true
},
"tahia":{
"birthPlace":"الإسماعيلية","bio":[
"جمعت تحية كاريوكا بين الرقص الشرقي والتمثيل، وانتقلت من عروض الفرق إلى أدوار سينمائية بارزة. امتدت تجربتها الفنية لعقود، وأصبحت من الوجوه المعروفة في المسرح والسينما.",
"وُلدت في الإسماعيلية، ثم انتقلت إلى القاهرة في سن مبكرة وبدأت العمل في الفرق الفنية. انضمت إلى فرقة بديعة مصابني، حيث طورت حضورها على المسرح واشتهرت باسمها الفني.",
"دخلت السينما في الأربعينيات، ووسعت أعمالها بين الكوميديا والدراما. واصلت العمل في المسرح والسينما، وشاركت في أعمال رسخت مكانتها كممثلة إلى جانب شهرتها كراقصة."
],"sources":[wikipediaSource("تحية كاريوكا")],"verified":true
},
"samia":{
"birthPlace":"بني سويف (وتختلف المصادر في تحديد البلدة)","bio":[
"اشتهرت سامية جمال راقصةً وممثلة، وأسهمت في تقديم الرقص الشرقي داخل أفلام غنائية مصرية. جمع حضورها على الشاشة بين الحركة والتمثيل، وارتبط اسمها بعدد من الأفلام الموسيقية.",
"بدأت العمل الفني في القاهرة ضمن فرقة بديعة مصابني، حيث ظهرت موهبتها في الرقص وتدرجت إلى عروض منفردة. انتقلت من المسرح إلى السينما مع ازدهار الفيلم الغنائي.",
"شاركت في أفلام عدة، وعملت مع فريد الأطرش في أعمال منها «عفريتة هانم». واصلت التمثيل والرقص حتى أواخر الستينيات، ثم ابتعدت عن النشاط الفني."
],"sources":[wikipediaSource("سامية جمال")],"verified":true,"notes":"تختلف المصادر في تحديد موضع الميلاد الدقيق؛ بعض السير تذكر قرية ونا بمحافظة بني سويف، فيما تورد بيانات أخرى محافظة أسيوط."
},
"rihani":{
"birthPlace":"حي باب الشعرية، القاهرة","bio":[
"يُعد نجيب الريحاني من رواد الكوميديا المصرية، وقد ترك أثرًا في المسرح والسينما عبر شخصية «كشكش بيه» وأعمال صاغت ملامح كوميديا اجتماعية محلية.",
"وُلد في حي باب الشعرية بالقاهرة لأسرة مصرية عراقية، وبدأ حياته العملية بعيدًا عن التمثيل قبل أن يتجه إلى المسرح. ظهرت موهبته في ابتكار الشخصيات الساخرة التي تستمد مواقفها من الحياة اليومية.",
"أسس فرقًا مسرحية وعمل ممثلًا وكاتبًا ومنتجًا، ثم انتقل إلى السينما مع تطورها. تعاون مع بديع خيري في أعمال مسرحية وسينمائية، وظل تأثيره حاضرًا في أجيال الكوميديا اللاحقة."
],"sources":[wikipediaSource("نجيب الريحاني")],"verified":true
},
"wahbi":{
"birthPlace":"الفيوم","bio":[
"كان يوسف وهبي ممثلًا ومخرجًا ومنتجًا ومؤلفًا، ومن رواد المسرح والسينما في مصر. ساعدت إدارته لفرقته المسرحية واختياراته الجريئة على نقل موضوعات جديدة إلى خشبة المسرح والشاشة.",
"وُلد في الفيوم، ودرس التمثيل في إيطاليا قبل عودته إلى مصر. أسس فرقة رمسيس المسرحية عام ١٩٢٠، وعمل على تقديم عروض منتظمة رفعت من مكانة المسرح التجاري والفني.",
"انتقل إلى السينما ممثلًا ومخرجًا ومنتجًا، وشارك في أعمال من بينها «غزل البنات». واصل العمل لعقود، وأصبح اسمه مرتبطًا بتاريخ المسرح المصري وببدايات السينما الناطقة."
],"sources":[wikipediaSource("يوسف وهبي")],"verified":true
},
"meligy":{
"birthPlace":"القاهرة","bio":[
"ترك محمود المليجي حصيلة فنية كبيرة في السينما والمسرح، واشتهر بأدوار الشر، لكنه قدم أيضًا أدوارًا إنسانية وكوميدية. جعلته مرونته من أكثر ممثلي الأدوار حضورًا في الأفلام المصرية.",
"وُلد في القاهرة، وبدأ اهتمامه بالفن عبر المسرح المدرسي والفرق المسرحية. التحق بفرقة فاطمة رشدي، فتدرج من خشبة المسرح إلى أدوار السينما.",
"شارك في مئات الأعمال على مدى عقود، وعمل مع أجيال متعددة من المخرجين والممثلين. من محطاته البارزة فيلم «الأرض» ليوسف شاهين، الذي أظهر جانبًا مختلفًا من قدرته على تجسيد الشخصيات."
],"sources":[wikipediaSource("محمود المليجي")],"verified":true
},
"rushdy":{
"birthPlace":"الزقازيق، محافظة الشرقية","bio":[
"كان رشدي أباظة من نجوم السينما المصرية في الخمسينيات والستينيات، واشتهر بأدوار البطولة والشخصيات ذات الحضور الواثق. تنوعت أعماله بين الرومانسية والكوميديا والدراما.",
"وُلد في أسرة متعددة الثقافات، وتلقى تعليمه في القاهرة قبل دخوله السينما. بدأ بأدوار صغيرة في أواخر الأربعينيات، ثم انتقل تدريجيًا إلى أدوار البطولة مع اتساع خبرته.",
"شارك في عدد كبير من الأفلام مع مخرجين وممثلين بارزين، وظل يعمل حتى سنواته الأخيرة. وتُظهر أعمال مثل «بين الأطلال» جانبًا من حضوره في الدراما الرومانسية."
],"sources":[wikipediaSource("رشدي أباظة")],"verified":true,"notes":"تورد بعض المراجع أماكن ميلاد مختلفة؛ تعرض هذه البطاقة الزقازيق كما في بيانات ويكيميديا، وينبغي مراجعتها مقابل السيرة الأصلية قبل اعتمادها نهائيًا."
},
"zulfikar":{
"birthPlace":"المحلة الكبرى، محافظة الغربية","bio":[
"جمع صلاح ذو الفقار بين عمله ضابطًا في الشرطة ومسيرته ممثلًا ومنتجًا. تنوعت أدواره بين الكوميديا والرومانسية والدراما، وشارك في أعمال سينمائية بارزة على امتداد عقود.",
"وُلد في المحلة الكبرى، وتخرج في كلية الشرطة وعمل ضابطًا قبل أن يدخل التمثيل في منتصف الخمسينيات. بدأ مشواره السينمائي بأدوار لفتت الانتباه، ثم انتقل إلى البطولة والإنتاج.",
"استمر في الجمع بين الإنتاج والتمثيل، وقدم أعمالًا مع مخرجين كبار. اختيرت مجموعة من أفلامه ضمن قوائم أفضل الأفلام المصرية، وظل حاضرًا في السينما والمسرح والتلفزيون حتى وفاته."
],"sources":[wikipediaSource("صلاح ذو الفقار")],"verified":true
},
"wagdi":{
"birthPlace":"القاهرة","bio":[
"كان أنور وجدي ممثلًا ومخرجًا ومنتجًا وكاتبًا، وصنع لنفسه مكانة بين نجوم السينما المصرية في الأربعينيات والخمسينيات. جمع في أفلامه بين البطولة والإنتاج والإخراج.",
"وُلد في القاهرة، وبدأ طريقه على خشبة المسرح ضمن فرق فنية، منها فرقة رمسيس. انتقل إلى السينما في بداياتها الناطقة، وتدرج من أدوار صغيرة إلى البطولة.",
"أنشأ مشروعات إنتاجية وأخرج وكتب عددًا من أفلامه، كما قدم ليلى مراد في أعمال ناجحة. من أفلامه «غزل البنات» و«ليلى بنت الفقراء»، واستمر نشاطه حتى وفاته عام ١٩٥٥."
],"sources":[wikipediaSource("أنور وجدي")],"verified":true
},
"mounira":{
"bio":[
"بدأت منيرة المهدية في مقاهي الإسكندرية ثم انتقلت إلى القاهرة، حيث كوّنت فرقة مسرحية غنائية وقدمت أعمالًا جمعت الطرب بالتمثيل. كانت أول امرأة تصعد إلى المسرح علنًا، وأول من سجّل صوتها على أسطوانة في مصر. عاشت حتى ١٩٦٥، فرأت بأعينها الزمن الذي صنعت أول أبجديته."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D9%86%D9%8A%D8%B1%D8%A9_%D8%A7%D9%84%D9%85%D9%87%D8%AF%D9%8A%D8%A9","https://www.wikidata.org/wiki/Q2749835"],
"verified":true
},
"fathia":{
"bio":[
"وُلدت فتحية أحمد في حي الخرنفش بالقاهرة، وتعلّمت الغناء في زمن كانت فيه المطربة تُقيَّم بعدد الأدوار الطويلة التي تحفظها. عملت في الإذاعة المصرية منذ افتتاحها، وغنت القصيدة والموشح والدور، ومثّلت في أفلام قليلة. بقيت صورتها مرتبطة بصوت الجيل الذي سبق أم كلثوم ومحمد عبد الوهاب."],
"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%AA%D8%AD%D9%8A%D8%A9_%D8%A3%D8%AD%D9%85%D8%AF","https://www.wikidata.org/wiki/Q11001656"],
"verified":true
},
"fawzi":{
"bio":[
"جاء محمد فوزي إلى القاهرة من طنطا بصوت خفيف ووجه ضاحك، فوجد مكانه في السينما الغنائية التي كانت تتشكل في الأربعينيات. لحّن لنفسه ولغيره، ثم أسس شركة إنتاج قدّمت أفلامًا غنائية وأطلقت أصواتًا جديدة. بقي في ذاكرة الجمهور بصوته المرح وبأغانيه التي تُغنّى في الأفراح، لا بمواويل الحزن."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D9%81%D9%88%D8%B2%D9%8A","https://www.wikidata.org/wiki/Q3056474"],
"verified":true
},
"imam":{
"bio":[
"بدأ الشيخ إمام قارئًا ومنشدًا في الأرياف قبل أن ينتقل إلى القاهرة، حيث التقى أحمد فؤاد نجم فصنعا معًا أغنية العامية المصرية ذات المعنى المباشر. غنّى للفقراء والمسجونين والمهمّشين، ولحّن قصائد لشعراء آخرين. أغانيه انتشرت بالتسجيلات المتداولة أكثر مما انتشرت بالإذاعة، وبقيت تُغنّى بعد رحيله."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE_%D8%A5%D9%85%D8%A7%D9%85","https://www.wikidata.org/wiki/Q305063"],
"verified":true
},
"karem":{
"bio":[
"بدأ كارم محمود من الإذاعة في أربعينيات القرن الماضي، ثم صار واحدًا من الأصوات التي رافقت المستمع المصري في الصباح والمساء. غنّى للعاطفة الهادئة وللأغنية الوطنية، ولحّن لعدد من المطربين إلى جانب أدائه. ظل حضوره في الحفلات والإذاعة ثابتًا حين تغيّرت أذواق الجمهور في الستينيات."],
"sources":["https://ar.wikipedia.org/wiki/%D9%83%D8%A7%D8%B1%D9%85_%D9%85%D8%AD%D9%85%D9%88%D8%AF","https://www.wikidata.org/wiki/Q4115892"],
"verified":true
},
"huda":{
"bio":[
"بدأت هدى سلطان مطربة في الأربعينيات، ثم وجدت في التمثيل مساحة أوسع لموهبتها. أدّت أدوار الأم والمرأة القوية في السينما، ثم في المسلسلات التلفزيونية التي منحتها جمهورًا جديدًا في الثمانينيات والتسعينيات. مسيرتها الطويلة تعكس انتقال الفنان المصري من زمن الإذاعة إلى زمن الشاشة الصغيرة."],
"sources":["https://ar.wikipedia.org/wiki/%D9%87%D8%AF%D9%89_%D8%B3%D9%84%D8%B7%D8%A7%D9%86","https://www.wikidata.org/wiki/Q12249859"],
"verified":true
},
"soadmohamed":{
"bio":[
"انطلقت سعاد محمد من الغناء الإذاعي في أربعينيات القرن الماضي، وحملت إلى مصر نبرة شامية خفيفة. غنّت للعاطفة وللأغنية الوطنية، وشاركت في أفلام قليلة، ثم تراجع حضورها مع تغيّر خرائط الغناء في الستينيات. بقيت تسجيلاتها شاهدًا على زمن كانت فيه الإذاعة تصنع المطربين."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D8%B9%D8%A7%D8%AF_%D9%85%D8%AD%D9%85%D8%AF","https://www.wikidata.org/wiki/Q10961198"],
"verified":true
},
"mekawy":{
"bio":[
"نشأ سيد مكاوي في بيئة إنشاد ديني، فحمل إلى الأغنية المصرية نَفَس التواشيح والصيغ الشعبية. لحّن لعدد من المطربين، وقدم بصوته ألوانًا من المديح والأغنية الشعبية، وارتبط اسمه ببرامج الإذاعة في رمضان. أعماله جعلت الأغنية الشعبية المصرية تُقرأ بوصفها امتدادًا لتراث الإنشاد لا نقيضًا له."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%8A%D8%AF_%D9%85%D9%83%D8%A7%D9%88%D9%8A","https://www.wikidata.org/wiki/Q3474723"],
"verified":true
},
"najah":{
"bio":[
"جاءت نجاح سلام من بيروت إلى القاهرة في أربعينيات القرن الماضي، فوجدت في الإذاعة والسينما مكانًا لصوتها. غنّت للوطن وللمناسبات الدينية، وشاركت في أفلام غنائية، وظلت تعمل بين لبنان ومصر سنوات طويلة. عمرها المديد جعلها آخر من بقي من جيل المطربات الذي ربط بين المشرق العربي والقاهرة."],
"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%AC%D8%A7%D8%AD_%D8%B3%D9%84%D8%A7%D9%85","https://www.wikidata.org/wiki/Q12247985"],
"verified":true
},
"moharam":{
"bio":[
"قدمه هنري بركات في «حسن ونعيمة» أمام سعاد حسني، فدخل محرم فؤاد السينما من أوسع أبوابها. غنّى للحب الخاسر بصوت رجولي دافئ، ولحّن لنفسه بعد أن لحّن له كبار الملحنين، وعمل في السينما اللبنانية سنوات ثم عاد. بقي صوته مرتبطًا بأغاني الشجن التي لا تحتاج إلى استعراض."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D8%B1%D9%85_%D9%81%D8%A4%D8%A7%D8%AF","https://www.wikidata.org/wiki/Q28736675"],
"verified":true
},
"fayza":{
"bio":[
"وُلدت فايزة أحمد في دمشق وانتقلت إلى القاهرة حيث صنعت اسمها. حملت الجنسية المصرية وأدّت أغانيها على المسرح والإذاعة بصوت ممتلئ، وتعاملت مع ملحنين كتبوا لها ألوانًا من الطرب والعاطفة. رحلت في منتصف العمر، فبقي من مسيرتها عدد محدود من التسجيلات يحفظ لها مكانها بين أصوات جيلها."],
"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%A7%D9%8A%D8%B2%D8%A9_%D8%A3%D8%AD%D9%85%D8%AF","https://www.wikidata.org/wiki/Q1827299"],
"verified":true
},
"nagat":{
"bio":[
"بدأت نجاة الصغيرة طفلة في أفلام الأربعينيات، ثم كبر صوتها وصارت مطربة كاملة في الخمسينيات. غنّت للعاطفة الرقيقة، وتعاونت مع ملحنين جدد في الستينيات، ومثّلت في عدد من الأفلام قبل أن تبتعد. اعتزالها المبكر جعل كل تسجيل لها يُسمع كأنه وثيقة من زمن الغناء الهادئ."],
"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%AC%D8%A7%D8%A9_%D8%A7%D9%84%D8%B5%D8%BA%D9%8A%D8%B1%D8%A9","https://www.wikidata.org/wiki/Q3335288"],
"verified":true,
"notes":"على قيد الحياة؛ البطاقة تعرض سنة الميلاد وحدها."
},
"kassar":{
"bio":[
"بدأ علي الكسار من مهنة السروجي ثم دخل المسرح في فرق الأحياء الشعبية، وبنى شخصية «عثمان عبد الباسط» النوبية التي أحبها الجمهور. قدّم أوبريتات كوميدية غنائية، ثم انتقل إلى السينما في الثلاثينيات بأفلام حفظت له مكانته. حين تغيّر طعم الكوميديا في الخمسينيات، تراجع حضوره ورحل قليلًا بعد ذلك."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D9%84%D9%8A_%D8%A7%D9%84%D9%83%D8%B3%D8%A7%D8%B1","https://www.wikidata.org/wiki/Q8314523"],
"verified":true
},
"hussein":{
"bio":[
"بدأ حسين رياض من المسرح في فرق الأحياء والفرق الكوميدية في العشرينيات، ثم صار وجهًا مألوفًا في السينما المصرية منذ الثلاثينيات. أدّى أدوار الأب الحكيم والموظف المطحون والجار الطيب، وظهر في مئات الأفلام والمسرحيات والإذاعة. لم يكن نجم شباك، لكن الأفلام بدونه كانت تبدو ناقصة."],
"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%8A%D9%86_%D8%B1%D9%8A%D8%A7%D8%B6","https://www.wikidata.org/wiki/Q10971874"],
"verified":true
},
"aziza":{
"bio":[
"وقفت عزيزة أمير وراء أول فيلم روائي مصري طويل، «ليلى»، الذي أنتجته عام ١٩٢٧ بمشاركة زوجها مدحت بك. لم تكن ممثلة فقط، بل منتجة ومخرجة وكاتبة في زمن كانت فيه النساء خارج غرفة الإنتاج. أفلامها التالية لم تبلغ شهرة «ليلى»، لكن اسمها بقي مربوطًا بلحظة ميلاد السينما المصرية."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%B2%D9%8A%D8%B2%D8%A9_%D8%A3%D9%85%D9%8A%D8%B1","https://www.wikidata.org/wiki/Q4118617"],
"verified":true
},
"asia":{
"bio":[
"جاءت آسيا داغر من لبنان إلى مصر مع أختها، ودخلت السينما ممثلة ثم منتجة. أنتجت أفلامًا تاريخية ودينية في الثلاثينيات بأزياء وديكورات لم تكن مألوفة، ودفعت نجومًا شباب إلى الشاشة. عملها في الإنتاج جعلها واحدة من النساء القلائل اللواتي أدرن صناعة الفيلم في مصر قبل الحرب."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A2%D8%B3%D9%8A%D8%A7_%D8%AF%D8%A7%D8%BA%D8%B1","https://www.wikidata.org/wiki/Q4119397"],
"verified":true
},
"zaki":{
"bio":[
"جاء زكي رستم من أسرة أرستقراطية، فمنحه ذلك حضورًا لا يحتاج إلى رفع صوت. أدّى أدوار الباشا والشرير المتكبر بجسده وصمته أكثر من كلامه، وعمل مع كبار المخرجين في الأربعينيات والخمسينيات. قلّ عدد أفلامه في سنواته الأخيرة، لكن مشاهده القليلة تكفي لتفسير لماذا يُذكر في مقدمة ممثلي عصره."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B2%D9%83%D9%8A_%D8%B1%D8%B3%D8%AA%D9%85","https://www.wikidata.org/wiki/Q4119548"],
"verified":true
},
"fatmarushdi":{
"bio":[
"بدأت فاطمة رشدي من المسرح مع فرقة عزيز عيد، ثم كوّنت فرقة باسمها قدّمت نصوصًا طموحة. دخلت السينما في الثلاثينيات بأدوار المرأة المستقلة، واختلفت مع المنتجين حول ما يليق بالمرأة على الشاشة. مسيرتها الطويلة جعلتها من أوائل من بنى للممثلة المصرية مكانًا خارج دور الزوجة."],
"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%A7%D8%B7%D9%85%D8%A9_%D8%B1%D8%B4%D8%AF%D9%8A","https://www.wikidata.org/wiki/Q12230174"],
"verified":true
},
"bahiga":{
"bio":[
"وُلدت بهيجة حافظ في أسرة أرستقراطية، ودرست الموسيقى في الخارج، فجاءت إلى السينما المصرية بمواصفات لم تكن مألوفة. أنتجت أفلامها وأخرجت بعضها، وكتبت موسيقاها التصويرية بنفسها. اختفت من الشاشة مبكرًا بعد خلافات إنتاجية، لكن تجربتها تظل أوسع تجربة نسائية في صناعة الفيلم قبل الحرب."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A8%D9%87%D9%8A%D8%AC%D8%A9_%D8%AD%D8%A7%D9%81%D8%B8","https://www.wikidata.org/wiki/Q11035405"],
"verified":true,
"notes":"سنة الميلاد مختلف عليها: ويكيبيديا العربية تذكر ١٩٠٨، وويكي بيانات تذكر ١٩١٢؛ كُتبت «حوالي» لهذا السبب."
},
"emad":{
"bio":[
"بدأ عماد حمدي من المسرح المدرسي ثم دخل السينما في الثلاثينيات، وصار في الأربعينيات أحد أبرز وجوه البطولة العاطفية. أدّى العاشق والزوج والأب بوجه هادئ، وعمل مع جميع استوديوهات عصره تقريبًا. مسيرته الطويلة جعلته شاهدًا على انتقال السينما المصرية من الأبيض والأسود إلى الألوان."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D9%85%D8%A7%D8%AF_%D8%AD%D9%85%D8%AF%D9%8A","https://www.wikidata.org/wiki/Q4164786"],
"verified":true
},
"amina":{
"bio":[
"بدأت أمينة رزق في السينما الصامتة وهي فتاة، وعملت أكثر من سبعين عامًا دون أن تنقطع. أدّت الأم والزوجة والخادمة والمعلمة، وكان صوتها وأداؤها المسرحي يمنحان الشخصيات الصغيرة ثقلًا. عاشت حتى التسعينيات، فربطت بين أول أفلام مصر وبين جيل الممثلين الذين تتلمذوا على مشاهدها."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D9%85%D9%8A%D9%86%D8%A9_%D8%B1%D8%B2%D9%82","https://www.wikidata.org/wiki/Q4116307"],
"verified":true
},
"zeinat":{
"bio":[
"بدأت زينات صدقي من المسرح مع فرق الأحياء، ثم صارت من أكثر الوجوه ظهورًا في السينما المصرية. أدّت الجارة والزوجة والصديقة الشرسة بصوت عالٍ وحركة سريعة، وكانت تُكمل مشهد النجم لا تسرقه. لم تنل بطولة مطلقة، لكن غيابها عن فيلم كان يُلاحَظ، وهذا مقياسها الحقيقي."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B2%D9%8A%D9%86%D8%A7%D8%AA_%D8%B5%D8%AF%D9%82%D9%8A","https://www.wikidata.org/wiki/Q10975480"],
"verified":true
},
"shokoko":{
"bio":[
"بدأ محمود شكوكو من الغناء في الأفراح والمقاهي، ثم صار نجم مونولوج في الإذاعة والمسرح. أدّى في السينما شخصية الشاب الشعبي خفيف الظل، وكان يصنع تماثيل صغيرة على هيئته. فنه بسيط في شكله، لكنه حفظ نبرة الأحياء الشعبية المصرية كما كانت تُقال لا كما تُكتب."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%B4%D9%83%D9%88%D9%83%D9%88","https://www.wikidata.org/wiki/Q10989102"],
"verified":true
},
"mary":{
"bio":[
"بدأت ماري كويني ممثلة في أفلام الثلاثينيات، ثم انتقلت إلى الإنتاج مع زوجها أحمد جلال. أسست معه ستوديو جلال الذي قدّم عشرات الأفلام وأتاح لمخرجين جدد العمل. عاشت أكثر من تسعين عامًا، فرأت السينما المصرية تولد وتزدهر وتتراجع، وكانت في كل مرحلة من موقع الصانع لا المتفرج."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%A7%D8%B1%D9%8A_%D9%83%D9%88%D9%8A%D9%86%D9%8A","https://www.wikidata.org/wiki/Q3361998"],
"verified":true
},
"mazhar":{
"bio":[
"تخرّج أحمد مظهر في الكلية الحربية مع جيل من ضباط ١٩٥٢، ثم ترك الجيش للتمثيل. منحه ذلك وقفة ولبسًا جعلا منه فارس الشاشة في أفلام التاريخ والبطولة، وعمل مع يوسف شاهين وصلاح أبو سيف وغيرهما. أدواره الجادة جعلته رمزًا لنوع من الرجولة الشاشية التي انتهت مع تغيّر السينما."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D9%85%D8%B8%D9%87%D8%B1","https://www.wikidata.org/wiki/Q4166105"],
"verified":true
},
"madiha":{
"bio":[
"بدأت مديحة يسري في الأربعينيات بعد أن اكتشفها المخرج أحمد بدرخان، وأدّت أدوار البطولة الرومانسية في أفلام كثيرة. ابتعدت عن الشاشة سنوات ثم عادت في التلفزيون، وعاشت حتى ٢٠١٨ قاربت المئة. سنواتها الطويلة جعلتها ذاكرة حيّة لجيل السينما الذي بُني في الاستوديوهات."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AF%D9%8A%D8%AD%D8%A9_%D9%8A%D8%B3%D8%B1%D9%8A","https://www.wikidata.org/wiki/Q4119544"],
"verified":true,
"notes":"سنة الميلاد مختلف عليها: ويكيبيديا العربية تذكر ١٩١٨، وويكي بيانات تذكر ١٩٢١؛ كُتبت «حوالي» لهذا السبب."
},
"faridshawqi":{
"bio":[
"بدأ فريد شوقي من المسرح ثم صار واحدًا من أكثر وجوه السينما المصرية حضورًا. كتب وأنتج مئات الأفلام، ولعب دور ابن البلد القوي الذي يدافع عن الحق، وهو النموذج الذي عُرف به في السينما العربية. عمله في الإنتاج جعله مؤثرًا في صناعة السينما نفسها، لا في التمثيل وحده."],
"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%B1%D9%8A%D8%AF_%D8%B4%D9%88%D9%82%D9%8A","https://www.wikidata.org/wiki/Q981905"],
"verified":true
},
"madbouly":{
"bio":[
"بدأ عبد المنعم مدبولي من الإذاعة والمسرح، ثم أسس فرقًا مسرحية باسمه وباسم أبنائه الفنيين. أدّى في السينما أدوار الأب الطيب والرجل البسيط، لكن أثره الأكبر في المسرح: نصوص وأداء رفعا الكوميديا فوق مستوى النكتة. تلاميذه من نجوم السبعينيات يعدّونه بداية طريقهم."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%85%D9%86%D8%B9%D9%85_%D9%85%D8%AF%D8%A8%D9%88%D9%84%D9%8A","https://www.wikidata.org/wiki/Q4164765"],
"verified":true
},
"mahmoudmorsy":{
"bio":[
"جاء محمود مرسي من المسرح، فحمل إلى الشاشة دقة في الأداء لا تُظهر جهدًا. أدّى أدوار الشر والفلاح والقاضي، وكان حضوره في «شيء من الخوف» لحسين كمال كافيًا ليجعله مرجعًا في الأداء السينمائي. عمل في التلفزيون والمسرح سنوات طويلة، وعلّم أجيالًا في معهد الفنون المسرحية."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D9%85%D8%B1%D8%B3%D9%8A","https://www.wikidata.org/wiki/Q10949171"],
"verified":true
},
"mohandes":{
"bio":[
"جاء فؤاد المهندس من المسرح الجامعي ثم من فرقة نجيب الريحاني، فبنى كوميديا تعتمد على اللغة والإيقاع لا على الإيفيه. أدّى في السينما أدوار الموظف والخال والرجل المهذب، وفي المسرح قدم أعمالًا ظلت تُعرض سنوات. برنامجه الإذاعي «كلمتين وبس» جعله صوتًا يوميًا في بيوت المصريين."],
"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%A4%D8%A7%D8%AF_%D8%A7%D9%84%D9%85%D9%87%D9%86%D8%AF%D8%B3","https://www.wikidata.org/wiki/Q330939"],
"verified":true,
"notes":"سنة الميلاد مختلف عليها: ١٩٢٤ في ويكي بيانات، و١٩٢٧ في ويكيبيديا العربية."
},
"shoukry":{
"bio":[
"قدّمه صلاح أبو سيف في «الفتوة» و«لك يوم يا ظالم»، فصار وجهًا للشباب الفقير الذي يبحث عن مكان في المدينة. أدّى ببساطة من دون استعراض، وعمل مع جيل المخرجين الواقعيين في الخمسينيات. في سنواته الأخيرة قلّ ظهوره، لكن أفلامه الأولى تُدرّس كذروة للأداء الواقعي المصري."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B4%D9%83%D8%B1%D9%8A_%D8%B3%D8%B1%D8%AD%D8%A7%D9%86","https://www.wikidata.org/wiki/Q4166448"],
"verified":true,
"notes":"سنة الميلاد مختلف عليها: ويكيبيديا العربية تذكر ١٩٢٥، وويكي بيانات تذكر ١٩٢٨؛ كُتبت «حوالي» لهذا السبب."
},
"naima":{
"bio":[
"نشأت نعيمة عاكف في سيرك عائلة والدها، فتعلّمت الأكروبات قبل الرقص. في الخمسينيات صارت نجمة أفلام استعراضية كاملة، ترقص وتمثّل وتؤدي الحركات الصعبة بنفسها. رحلت في السادسة والثلاثين بعد مرض قصير، فبقي من أفلامها القليلة صورة لزمن كان فيه الاستعراض المصري في أوجه."],
"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%B9%D9%8A%D9%85%D8%A9_%D8%B9%D8%A7%D9%83%D9%81","https://www.wikidata.org/wiki/Q3056176"],
"verified":true
},
"sanaa":{
"bio":[
"تخرّجت سناء جميل في المعهد العالي للفنون المسرحية عام ١٩٥٣، وانضمت إلى المسرح القومي حيث أدّت أدوارًا في النصوص العربية والعالمية بالفصحى. في السينما والتلفزيون أدّت أدوار الأم القاسية والمرأة الغامضة بقوة لا تُنسى. اختيارها للأدوار الصعبة جعل اسمها مرتبطًا بمسرح جاد لا بكوميديا الشباك."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%86%D8%A7%D8%A1_%D8%AC%D9%85%D9%8A%D9%84","https://www.wikidata.org/wiki/Q4165415"],
"verified":true
},
"mariam":{
"bio":[
"اكتشفها المصور عبده نصر في بداية الخمسينيات، فدخلت السينما من دون تخطيط مسبق. أدّت البنت الهادئة والزوجة المخلصة وأحيانًا المرأة القوية، وعملت مع مخرجين كبار في مصر ولبنان. ظلت تعمل في التلفزيون والسينما سنوات طويلة، وحافظت على حضورها حتى التسعينيات."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%B1%D9%8A%D9%85_%D9%81%D8%AE%D8%B1_%D8%A7%D9%84%D8%AF%D9%8A%D9%86","https://www.wikidata.org/wiki/Q3293001"],
"verified":true
},
"magda":{
"bio":[
"بدأت ماجدة الصباحي في نهاية الأربعينيات، وصارت في الخمسينيات واحدة من نجمات البطولة. في الستينيات انتقلت إلى الإنتاج وقدّمت أفلامًا تناولت قضايا المجتمع والحرب. انتقالها من أمام الكاميرا إلى غرفة الإنتاج جعلها واحدة من النساء القلائل اللواتي أدرن صناعة الفيلم في مصر بعد ثورة ١٩٥٢."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%A7%D8%AC%D8%AF%D8%A9","https://www.wikidata.org/wiki/Q3276643"],
"verified":true
},
"samiha":{
"bio":[
"بدأت سميحة أيوب في المسرح القومي في الأربعينيات، ثم جمعت بين المسرح والسينما والتلفزيون في مسيرة تجاوزت سبعين عامًا. أدّت البطولة النسائية في نصوص طموحة، وأدارت فرقًا مسرحية، وكان صوتها في الفصحى مرجعًا للأداء المسرحي. بقيت تعمل حتى سنواتها الأخيرة، فصارت شاهدًا حيًّا على تاريخ المسرح المصري كله."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%85%D9%8A%D8%AD%D8%A9_%D8%A3%D9%8A%D9%88%D8%A8","https://www.wikidata.org/wiki/Q12216853"],
"verified":true
},
"lobna":{
"bio":[
"جاءت لبنى عبد العزيز من أسرة دبلوماسية، ودخلت السينما في منتصف الخمسينيات، فقدمت مع عبد الحليم حافظ أحد أشهر أفلامه. أدّت أدوار الفتاة المتعلمة الواثقة التي لم تكن مألوفة قبلها. اعتزلت عام ١٩٦٧ وهي في أوج شهرتها، وعادت بعد سنوات إلى التلفزيون بوجه آخر ونبرة أخرى."],
"sources":["https://ar.wikipedia.org/wiki/%D9%84%D8%A8%D9%86%D9%89_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2","https://www.wikidata.org/wiki/Q4116128"],
"verified":true,
"notes":"على قيد الحياة؛ البطاقة تعرض سنة الميلاد وحدها."
},
"zubaida":{
"bio":[
"ظهرت زبيدة ثروت في نهاية الخمسينيات، ثم وقفت أمام عبد الحليم حافظ في «يوم من عمري» فصارت نجمًا. أدّت أدوار الفتاة الرقيقة والحبيبة في أفلام رومانسية كثيرة، وابتعدت عن الشاشة في السبعينيات. صورتها في تلك الأفلام ظلت مرجعًا لجمال الشاشة المصري في الستينيات."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B2%D8%A8%D9%8A%D8%AF%D8%A9_%D8%AB%D8%B1%D9%88%D8%AA","https://www.wikidata.org/wiki/Q12214289"],
"verified":true
},
"togo":{
"bio":[
"أنتج توجو مزراحي وأخرج في الثلاثينيات عشرات الأفلام، وقدّم شخصية «شالوم» التي أدّاها بنفسه ولاقت نجاحًا شعبيًا. اهتم بالحارة المصرية ومهنها ولغاتها، فأفلامه وثائق اجتماعية غير مقصودة. توقف نشاطه في الخمسينيات، وظل اسمه مرتبطًا بزمن التعدد الثقافي في السينما المصرية."],
"sources":["https://ar.wikipedia.org/wiki/%D8%AA%D9%88%D8%AC%D9%88_%D9%85%D8%B2%D8%B1%D8%A7%D8%AD%D9%8A","https://www.wikidata.org/wiki/Q5442273"],
"verified":true
},
"ahmedsalem":{
"bio":[
"كان أحمد سالم أول من قرأ نشرة أخبار في الإذاعة المصرية عام ١٩٣٦، ثم انتقل إلى السينما ممثلًا ومنتجًا ومخرجًا. شارك في تأسيس ستوديو مصر، وأخرج أفلامًا جمعت البطولة بالطيران والمغامرة. رحل في حادث طائرة وهو في التاسعة والثلاثين، فبقي اسمه في تاريخ مؤسسات الفن أكثر من تاريخ الأفلام."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%B3%D8%A7%D9%84%D9%85","https://www.wikidata.org/wiki/Q10972466"],
"verified":true
},
"mahmoudzulfikar":{
"bio":[
"تخرّج محمود ذو الفقار مهندسًا، ثم دخل السينما ممثلًا وأخرج أول أفلامه في نهاية الثلاثينيات. قدّم في الأربعينيات والخمسينيات أفلامًا رومانسية وغنائية حققت نجاحًا تجاريًا كبيرًا، وعمل مع نجمات عصره. شقيقه عز الدين ذو الفقار مخرج أيضًا، فصنعا معًا جزءًا كبيرًا من سينما تلك السنوات."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%B0%D9%88_%D8%A7%D9%84%D9%81%D9%82%D8%A7%D8%B1","https://www.wikidata.org/wiki/Q4884383"],
"verified":true
},
"qasabgi":{
"bio":[
"بدأ محمد القصبجي عازف عود في فرق المسرح الغنائي، ثم صار ملحّنًا يجرّب في المقامات والإيقاعات ما لم يجرّبه غيره. لحّن لأم كلثوم في مرحلة كاملة من مسيرتها، ولأسمهان أعمالًا ما زالت تُدرس. تجديده في المونولوج الغنائي وتوزيعه للعود غيّرا شكل الأغنية العربية قبل الحرب العالمية الثانية."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%A7%D9%84%D9%82%D8%B5%D8%A8%D8%AC%D9%8A","https://www.wikidata.org/wiki/Q4165853"],
"verified":true
},
"zakaria":{
"bio":[
"نشأ زكريا أحمد في بيئة حفظ وإنشاد، فعرف المقامات من المسجد والزجل قبل أن يدخل المسرح. لحّن لفرق المسرح الغنائي ثم لأم كلثوم ومنيرة المهدية ومحمد عبد المطلب. مزج في ألحانه بين الطرب الشعبي والفصحى، فصار جسرًا بين زمن الأزجال وزمن الأغنية الإذاعية الكبيرة."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B2%D9%83%D8%B1%D9%8A%D8%A7_%D8%A3%D8%AD%D9%85%D8%AF","https://www.wikidata.org/wiki/Q4116114"],
"verified":true
},
"aliismail":{
"bio":[
"تخرّج علي إسماعيل في معهد الموسيقى العربية، وعمل في الإذاعة ثم في السينما. وضع الموسيقى التصويرية لمئات الأفلام، وكتب ألحانًا لفرقة رضا للفنون الشعبية وللمسرح الغنائي. عمله جعل الموسيقى في الفيلم المصري عنصرًا دراميًا لا مجرد خلفية، وهو ما لم يكن مألوفًا قبل الخمسينيات."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D9%84%D9%8A_%D8%A5%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84","https://www.wikidata.org/wiki/Q150314"],
"verified":true
},
"monir":{
"bio":[
"نشأ منير مراد في أسرة فنية، فبدأ ممثلًا ثم وجد طريقه في التلحين. تخصّص في الأغنية الخفيفة والاستعراضية، ولحّن لشادية وعبد الحليم حافظ دويتوهات ظلت تُغنّى عقودًا. خفته في اللحن لم تكن سطحية: كان يعرف كيف يجعل الجملة الموسيقية تُحفظ من أول سماع."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D9%86%D9%8A%D8%B1_%D9%85%D8%B1%D8%A7%D8%AF","https://www.wikidata.org/wiki/Q4166481"],
"verified":true
},
"tawil":{
"bio":[
"جاء كمال الطويل من قرية في الدقهلية إلى القاهرة ليدرس الموسيقى، ثم صار واحدًا من ثلاثي الملحنين الذين صنعوا صوت عبد الحليم حافظ في الخمسينيات. لحّن قصائد وأغاني وطنية، وامتد عمله إلى التوزيع الموسيقي. كان آخر من بقي حيًّا من الملحنين الذين تعاملوا مع أم كلثوم."],
"sources":["https://ar.wikipedia.org/wiki/%D9%83%D9%85%D8%A7%D9%84_%D8%A7%D9%84%D8%B7%D9%88%D9%8A%D9%84","https://www.wikidata.org/wiki/Q4120272"],
"verified":true,
"notes":"سنة الميلاد مختلف عليها: ويكيبيديا العربية تذكر ١٩٢٣، وويكي بيانات تذكر ١٩٢٢؛ كُتبت «حوالي» لهذا السبب."
},
"bayram":{
"bio":[
"وُلد بيرم التونسي في الإسكندرية لأسرة تونسية، وكتب الزجل السياسي فأُبعد عن مصر سنوات. عاد ليكتب للمسرح الغنائي مع سيد درويش ثم مع أم كلثوم، فجمع بين الفكاهة الشعبية واللغة العربية السليمة. شعره الغنائي يثبت أن العامية المصرية تستطيع حمل المعنى الكبير دون أن تفقد خفتها."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A8%D9%8A%D8%B1%D9%85_%D8%A7%D9%84%D8%AA%D9%88%D9%86%D8%B3%D9%8A","https://www.wikidata.org/wiki/Q3277788"],
"verified":true
},
"badie":{
"bio":[
"بدأ بديع خيري من الزجل ثم صار كاتبًا للمسرح الغنائي، وشكّل مع نجيب الريحاني ثنائيًا قدّم مسرحيات ظلت تُعرض عقودًا. كتب للسينما منذ بدايتها الصامتة، وكتب أزجالًا وأغاني للأفلام. عمله جعل المسرح الغنائي المصري نصًا له كاتب، لا استعراضًا مرتجلًا فقط."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A8%D8%AF%D9%8A%D8%B9_%D8%AE%D9%8A%D8%B1%D9%8A","https://www.wikidata.org/wiki/Q4840927"],
"verified":true
},
"jahin":{
"bio":[
"عمل صلاح جاهين رسام كاريكاتير في «الأهرام»، وكتب شعر العامية في شكل الرباعية الذي لم يكن مألوفًا. كتب أغنيات وطنية وأوبريتات وأفلامًا، وعمل مع الملحنين في الستينيات على أعمال جمعت البساطة بالمعنى السياسي. حضوره في الثقافة المصرية تجاوز الأغنية إلى المسرح والصحافة."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B5%D9%84%D8%A7%D8%AD_%D8%AC%D8%A7%D9%87%D9%8A%D9%86","https://www.wikidata.org/wiki/Q4164775"],
"verified":true
},
"chahine":{
"bio":[
"بدأ يوسف شاهين من الإسكندرية، ودرس التمثيل في الولايات المتحدة قبل أن يخرج أول أفلامه «بابا أمين» عام ١٩٥٠. تنقّل بين الميلودراما والواقعية حتى وجد لغته الخاصة في «باب الحديد» و«الأرض»، ثم حوّل سيرته الذاتية إلى رباعية سينمائية. عُرضت أفلامه في مهرجانات العالم، وصار من أشهر أسماء السينما المصرية في الخارج."],
"sources":["https://ar.wikipedia.org/wiki/%D9%8A%D9%88%D8%B3%D9%81_%D8%B4%D8%A7%D9%87%D9%8A%D9%86","https://en.wikipedia.org/wiki/Youssef_Chahine"],
"verified":true
},
"abuseif":{
"bio":[
"لُقّب بأبي الواقعية في السينما المصرية، وأخرج نحو أربعين فيلمًا روائيًا في خمسة عقود بدأت من منتصف الأربعينيات. اقترب من الأدب المصري فحوّل بعضه إلى أفلام، والتقط تحولات المجتمع في «الفتوة» و«شباب امرأة» و«الزوجة الثانية». عُرضت أعماله في كان والبندقية، واختير عدد منها بين أفضل مئة فيلم مصري."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B5%D9%84%D8%A7%D8%AD_%D8%A3%D8%A8%D9%88_%D8%B3%D9%8A%D9%81","https://en.wikipedia.org/wiki/Salah_Abu_Seif"],
"verified":true
},
"barakat":{
"bio":[
"مخرج مصري من أصل لبناني، لُقّب بشيخ المخرجين لكثرة ما أخرج. عمل في الميلودراما والفيلم الغنائي، وقدّم أعمالًا جمعت نجمات عصره بالأدب، من بينها «دعاء الكروان» و«الحرام» و«أفواه وأرانب». امتدت مسيرته من نهاية الثلاثينيات إلى نهاية السبعينيات، وظل يعمل حتى سنواته الأخيرة."],
"sources":["https://ar.wikipedia.org/wiki/%D9%87%D9%86%D8%B1%D9%8A_%D8%A8%D8%B1%D9%83%D8%A7%D8%AA","https://en.wikipedia.org/wiki/Henry_Barakat"],
"verified":true
},
"shadi":{
"bio":[
"مخرج ومصمم سينمائي، وُلد في الإسكندرية ودرس العمارة ثم تصميم الديكور السينمائي في إنجلترا، وعمل مصممًا لديكورات وأزياء أفلام عربية قبل أن يخرج «المومياء» عام ١٩٦٩، وهو فيلمه الروائي الطويل الوحيد. تدور المومياء حول قبيلة في جبل البرشا وسرّ قبور أجدادها، وتُعد اليوم من أهم أفلام السينما المصرية وأكثرها أثرًا في الصورة."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B4%D8%A7%D8%AF%D9%8A_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85","https://en.wikipedia.org/wiki/Shadi_Abdel_Salam"],
"verified":true
},
"sunbati":{
"bio":[
"موسيقار وملحّن من فارسكور، تعلّم العود في طفولته وسار مع والده بين المدن حتى استقر في القاهرة. تخصّص في تلحين القصيدة العربية فبلغت أعماله المئات، وكان من أعمدة لحن أم كلثوم في مرحلة كاملة من مسيرتها، إلى جانب أسمهان وفتحية أحمد ووردة. يُعد من آخر كبار ملحني القصيدة في القرن العشرين."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B1%D9%8A%D8%A7%D8%B6_%D8%A7%D9%84%D8%B3%D9%86%D8%A8%D8%A7%D8%B7%D9%8A","https://en.wikipedia.org/wiki/Riad_Al_Sunbati"],
"verified":true
},
"baligh":{
"bio":[
"ملحّن مصري من الجيل الذي صنع صوت عبد الحليم حافظ في الخمسينيات والستينيات. بدأ مطربًا ثم تحوّل إلى التلحين، فوسّع تجربته إلى الموسيقى التصويرية والمسرح. لحّن لوردة الجزائرية ونجاة ونجاح سلام وغيرهم، وكتب لأم كلثوم «ألف ليلة وليلة»، وترك ألحانًا ظلت تُغنّى عقودًا بعد رحيله."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A8%D9%84%D9%8A%D8%BA_%D8%AD%D9%85%D8%AF%D9%8A","https://en.wikipedia.org/wiki/Baligh_Hamdi"],
"verified":true,
"notes":"صُحّحت سنة الميلاد من ١٩٣٢ إلى ١٩٣١ وفق ويكيبيديا العربية والإنجليزية وويكي بيانات."
},
"mougy":{
"bio":[
"يُعد محمد الموجي من أبرز المجددين في الموسيقى والغناء بعد ثورة يوليو، وله رصيد يتجاوز ألفًا وثمانمائة لحن. ارتبط اسمه بعبد الحليم حافظ في مرحلة صنعت صوت العندليب، ولحّن لكبار مطربي عصره، ومن أشهر ما لحّنه «قارئة الفنجان» لنزار قباني. جمع في ألحانه بين الأغنية العاطفية والوطنية والأغنية الخفيفة."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%A7%D9%84%D9%85%D9%88%D8%AC%D9%8A"],
"verified":true
},
"rami":{
"bio":[
"شاعر مصري جمع بين اللغة والترجمة، درس في باريس وعمل في دار الكتب ثم مستشارًا للإذاعة المصرية. كتب عشرات الأغاني لأم كلثوم في مسيرة امتدت أربعين عامًا، وترجم رباعيات الخيام التي لحّنها رياض السنباطي وغنتها أم كلثوم. لُقّب بشاعر الشباب، وكان من أوائل من ربطوا القصيدة العربية بالغناء الإذاعي."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%B1%D8%A7%D9%85%D9%8A","https://en.wikipedia.org/wiki/Ahmed_Rami_%28poet%29"],
"verified":true
},
"naji":{
"bio":[
"طبيب وشاعر مصري، نشأ في بيت مثقف، وعمل في وزارة الصحة ودرّس في معهد القلب، وكتب الشعر الرومانسي في دواوين عدة. قصيدته «الأطلال» التي غنتها أم كلثوم بلحن رياض السنباطي صارت من أشهر ما غُني بالعربية، ونقلت اسمه من دواوين الشعر إلى الإذاعة. توفي عام ١٩٥٣ قبل أن يكمل الخامسة والخمسين."],
"sources":["https://ar.wikipedia.org/wiki/%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85_%D9%86%D8%A7%D8%AC%D9%8A","https://en.wikipedia.org/wiki/Ibrahim_Nagi"],
"verified":true
},
"qabbani":{
"bio":[
"شاعر سوري من دمشق، درس الحقوق وعمل في السلك الدبلوماسي سنوات قبل أن يستقيل ويلتزم الشعر. جمع بين الغزل والقصيدة السياسية، وترجمت أعماله إلى لغات عدة. غنّى عبد الحليم حافظ من كلماته «قارئة الفنجان» بلحن محمد الموجي، فصارت من أشهر الأغاني العربية، وغنّت له نجاة وفيروز أيضًا."],
"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%B2%D8%A7%D8%B1_%D9%82%D8%A8%D8%A7%D9%86%D9%8A","https://en.wikipedia.org/wiki/Nizar_Qabbani"],
"verified":true
},
"mursi":{
"bio":[
"شاعر أغانٍ مصري من الزقازيق، بدأ كتابة العامية في الأربعينيات وارتبط اسمه بالسينما والأغنية العاطفية والوطنية. كتب لعبد الحليم حافظ ووردة وشادية، وكتب لأم كلثوم «ألف ليلة وليلة» التي لحّنها بليغ حمدي، وأسهم في الأغنية الوطنية بعد ١٩٥٢. توفي في فبراير ١٩٨٠ ودُفن في مسقط رأسه."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%B1%D8%B3%D9%8A_%D8%AC%D9%85%D9%8A%D9%84_%D8%B9%D8%B2%D9%8A%D8%B2"],
"verified":true,
"notes":"صُحّحت السنوات من حوالي ١٩١٦–١٩٩٧ إلى ١٩٢١–١٩٨٠ وفق ويكيبيديا العربية وويكي بيانات."
},
"karim":{
"bio":[
"مخرج مصري بدأ ممثلًا قبل أن يقف وراء الكاميرا، وأخرج «زينب» في نسختها الصامتة عام ١٩٣٠ ثم في نسختها الناطقة عام ١٩٥٢. ارتبط اسمه بمحمد عبد الوهاب فأخرج له الأفلام السبعة التي قام ببطولتها من «الوردة البيضاء» إلى «لست ملاكًا»، وأخرج لعبد الحليم حافظ «دليلة» عام ١٩٥٦، وهو أول فيلم مصري بالسينما سكوب."],
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D9%83%D8%B1%D9%8A%D9%85_%28%D9%85%D8%AE%D8%B1%D8%AC%29","https://en.wikipedia.org/wiki/Mohammed_Karim"],
"verified":true
},
"hassan":{
"bio":[
"مخرج مصري غزير الإنتاج، بلغ رصيده نحو مئة فيلم، وعمل في الميلودراما والفيلم الغنائي والكوميديا. قدّم في الستينيات أفلامًا غنائية حققت نجاحًا جماهيريًا كبيرًا، من بينها «خلي بالك من زوزو»، وارتبط اسمه بأغاني عصره ونجومه. اختير عدد من أفلامه في قوائم أفضل مئة فيلم مصري وأفضل مئة فيلم غنائي."],
"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%86_%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85","https://en.wikipedia.org/wiki/Hassan_el-Imam"],
"verified":true
},
"ezz":{
"bio":[
"مخرج مصري من أسرة أرستقراطية، تخرّج ضابطًا في الجيش ثم ترك الخدمة ليعمل في السينما. تخصّص في الدراما الرومانسية فصنع أفلامًا جمعت فاتن حمامة وشادية ومحمد عبد الوهاب، وأخرج «بين الأطلال» و«الرجل الثاني». توفي عام ١٩٦٣ قبل أن يكمل الرابعة والأربعين، وكان أخوه محمود ذو الفقار مخرجًا أيضًا."],
"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%B2_%D8%A7%D9%84%D8%AF%D9%8A%D9%86_%D8%B0%D9%88_%D8%A7%D9%84%D9%81%D9%82%D8%A7%D8%B1","https://en.wikipedia.org/wiki/Ezz_El-Dine_Zulficar"],
"verified":true,
"notes":"صُحّحت السنوات من ١٩١٥–١٩٦٢ إلى ١٩١٩–١٩٦٣ وفق ويكيبيديا العربية والإنجليزية وويكي بيانات."
},
"fatin":{
"bio":[
"مخرج مصري عُرف بالكوميديا، بدأ من المسرح ثم انتقل إلى السينما في الأربعينيات. صنع مع إسماعيل ياسين سلسلة من الأفلام الكوميدية التي ما زالت تُعرض، وعمل مع شادية وعبد الحليم حافظ في أفلام جمعت الضحك بالغناء. اختير عدد من أفلامه في قوائم أفضل الأفلام الكوميدية المصرية، من بينها «الزوجة ١٣» و«مراتي مدير عام»."],
"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%B7%D9%8A%D9%86_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%88%D9%87%D8%A7%D8%A8","https://en.wikipedia.org/wiki/Fatin_Abdel_Wahab"],
"verified":true
},
"niazi":{
"bio":[
"مخرج مصري من رواد الفيلم الاستعراضي، دخل السينما في الثلاثينيات وأخرج عشرات الأفلام بين الكوميديا والاستعراض والميلودراما. ارتبط اسمه بفريد الأطرش وبأفلام غنائية من بينها «عفريتة هانم»، وعمل مع كبار نجوم عصره. استمر في الإخراج سنوات بعد ذلك، وتوفي في ١٩٨٦."],
"sources":["https://ar.wikipedia.org/wiki/%D9%86%D9%8A%D8%A7%D8%B2%D9%8A_%D9%85%D8%B5%D8%B7%D9%81%D9%89","https://en.wikipedia.org/wiki/Niazi_Mostafa"],
"verified":true,
"notes":"صُحّحت السنوات من ١٩١١–١٩٦٩ إلى ١٩١٠–١٩٨٦ وفق ويكيبيديا العربية وويكي بيانات."
},
"shwikar":{
"bio":[
"وُلدت شويكار في الإسكندرية سنة ١٩٣٨، واكتُشفت في نادي سبورتنج بالمدينة، وبدأت بأدوار تراجيدية قبل أن يرى المخرج فطين عبد الوهاب ميلها إلى الكوميديا فيوجّهها إليها. عملت في السينما والمسرح من مطلع الستينيات حتى ٢٠١٢، وكان المسرح هو المكان الذي صنع اسمها.",
"تزوجت المحاسب حسن نافع وأنجبت ابنتها الوحيدة، ثم تزوجت فؤاد المهندس سنة ١٩٦٣، فصار الاثنان ثنائيًا كوميديًا يعرفه الجمهور من أفلامهما ومسرحياتهما المشتركة، واستمر الزواج حتى ١٩٨٠. رحلت في القاهرة في أغسطس ٢٠٢٠."
],
"sources":["https://ar.wikipedia.org/wiki/%D8%B4%D9%88%D9%8A%D9%83%D8%A7%D8%B1","https://www.wikidata.org/wiki/Q4165422","https://commons.wikimedia.org/wiki/File:Shwikar3.jpg","https://elcinema.com/person/1025634/"],
"verified":true
},
};

const filmographyUrls={
umm:"https://elcinema.com/person/1053248/",
halim:"https://elcinema.com/person/1092937/",
wahab:"https://elcinema.com/person/1107765/",
farid:"https://elcinema.com/person/1043017/",
asmahan:"https://elcinema.com/person/1023469/",
laila:"https://elcinema.com/person/1093668/",
sabah:"https://elcinema.com/person/1089990/",
warda:"https://elcinema.com/person/1095303/",
faten:"https://elcinema.com/person/1031529/",
shadia:"https://elcinema.com/person/1072562/",
omar:"https://elcinema.com/person/1099166/",
ismail:"https://elcinema.com/person/1073202/",
soad:"https://elcinema.com/person/1097577/",
hind:"https://elcinema.com/person/1078019/",
nadia:"https://elcinema.com/person/1030459/",
tahia:"https://elcinema.com/person/1051967/",
samia:"https://elcinema.com/person/1072547/",
rihani:"https://elcinema.com/person/1049796/",
wahbi:"https://elcinema.com/person/1039254/",
meligy:"https://elcinema.com/person/1069659/",
rushdy:"https://elcinema.com/person/1997768/",
zulfikar:"https://elcinema.com/person/1048136/",
wagdi:"https://elcinema.com/person/1042618/"
};

const addedFilms=[
{id:"almaz-abdo",ar:"ألمظ وعبده الحامولي",en:"Almaz and Abdu al-Hamuli",y:1962,d:"حلمي رفلة",c:"وردة،عادل مأمون،حسين رياض،شكري سرحان،فؤاد المهندس،حسن فايق"},
{id:"amira-al-arab",ar:"أميرة العرب",en:"Amirat Al Arab",y:1963,d:"نيازي مصطفى",c:"وردة،رشدي أباظة،محمد عوض،وداد حمدي،فؤاد المهندس،عبدالغني قمر"},
{id:"madrasa-film",ar:"مدرسة المشاغبين",en:"Madrasat El-Moshaghbeen",y:1973,d:"حسام الدين مصطفى",c:"نور الشريف،ميرفت أمين،عبد المنعم مدبولي،محمد عوض،سمير غانم،جورج سيدهم،سيد زيان،يوسف فخر الدين،محمد رضا،توفيق الدقن"}
];

const filmOverrides={
"madrasa-film":{
"summary":"فيلم كوميدي أنتج عام ١٩٧٣ من إخراج حسام الدين مصطفى، وقصته مأخوذة من الدراما البريطانية «إلى المعلم مع الحب»، لا من مسرحية علي سالم التي حملت العنوان نفسه. يقوم ببطولته نور الشريف وميرفت أمين وعبد المنعم مدبولي، ولم يلقَ نجاح المسرحية عند عرضه.",
"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AF%D8%B1%D8%B3%D8%A9_%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%BA%D8%A8%D9%8A%D9%86_(%D9%81%D9%84%D9%85)"],"verified":true,"notes":"عمل مستقل عن المسرحية: الطاقم والقصة مختلفان رغم اتحاد العنوان."
},
"almaz-abdo":{
"summary":"دراما غنائية تستلهم حكاية ألمظ وعبده الحامولي؛ تصعد ألمظ من مغنية بسيطة إلى فنانة شهيرة، ويجمعها الحب بالمطرب عبده الحامولي وسط صراع مع القصر. أدت وردة دور سكينة/ألمظ، وأخرج الفيلم حلمي رفلة عام ١٩٦٢.",
"sources":["https://elcinema.com/work/1010484/"],"verified":true
},
"amira-al-arab":{
"summary":"مغامرة غنائية تدور حول الأمير محبوب وصديقه في رحلة البحث عن عروس، قبل أن يلتقيا بالأميرة شالية. أدت وردة دور البطولة إلى جانب رشدي أباظة، وأخرج الفيلم نيازي مصطفى عام ١٩٦٣.",
"sources":["https://elcinema.com/work/1011101/"],"verified":true
},
"wardaabyad":{
"summary":"فيلم غنائي درامي من إنتاج عام ١٩٣٣، مثّل فيه محمد عبد الوهاب وأنتج العمل، وأخرجه محمد كريم. جمع الفيلم بين القصة والأغاني، وصُوّرت بعض مشاهده في باريس؛ وهو من أوائل أفلام عبد الوهاب السينمائية.",
"sources":[wikipediaSource("الوردة البيضاء (فلم)")],"verified":true
},
"wedad":{
"summary":"أول أفلام أم كلثوم، أخرجه فريتز كرامب وعُرض عام ١٩٣٦. يجمع «وداد» بين الدراما والغناء، ويُذكر بوصفه محطة مبكرة في انتقال أم كلثوم من الحفلات إلى شاشة السينما.",
"sources":[wikipediaSource("وداد (فلم)")],"verified":true
},
"intisar":{
"summary":"فيلم موسيقي قدّم فريد الأطرش وأسمهان معًا للمرة الأولى على الشاشة. وضع فريد ألحان الفيلم، ومن أشهر فقراته أوبريت «ليلة في الأندلس»، فامتزجت الحكاية بالعروض الغنائية.",
"sources":[wikipediaSource("انتصار الشباب (فلم)")],"verified":true
},
"salama":{
"summary":"فيلم غنائي عُرض عام ١٩٤٥، وقدمت فيه أم كلثوم البطولة السينمائية الخامسة لها. أخرجه توجو مزراحي، وتدور حكايته في أجواء تاريخية استُلهمت من التراث العربي.",
"sources":[wikipediaSource("سلامة (فلم)")],"verified":true
},
"ghazl":{
"c":"ليلى مراد،نجيب الريحاني،يوسف وهبي،أنور وجدي،محمد عبد الوهاب",
"summary":"كوميديا غنائية تجمع مدرسًا بسيطًا بفتاة من أسرة ثرية، وتستثمر الفوارق الاجتماعية في مواقف ساخرة وأغنيات. أخرج أنور وجدي الفيلم وشارك في بطولته، إلى جانب ليلى مراد ونجيب الريحاني ويوسف وهبي ومحمد عبد الوهاب.",
"sources":[wikipediaSource("غزل البنات (فلم)")],"verified":true
},
"afrita":{
"c":"فريد الأطرش،سامية جمال،إسماعيل ياسين",
"summary":"كوميديا موسيقية تمزج الرومانسية بالفانتازيا، ويقود فريد الأطرش وسامية جمال الحكاية عبر الغناء والرقص. يشارك إسماعيل ياسين في الفيلم الذي أخرجه نيازي مصطفى عام ١٩٤٩.",
"sources":[wikipediaSource("عفريتة هانم (فلم)")],"verified":true
},
"sira":{
"summary":"دراما ريفية أخرجها يوسف شاهين عام ١٩٥٤، وبطولتها لفاتن حمامة وعمر الشريف. تتقاطع قصة الحب بين الشابين مع صراع أهل القرية على المحصول ومصالحهم أمام نفوذ ملاك الأرض.",
"sources":[wikipediaSource("صراع في الوادي (فلم)")],"verified":true
},
"ismailg":{
"summary":"كوميديا عسكرية تدور حول إسماعيل ياسين ومغامراته بعد التحاقه بالجيش. شاركته البطولة سميرة أحمد وعبد السلام النابلسي ورياض القصبجي، وأخرج الفيلم فطين عبد الوهاب عام ١٩٥٥.",
"sources":[wikipediaSource("إسماعيل يس في الجيش (فلم)")],"verified":true
},
"lahn":{
"summary":"فيلم غنائي رومانسي من عام ١٩٥٥، جمع عبد الحليم حافظ وشادية في بطولة سينمائية مبكرة. تتقدم الحكاية عبر المواقف العاطفية والأغنيات، وأخرجه إبراهيم عمارة.",
"sources":[wikipediaSource("لحن الوفاء (فلم)")],"verified":true
},
"shabab":{
"summary":"يرصد الفيلم انتقال شاب ريفي إلى القاهرة للدراسة، وإقامته في بيت امرأة تحاول جذبه إلى عالمها، بينما تتشابك علاقته بها وبابنة أختها. أخرجه صلاح أبو سيف، وتقاسمت تحية كاريوكا وشكري سرحان وشادية البطولة.",
"sources":[wikipediaSource("شباب امرأة (فلم)")],"verified":true
},
"bab":{
"summary":"في محطة قطار القاهرة يعمل قناوي بائع الصحف، ويقع في حب هنومة بائعة المشروبات الغازية، لكنها تحب عاملًا آخر وتخطط للزواج منه. يتحول رفضها إلى أزمة تدفع قناوي إلى العنف. أخرج يوسف شاهين الفيلم عام ١٩٥٨، وبطولته لهند رستم وفريد شوقي.",
"sources":[wikipediaSource("باب الحديد (فلم)")],"verified":true
},
"bayn":{
"c":"فاتن حمامة،عماد حمدي،صلاح ذو الفقار",
"summary":"دراما رومانسية مقتبسة من قصة ليوسف السباعي، تدور حول علاقة حب تتعقد بفعل الفقد والذكريات والاختيارات الصعبة. أخرجها عز الدين ذو الفقار عام ١٩٥٩، وشارك في بطولتها فاتن حمامة وعماد حمدي وصلاح ذو الفقار.",
"sources":[wikipediaSource("بين الأطلال (فلم)")],"verified":true
},
"doaa":{
"no":41,"c":"فاتن حمامة،أحمد مظهر","summary":"تصل آمنة وأختها هنادي إلى بيت خالهما بعد مقتل والدهما، ثم يدفعها الغضب إلى الانتقام من الرجل الذي تسبب في مأساة أختها. يستند الفيلم إلى رواية «دعاء الكروان» لطه حسين، وأخرجه هنري بركات عام ١٩٥٩. شارك أحمد مظهر فاتن حمامة في البطولة، واختير الفيلم ضمن أفضل مئة فيلم في تاريخ السينما المصرية.",
"author":"طه حسين","production":"بركات فيلم","sources":["https://en.wikipedia.org/wiki/The_Nightingale%27s_Prayer","https://ar.wikipedia.org/wiki/%D8%AF%D8%B9%D8%A7%D8%A1_%D8%A7%D9%84%D9%83%D8%B1%D9%88%D8%A7%D9%86_(%D9%81%D9%84%D9%85)"],"verified":true,"notes":"نسخة الفهرس الحالية تذكر فاتن حمامة فقط كبطلة؛ يجب مراجعة بقية طاقم الفيلم في دفعة لاحقة."
},
"mummy":{
"no":40,"summary":"تتبع «المومياء» قرية في صعيد مصر خلال أوائل القرن العشرين، عندما يكتشف مزارعان أسرار مقابر عائلية ويحاولان تحويلها إلى مصدر للثروة. يتصادم هذا القرار مع مجتمع يعتمد دفن الموتى وحفظ الذكريات، ويطرح الفيلم صراعًا بين الحفظ والتجارة. أخرجه شادي عبد السلام وسجلته منظمة السينما المصرية بالتعاون مع Merchant Ivory Productions. يظل الفيلم من الأعمال القليلة ذات الإيقاع البطئ والبصر الفني الذي اعتُرف به في مهرجانات ومعارض سينمائية بعد عرضه.",
"author":"شادي عبد السلام","production":"الهيئة العامة للسينما المصرية وMerchant Ivory Productions","sources":["https://en.wikipedia.org/wiki/The_Night_of_Counting_the_Years","https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D9%85%D9%88%D9%85%D9%8A%D8%A7%D8%A1_(%D9%81%D9%84%D9%85_1969)","https://commons.wikimedia.org/wiki/File:The_Night_of_Counting_the_Years_(1969).jpg"],"verified":true,"notes":"عنوان الفيلم مدرج بالإنجليزية Night of Counting the Years وبالعربية المومياء؛ لا يخلط مع ملصقات أفلام مومياوات أخرى."
},
"zawja":{
"c":"سعاد حسني،شكري سرحان،سميحة أيوب،صلاح منصور",
"summary":"دراما اجتماعية عن فلاحين يواجهون استغلال العمدة ونفوذه حين يفرض زواجًا جديدًا لتحقيق مصلحته. تتحول الزوجة الثانية إلى طرف في مقاومة الظلم، ويطرح الفيلم صراعًا حول الكرامة والسلطة في القرية.",
"sources":[wikipediaSource("الزوجة الثانية (فلم)")],"verified":true
},
"abi":{
"summary":"فيلم غنائي درامي عُرض عام ١٩٦٩، يجمع عبد الحليم حافظ ونادية لطفي وعماد حمدي. تتشابك فيه علاقة شاب ووالده مع قصة حب، وتدعم الأغنيات مسار الحكاية، ومنها عدد من أغاني عبد الحليم حافظ.",
"sources":[wikipediaSource("أبي فوق الشجرة (فلم)")],"verified":true
},
"ard":{
"summary":"تدور أحداث «الأرض» في قرية مصرية خلال الثلاثينيات، حيث يتحد الفلاحون للدفاع عن أرضهم ومياه الري في مواجهة نفوذ الإقطاع والسلطة. أخرجه يوسف شاهين عام ١٩٧٠، وقاد محمود المليجي بطولة العمل.",
"sources":["https://en.wikipedia.org/wiki/The_Land_(1970_film)"],"verified":true
},
"zoza":{
"summary":"توازن زوزو بين دراستها الجامعية وحياتها ابنةً لراقصة شعبية، وتواجه نظرة المجتمع إلى أسرتها بينما تنشأ علاقة عاطفية في محيط الجامعة. أخرج حسن الإمام الفيلم عام ١٩٧٢، وبطولته لسعاد حسني وحسين فهمي وتحية كاريوكا.",
"sources":[wikipediaSource("خلي بالك من زوزو (فلم)")],"verified":true
},
"karnak":{
"c":"سعاد حسني،كمال الشناوي،صلاح ذو الفقار،فريد شوقي،نور الشريف",
"summary":"يروي الفيلم مصائر مجموعة من الشبان المرتبطين بمقهى الكرنك، حين تتحول أحلامهم إلى تجربة اعتقال وتعذيب في زمن سياسي مضطرب. اقتبس علي بدرخان الفيلم عن رواية نجيب محفوظ، وعُرض عام ١٩٧٥ بمشاركة سعاد حسني وصلاح ذو الفقار.",
"sources":[wikipediaSource("الكرنك (فلم)")],"verified":true
}
};

const songOverrides={
"rubaiyat":{
"audioUrl":"https://serv100.albumaty.com/dl/alf/om-kalsoum/Albumaty.com.Om.Kalsoum.Roba3yat.Elkhyam.mp3",
"lyrics":[
"سمــعت صـوتاً هاتــفاً في السحر نادى من الغـيب غفاة البشر",
"هبوا املأوا كــأس المـنى قبل أن تملأ كأس العـــمر كف القدر",
"لا تشـــغل الـبال بماضى الزمان ولا بـــــآت العيش قبل الاوان",
"واغنم من الحــاضـر لـذاته فلـــيس فى طبع الليالى الامان",
"غدٌ بظـــهر الغـــيب واليوم لــي وكم يخيب الظـن فى المقــــبل",
"ولســت بالغافـل حــتى أرى جمال دنياى ولا أجتـلى",
"القـــلب قـــد أضناه عشق الجــمال والصدر قد ضاق بما لا يُقــال",
"يارب هل يرضـــيك هذا الظمأ والماء يـنساب أمامى زلال",
"أولى بهذا القـــلب أن يخفــق وفي ضـــرام الحب أن يُحرق",
"ما أضيع الـيوم الذي مـر بـي من غير أن أهوى وأن أعـشق",
"أفـــق خفـــيف الــظل هذا السـحر نادى دع الـــــــنوم وناغ الوتر",
"فــــما أطـــال الـنوم عــــمراً ولا قصر فى الأعمار طول السهر",
"فـــــكم تــوالى اللـيل بعد النهـار وطال بالأنـجم هذا المدار",
"فامش الهـــوينا ان هــذا الثرى من أعين ساحـــــرات الاحورا",
"لا توحش النــــفس بخوف الظنون واغنم من الحاضر أمن اليقين",
"فقد تســـاوى فى الثرى راحلٌ غداً وماضٍ من الوف الســنين",
"أطفىء لظى القلب بشهد الرضاب فانما الايام مثل السحاب",
"وعــــيشنا طيف خيال فنل حظك مـنه قبل فوت الشــباب",
"لبست ثوب العيش لم استشــر وحــرت فيه بين شتى الفكر",
"وسوف أنــــضو الثوب عني ولم أدرك لمـاذا جئت وأين المفر",
"يا من يحـار الفهم فى قدرتك وتطلب النفس حمى طاعـــتك",
"أسـكرنى الاثـم ولكننى صـــحوت بالآمال فى رحمتك",
"ان لم أكن أخلصـــت فى طاعتك فاننى أطمع فى رحمتك",
"وانمـا يشـــــفع لي أننى قد عـــــشت لا أشرك فى وحدتك",
"تُخفى عن الـناس سنى طلعتك وكل ما فى الـكون من صنعتك",
"فأنت محـــلاه وأنت الـذي تـــرى بديــع الصنع فى آيــتك",
"ان تُفصل القطــــــرة من بحرها ففى مـداهُ منتهى أمرها",
"تقاربت يارب ما بيننــا مسافة البعد على قــدرها",
"ياعالم الأسـرار علم الـــيقين ياكاشف الضر عن البائسيــــن",
"ياقابل الأعــذار عدنا الى ظلك فاقــبل توبـة التائبيــن"
]
},
"enta":{
"no":60,"summary":"صاغت «أنت عمري» علاقة حب طويلة في صورة عاطفية واسعة، وتجمع بين غناء أم كلثوم وكتابة أحمد شفيق كامل ولحن محمد عبد الوهاب. بدأت العلاقة الموسيقية المتكررة بين المطربة والملحن بعد سنوات من التعاون، وصارت هذه الأغنية واحدة من أشهر أعمالهما المشتركين. تم تسجيلها وطرحها في عام ١٩٦٤ وفق المصادر المتداولة، ويظل وصفها بالغني العاطفي أقرب إلى مضمونها دون ذكر نصها.","occasion":"أغنية مستقلة من دار المونولوج العاطفي",
"audioUrl":"https://serv100.albumaty.com/dl/alf/om-kalsoum/Albumaty.com.Om.Kalsoum.Enta.3omry.mp3",
"lyrics":`رجعوني عينيك لأيامي اللي راحوا
علموني أندم على الماضي وجراحه
اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
رجعوني عينيك لأيامي اللي راحوا
علموني أندم على الماضي وجراحه
اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
اللي شفته، اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا، عليّا
اللي شفته قبل ما تشوفك عينيا
عمري ضايع، ضايع يحسبوه إزاي عليّا
إنت عمري، إنت عمري اللي إبتدى بنورك صباحه
اللي إبتدى بنورك صباحه
إنت، إنت، إنت عمري
رجعوني عينيك لأيامي اللي راحوا
علموني أندم على الماضي وجراحه
اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
رجعوني عينيك لأيامي اللي راحوا
علموني أندم على الماضي وجراحه
اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
اللي شفته، اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
إنت عمري، إنت عمري اللي إبتدى بنورك صباحه
اللي إبتدى بنورك صباحه
إنت، إنت، إنت عمري
قد إيه من عمري قبلك راح، راح
وعدّى يا حبيبي قد إيه من عمري راح
قد إيه من عمري قبلك راح، راح
وعدّى يا حبيبي قد إيه من عمري راح
قد إيه من عمري قبلك راح، راح، راح
وعدّى يا حبيبي قد إيه من عمري راح
ولا شاف القلب قبلك فرحة واحدة
ولا داق في الدنيا غير طعم الجراح
قد إيه من عمري قبلك راح، راح
وعدّى يا حبيبي قد إيه من عمري راح
قد إيه من عمري قبلك راح، راح
وعدّى يا حبيبي قد إيه من عمري راح
ولا شاف القلب قبلك فرحة واحدة
ولا داق في الدنيا غير طعم الجراح
قد إيه من عمري قبلك راح، راح
وعدّى يا حبيبي قد إيه من عمري راح
ولا شاف القلب قبلك فرحة واحدة
ولا داق في الدنيا غير طعم الجراح
إبتديت دلوقتي بس أحب عمري
إبتديت دلوقتي أخاف، أخاف لا العمر يجري
إبتديت دلوقتي بس أحب عمري
إبتديت دلوقتي أخاف، أخاف لا العمر يجري
إبتديت دلوقتي بس أحب عمري
إبتديت دلوقتي أخاف، أخاف لا العمر يجري
كل فرحة اشتاقها من قبلك خيالي
إلتقاها في نور عينيك قلبي وفكري
كل فرحة اشتاقها من قبلك خيالي
إلتقاها في نور عينيك قلبي وفكري
كل فرحة اشتاقها من قبلك خيالي
إلتقاها في نور عينيك قلبي وفكري
كل فرحة اشتاقها من قبلك خيالي
إلتقاها في نور عينيك قلبي وفكري
يا حياة قلبي يا أغلى من حياتي ليه، ليه
ليه، ليه، ليه ما قابلنيش هواك يا حبيبي بدري
قد إيه من عمري قبلك راح، راح
وعدّى يا حبيبي قد إيه من عمري راح
قد إيه من عمري قبلك راح، راح
وعدّى يا حبيبي قد إيه من عمري راح
قد إيه من عمري قبلك راح، راح
وعدّى يا حبيبي قد إيه من عمري راح
ولا شاف القلب قبلك فرحة واحدة
ولا داق في الدنيا غير طعم الجراح
إبتديت دلوقتي بس أحب عمري
إبتديت دلوقتي أخاف، أخاف لا العمر يجري
إبتديت دلوقتي بس أحب عمري
إبتديت دلوقتي أخاف، أخاف لا العمر يجري
كل فرحة اشتاقها من قبلك خيالي
إلتقاها في نور عينيك قلبي وفكري
كل فرحة اشتاقها من قبلك خيالي
إلتقاها في نور عينيك قلبي وفكري
كل فرحة اشتاقها من قبلك خيالي
إلتقاها في نور عينيك قلبي وفكري
يا حياة قلبي يا أغلى من حياتي ليه، ليه
ليه، ليه، ليه ما قابلنيش هواك يا حبيبي بدري
اللي شفته، اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
اللي شفته، اللي شفته قبل ما تشوفك عينيا
عمر ضايع، ضايع يحسبوه إزاي عليّا
اللي شفته قبل ما تشوفك عينيا
عمر ضايع يحسبوه إزاي عليّا
إنت عمري، إنت عمري اللي إبتدى بنورك صباحه
اللي إبتدى بنورك صباحه
إنت، إنت، إنت عمري`,
"sources":["https://en.wikipedia.org/wiki/Umm_Kulthum","https://ar.wikipedia.org/wiki/%D8%A3%D9%86%D8%AA_%D8%B9%D9%85%D8%B1%D9%8A"],"verified":true,"notes":"أم كلثوم ومحمد عبد الوهاب تعاونت منذ أفلامها المبكرة، لكن قصة أول تسجيل منفصلة تحتاج تحققًا تاريخيًا إضافيًا قبل ذكر تفاصيل دقيقة."
},
"atlal":{
"no":61,"summary":"تظهر «الأطلال» في ذاكرة أم كلثوم بصفتها أغنية كبيرة تتحول فيه النداء والذكريات إلى محنة غنائية واسعة. كلماتها للشاعر إبراهيم ناجي ولحنها رياض السنباطي، وقد سُجلت عام ١٩٦٦. تقوم قصتها الموسيقية على قلب الشعر البصري إلى صياغة شعبية، وتعلو فيها النبرة التأملية والحزن دون الاعتماد على سرد قصصي مباشر.","occasion":"أغنية مستقلة",
"audioUrl":"https://serv100.albumaty.com/dl/alf/om-kalsoum/Albumaty.com.Om.Kalsoum.Elatlal.mp3",
"lyrics":`يا فؤادي، يا فؤادي، يا فؤادي لا تسل أين الهوى
يا فؤادي، يا فؤادي لا تسل أين الهوى
كان صرحاً من خيالٍ فهوى
يا فؤادي، يا فؤادي لا تسل أين الهوى
كان صرحاً من خيالٍ فهوى
إسقني واشرب على أطـلاله
واروِى عني طالما الدمع روى
إسقني واشرب على أطـلاله
واروِى عني طالما الدمع روى
كيف ذاك الحب أمسى خبراً
وحديثا من أحاديث الجـوى
لست أنساك وقـد أغريتنـي
بفمٍ عـذب المنـاداة رقيـق
لست أنساك وقـد أغريتنـي
بفمٍ عـذب المنـاداة رقيـق
لست أنساك وقـد أغريتنـي
بفمٍ عـذب المنـاداة رقيـق
ويـدٍ تمتـد نحـوي
كـيـدٍ من خلال الموج مدّت لغريق
وبريقٍ يظمـأ السـاري لـه
أين في عينيك ذيّاك البـريق
يا حبيباً زرت يومـاً أيكـه
طائر الشـوق أغنـي ألمـي
يا حبيباً زرت يومـاً أيكـه
طائر الشـوق أغنـي ألمـي
يا حبيباً زرت يومـاً أيكـه
طائر الشـوق أغنـي ألمـي
لك إبطـاء المـذل المنعـم
وتجنـي القـادر المحتكـم
وحنيني لك يكوي أضلعـي
وحنيني لك يكوي أضلعـي
وحنيني لك يكوي أضلعـي
والثواني جمرات في دمـي
أعطني حريتي أطلـق يديّ
إنني أعطيت ما استبقيت شيَّ
أعطني حريتي أطلـق يديّ
إنني أعطيت ما استبقيت شيَّ
آه من قيدك أدمى معصمـي
آه من قيدك أدمى معصمـي
لم أبقيه ومـا أبقـى عليّ
ما احتفاظي بعهود لم تصنها
وإلام الأسـر والدنيـا لديّ
أعطني حريتي أطلـق يديّ
إنني أعطيت ما استبقيت شيَّ
أعطني حريتي أطلـق يديّ
إنني أعطيت ما استبقيت شيَّ
آه من قيدك أدمى معصمـي
آه من قيدك أدمى معصمـي
لم أبقيه ومـا أبقـى عليّ
ما احتفاظي بعهود لم تصنها
وإلام الأسـر والدنيـا لديّ
أين من عيني حبيب، ساحـر
فيـه عـز وجـلال وحيـاء
أين من عيني حبيب، ساحـر
فيـه عـز وجـلال وحيـاء
أين من عيني حبيب، ساحـر
فيـه عـز وجـلال وحيـاء`,
"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D9%85_%D9%83%D8%AB%D9%84%D8%AB%D9%88%D9%85_(%D9%85%D8%B7%D8%B1%D8%A8%D8%A9)","https://en.wikipedia.org/wiki/Umm_Kulthum"],"verified":true,"notes":"تختلف بعض القوائم في سنة تسجيلها أو إصدارها، والسجل الحالي ١٩٦٦ هو الأرجح ويظل قابلًا للمراجعة بقاعدة موسيقية متخصصة."
},
"alf":{
"audioUrl":"https://serv100.albumaty.com/dl/alf/om-kalsoum/Albumaty.com.Om.Kalsoum.Alf.Lela.W.Lela.mp3",
"lyrics":`يا حبيبي، يا حبيبي، يا حبيبي
الليل وسماه ونجومه وقمره، قمره وسهره
وإنت وأنا يا حبيبي أنا يا حياتي أنا
يا حبيبي، يا حبيبي
الليل وسماه ونجومه وقمره، قمره وسهره
وإنت وأنا يا حبيبي أنا يا حياتي أنا
كلنا، كلنا في الحب سوا
والهوى آه منه الهوى
الهوى آه منه الهوى، آه منه الهوى، آه منه الهوى
سهران الهوى يسقينا الهنا ويقول بالهنا
والهوى آه منه الهوى
والهوى آه منه الهوى، آه منه الهوى، آه منه الهوى
سهران الهوى يسقينا الهنا ويقول بالهنا
يا حبيبي ياله نعيش في عيون الليل
ياله نعيش في عيون الليل
ونقول للشمس تعالي، تعالي
بعد سنة، مش قبل سنة
تعالي، تعالي، تعالي، تعالي
بعد سنة، مش قبل سنة
دي ليلة حب حلوة
بألف ليلة وليلة، ألف ليلة وليلة، ألف ليلة وليلة
ألف ليلة وليلة، ألف ليلة وليلة، ألف ليلة وليلة
بكل العمر هو العمر إيه غير ليلة
زي الليلة، زي الليلة، الليلة زي الليلة
إزاي، إزاي، إزاي أوصف لك يا حبيبي إزاي
قبل ما أحبك كنت إزاي يا حبيبي
إزاي، إزاي، إزاي أوصف لك يا حبيبي إزاي
قبل ما أحبك كنت إزاي يا حبيبي
إزاي، إزاي، إزاي أوصف لك يا حبيبي إزاي
قبل ما أحبك كنت إزاي يا حبيبي
إزاي، إزاي، إزاي أوصف لك يا حبيبي إزاي
قبل ما أحبك كنت إزاي يا حبيبي
إزاي، إزاي، إزاي أوصف لك يا حبيبي إزاي
قبل ما أحبك كنت إزاي يا حبيبي
كنت ولا امبارح فاكراه
ولا عندي بكرة استناه
ولا حتى يومي عايشاه يا حبيبي
كنت ولا امبارح فاكراه
ولا عندي بكرة استناه
ولا حتى يومي عايشاه يا حبيبي
إزاي، إزاي، إزاي أوصف لك يا حبيبي إزاي
قبل ما أحبك كنت إزاي يا حبيبي
إزاي، إزاي، إزاي أوصف لك يا حبيبي إزاي
قبل ما أحبك كنت إزاي يا حبيبي
كنت ولا امبارح فاكراه
ولا عندي بكرة استناه
ولا حتى يومي عايشاه يا حبيبي
كنت ولا امبارح فاكراه
ولا عندي بكرة استناه
ولا حتى يومي عايشاه يا حبيبي
خذتني بالحب في غمضة عين
وريتني حلاوة الأيام فين
حلاوة الأيام فين، حلاوة الأيام فين
خذتني بالحب في غمضة عين
وريتني حلاوة الأيام فين
حلاوة الأيام فين، حلاوة الأيام فين
الليل بعد ما كان غربة، غربة مليته أمان
والعمر اللي كان صحرا، صحرا اصبح بستان
الليل بعد ما كان غربة، غربة مليته أمان
والعمر اللي كان صحرا، صحرا اصبح بستان
يا حبيبي ياله نعيش في عيون الليل
ياله نعيش في عيون الليل
ونقول للشمس تعالي، تعالي
بعد سنة، مش قبل سنة
تعالي، تعالي، تعالي، تعالي
بعد سنة، مش قبل سنة
دى ليلة حب حلوة
بألف ليلة وليلة، ألف ليلة وليلة، ألف ليلة وليلة
ألف ليلة وليلة، ألف ليلة وليلة، ألف ليلة وليلة
بكل العمر هو العمر إيه غير ليلة
زي الليلة، زي الليلة، الليلة زي الليلة`
},
"ahwak":{
"audioUrl":"https://serv100.albumaty.com/dl/3en/abd-elhalim/singels/06.Ahwak.mp3",
"lyrics":`أهواك وأتمنّى لو أنساك وأنسى روحي ويّاك
وإن ضاعت يبقى فداك لو تنساني
وأنساك وأتاريني بنسى جفاك وأشتاق لعذابي معاك
وألقى دموعي فاكراك أرجع تاني
في لقاك الدّنيا تجيني معاك ورضاها يبقى رضاك
وساعتها يهون في هواك في هواك طول حرماني
أهواك وأتمنّى لو أنساك وأنسى روحي ويّاك
وإن ضاعت يبقى فداك لو تنساني
وأنساك وأتاريني بنسى جفاك وأشتاق لعذابي معاك
وألقى دموعي فاكراك أرجع تاني
في لقاك الدّنيا تجيني معاك ورضاها يبقى رضاك
وساعتها يهون في هواك في هواك طول حرماني
وألاقيك مشغول وشاغلني بيك
وعينيّا تيجي في عينيك
وكلامهم يبقى عليك وإنتَ تدّاري
وأراعيك وأصحى من اللّيل أناديك
وأبعت روحي تصحّيك
قوم يا اللّي شاغلني بيك جرّب ناري
وألاقيك مشغول وشاغلني بيك
وعينيّا تيجي في عينيك
وكلامهم يبقى عليك وإنتَ تدّاري
وأراعيك وأصحى من اللّيل أناديك
وأبعت روحي تصحّيك
قوم يا اللّي شاغلني بيك جرّب ناري
وألاقيك مشغول وشاغلني بيك
وعينيّا تيجي في عينيك
وكلامهم يبقى عليك وإنتَ تدّاري
وأراعيك وأصحى من اللّيل أناديك
وأبعت روحي تصحّيك
قوم يا اللّي شاغلني بيك جرّب ناري
أهواك وأتمنّى لو أنساك وأنسى روحي ويّاك
وإن ضاعت يبقى فداك لو تنساني
وأنساك وأتاريني بنسى جفاك وأشتاق لعذابي معاك
وألقى دموعي فاكراك أرجع تاني
في لقاك الدّنيا تجيني معاك ورضاها يبقى رضاك
وساعتها يهون في هواك في هواك طول حرماني`
},
"gana-el-hawa":{
"audioUrl":"https://serv100.albumaty.com/dl/3en/abd-elhalim/singels/44.Gana_El_Hawa.mp3",
"lyrics":`جانا الهوى جانا، ورمانـا الـهـوى رمـانا
جانا الهوى جانا، ورمانـا الـهـوى رمـانا
ورمش الأسمراني شبكنـا بالهـوى
ورمش الأسمراني شبكنـا بالهـوى
آه ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
(دا حبيبي (شغل بالي
(آه يابا يابا (شغل بالي
آه يابا يابا شغل بالي
آه ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
آه ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
يا راميني بسحر عنيك الاثنين
ما تقولي واخدني ورايح فين
يا راميني بسحر عنيك الاثنين
ما تقولي واخدني ورايح فين
على جرح جديـد ولا لتنهيد ولا ع الفرح مودينـي
أنا بسأل ليه واحتار كده ليه بكرة الأيام حتورينـي
خلينا كده على طول مـاشيـين
ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
(دا حبيبي (شغل بـالي
(آه يابا يابا (شغل بالـي
آه يابا ياباشغل بالـي
آه ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
آه ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
عدينا يا شــوق عدينا
علـى بـر الهوى رسينا
عدينا يا شــوق عدينا
علـى بـر الهوى رسينا
دا انا عمري مـعـاك وهوايـا هـواك
عدينا يا شوق عدينا
دا انا عمري مـعـاك وهوايـا هـواك
عدينا يا شــوق عدينا
عدينا يا شوق عدينا
علـى بـر الهوى رسينا
عدينا يا شوق عدينا
علـى بـر الهوى رسينا
دا انا عمري مـعـاك وهوايـا هـواك
عدينا يا شوق عدينا
دا انا عمري مـعـاك معاك معاك
معاك وهوايا هواك
عدينا يا شوق عدينا
زوق يا نسيم خطاوينا، خطاوينا
زوق يا نسيم خطاوينا، خطاوينا
ويا نجوم السما ضمينا
وخدينا بعيد وحدينا
يا نجوم السما ضمينا
وخدينا بعيد وحدينا
خلينا كـده على طول ماشيين
ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
واللي شبـكنا يخلصنا
واللي شبـكنا يخلصنا
(دا حبيبي (شغل بـالي
(آه يابا يابا (شغل بالـي
آه يابا يابا شغل بالـي
آه ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
آه ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
طوحنا، طوحنا
طوحنا يا هوى آه يا هوى
يا هوى طوحنا
وأمانة ما يوم يا هوى آه يا هوى
يا هوى تجرحنا
طوحنا، طوحنا
طوحنا يا هوى آه يا هوى
يا هوى طوحنا
وأمانة ما يوم يا هوى آه يا هوى
يا هوى تجرحنا
وتقربنا ما تبعدنا وتفرحنا بحبايبنا
واٍن خادنا الشوق خادنا الشوق
خادنا الشوق ريحنا
خلينا كده على طول مــاشيين
ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
(دا حبيبي (شغل بـالي
(آه يابا يابا (شغل بالـي
آه يابا يابا شغل بالـي
آه ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
آه ما رمانا الهوى ونعـسنــا
واللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا
اللي شبـكنا يخلصنا`
},
"ala-hasab-wedad":{
"audioUrl":"https://serv100.albumaty.com/dl/3en/abd-elhalim/singels/09.Ala_Hesb_Wedad.mp3",
"lyrics":`على حسب وداد قلبي يا بوي
راح أقول للزين سلامات
سلامات، سلامات، سلامات
على حسب وداد قلبي يا بوي
ضيعت عليه العمر يا بوي
ده أنا ليّ معاه حكايات
حكايات، حكايات، حكايات
على حسب وداد قلبي يا بوي
على حسب وداد قلبي يا بوي
على حسب وداد قلبي يا بوي
راح أقول للزين سلامات
على حسب وداد قلبي يا بوي
راح أقول للزين سلامات
ضيعت عليه العمر يا بوي
ده أنا ليّ معاه حكايات
حكايات، حكايات، حكايات
على حسب وداد قلبي يا بوي
موال، موال الصبر أهو ذاب
من يوم الحب ما غاب
ولا عمري يا عيني، يا ليلي
يا ليلي، يا ليلي، يا عيني
ما تقرب لينا أحباب
موال، موال الصبر أهو ذاب
من يوم الحب ما غاب
ولا عمري يا عيني، يا ليلي
يا ليلي يا عيني يا ليلي
ما تقرب لينا أحباب
موال، موال الصبر أهو ذاب
من يوم الحب ما غاب
ولا عمري يا عيني، يا ليلي
يا ليلي يا عيني يا ليلي
ما تقرب لينا أحباب
وأنا صابر ع المقسوم
يمكن يرجع لي في يوم
وأنا صابر ع المقسوم
يمكن يرجع لي في يوم
وتكون لي معاه ثاني يا بوي
أيام حلوة وحكايات
حكايات، حكايات، حكايات
على حسب وداد قلبي يا بوي
على حسب وداد قلبي يا بوي
على حسب وداد قلبي يا بوي
راح أقول للزين سلامات
على حسب وداد قلبي يا بوي
راح أقول للزين سلامات
ضيعت عليه العمر يا بوي
ده أنا ليّ معاه حكايات
حكايات، حكايات، حكايات
على حسب وداد قلبي يا بوي
على حسب الريح ما يودي الريح
ما يودي الريح ما يودي
وياه أنا ماشي، ماشي، ماشي
ماشي ولا بيدي
على حسب الريح ما يودي الريح
ما يودي الريح ما يودي
وياه أنا ماشي، ماشي، ماشي
ماشي ولا بيدي
على حسب الريح ما يودي الريح
ما يودي الريح ما يودي
وياه أنا ماشي، ماشي، ماشي
ماشي ولا بيدي
معرفش إن كنت مروح
ولا إمتى الهوى حيهدي؟
معرفش إن كنت مروح
ولا إمتى الهوى حيهدي؟
وأهي دنيا بتلعب بينا
يمكن ترجع غناوينا
وأهي دنيا بتلعب بينا
يمكن ترجع غناوينا
وتكون لي معاه ثاني يا بوي
أيام حلوة وحكايات
حكايات، حكايات، حكايات
على حسب وداد قلبي يا بوي
على حسب وداد قلبي يا بوي
على حسب وداد قلبي يا بوي
راح أقول للزين سلامات
على حسب وداد قلبي يا بوي
راح أقول للزين سلامات
ضيعت عليه العمر يا بوي
ده أنا ليّ معاه حكايات
حكايات، حكايات، حكايات
على حسب وداد قلبي يا بوي
لا حسلم بالمكتوب
ولا حرضى أبات مغلوب
لا حسلم بالمكتوب
ولا حرضى أبات مغلوب
وحقول للدنيا يا دنيا
أنا راجع، أنا راجع
أنا راجع للمحبوب
لا حسلم بالمكتوب
ولا حرضى أبات مغلوب
لا حسلم بالمكتوب
ولا حرضى أبات مغلوب
وحقول للدنيا يا دنيا
أنا راجع، أنا راجع
أنا راجع للمحبوب
لا حسلم بالمكتوب
ولا حرضى أبات مغلوب
لا حسلم بالمكتوب
ولا حرضى أبات مغلوب
وحقول للدنيا يا دنيا
أنا راجع، أنا راجع
أنا راجع للمحبوب
ونغني أغاني جديدة
مليانة حكاوي سعيدة
ونغني أغاني جديدة
مليانة حكاوي سعيدة`
},
"ya-mesafer-wahdak":{
"audioUrl":"https://dl.nghmaty.com/s2/89H710O0.mp3",
"lyrics":`يا مسافر وحدك و فيتني
ليه تبعد عنّي
ليه تبعد عنّي و تشغلني
ودّعني من غير ما تسلّم، و كفى قلبي أنا مسلّم
ودّعني من غير ما تسلّم
و كفى قلبي أنا مسلّم
دي عينيّا دموعها، دموعها بتتكلّم
دي عينيّا دموعها
دموعها بتتكلّم
يا مسافر وحدك و فيتني
ليه تبعد عنّي
ليه تبعد عنّي و تشغلني
على نار الشّوق أنا حاستنّى
و أصبّر قلبي و اتمنّى
على نار الشّوق أنا حاستنّى
و أصبّر قلبي و اتمنّى
على بال ما تجيني
على بال ما تجيني و اتهنّى
على نار الشّوق أنا حاستنّى
و أصبّر قلبي و اتمنّى
على بال ما تجيني
على بال ما تجيني و اتهنّى
طمّعني بقُربك، آه و اوعدني
طمّعني بقُربك
آه و اوعدني
يا مسافر وحدك و فيتني
ليه تبعد عنّي
ليه تبعد عنّي و تشغلني
خايف لا الغربة تحلالك و البُعد يغيّر أحوالك
خايف لا الغربة تحلالك
و البُعد يغيّر أحوالك
خلّيني دايما، دايما على بالك
خلّيني دايما
دايما على بالك
يا مسافر وحدك، آه و فيتني
ليه تبعد عنّي
ليه تبعد عنّي و تشغلني
مهما كان بُعدك حيطوّل
ده انا قلبي عمرُه ما يتحوّل
حافتكرك أكثر مالاوّل، أكثر مالاوّل
مهما كان بُعدك حيطوّل
ده انا قلبي عمرُه ما يتحوّل
حافتكرك أكثر مالاوّل، أكثر مالاوّل
بس انتَ أيّام، تبقى فاكرني
بس انتَ أيّام
تبقى فاكرني
يا مسافر وحدك و فيتني
ليه تبعد عنّي
ليه تبعد عنّي و تشغلني`
},
"kol-dah-kan-leih":{
"audioUrl":"https://dl.nghmaty.com/s2/47xv98qb.mp3",
"lyrics":`كل ده كان ليه لما شفت عينيه
حن قلبي إليه وانشغلت عليه
كل ده كان ليه
كان ليه
قال لي كم كلمة يشبهوا النسمة فى ليالي الصيف
فاتنى وف قلبي شوق بيلعب بي وف خيالي طيف
غاب عني بقى له يومين ما اعرفش وحشني ليه
إحترت أشوفه فين وان شفته هاقول له إيه
كل ده كان ليه
اللى حيرني واللي غيرني واللي فاتني ف حال
نام وسهرني والا فاكرني والا مش عالبال
صبحني ف هم وويل من طول ما بفكر فيه
نساني أنام الليل خلاني ابات أناجيه
كل ده كان ليه
ليه بيحرمني من سؤال عني وافضل استناه
لو يكلمني كان يطمني ع اللى بتمناه
يا شاغلني ليل ونهار بغرام ما اقدرش اداريه
شوف قلبي وشوف النار اللى انت قايدها فيه
كل ده كان ليه`
},
"la-mosh-ana-ely-abky":{
"audioUrl":"https://serv2.albumaty.com/2025/Albumaty.Com_mhmd_abd_alwhab_la_msh_ana_ally_abky.mp3",
"lyrics":`لا مش أنا اللى ابكي
ولا أنا اللى اشكى
لو جار عليا هواك
و مش أنا اللى اجرى
و اقول عشان خاطري
وانا ليا حق معاك
تبقى انت هاجرني
و انت اللى ظالمني
و فاكرنى ها اترجاك
أنا قلتها كلمه
و كل شيء قسمه
ودى قسمتى وياك
وكفايه قلبى انشغل
على قلب خان الأمل
وعايزنى أرجع تانى لا
أرجع لك تانى لا
من كام سنه لما
دار الهوى بينا
فاكر احنا قلنا ايه
مش دى راحة قلبي
ولا ده أمل حبي
اللى اتفقنا عليه
اشمعنى انا عهدك
صنته و رعيت ودك
والعمر داب حواليه
لكن اللى بيحبك
مالوش تمن عندك
والغالى يرخص ليه
أنا راح زمانى هدر
ولا كانش عندك خبر
وعايزنى أرجع تانى لا
أرجع لك تانى لا
أنا مش بعاتبك دلوقتى
أنا بدى اقول ليه ليه
ده يحصل
علشان نهايتك ونهايتي
كان يجرى ايه ايه
لو كانت اطول
غيروك علموك تنسى وتبيع اللى كان
بعته ليه تنسى ليه فين حبيبى بتاع زمان
فين قلبك من حبى ليه ليه ليه ماسكنش جنبي
كان مشاركنى ف عمرى و نسى يشارك قلبي
ما قدرش يعرفنى ما عرفش يفهمني
وعشان ايه ما عرفش ده ذنبك مش ذنبي
ده ذنبك ده ذنبك مش ذنبى
بيقى انت هاجرني
وانت اللى ظالمني
وفاكرنى ها اترجاك
انا قلتها كلمة
و كل شئ قسمة
و دى قسمتى وياك
و كفاية قلبى انشغل
على قلب خان الامل
و عايزنى ارجع تانى لا
ارجع لك تانى لا`
},
"emta-el-zaman":{
"audioUrl":"https://ls1.arabmelody.net/41/L7n_me_Amte_Al-zman_5063.mp3",
"lyrics":`امتى الزمان يسمح يا جميل واسهر معاك على شط النيل
الجو كله سكون والورد نام عالغصون
والقمر طالل علينا و العذول غاب عن عنينا
القمر طالل علينا و العذول غاب عن عنينا
وانا والجميل قاعدين سوا على شط النيل
الدنيا كلها حاسدانا و ال انسان كانت حيرانا
الدنيا كلها حاسدانا و ال انسان كانت حيرانا
والموج بيحكى حكاية للشط مالها نهاية
وانا والجميل قاعدين سوا على شط النيل
امتى الزمان يسمح يا جميل واسهر معاك على شط النيل
يا هل ترى يا زمانى حاسهر مع الحلو تاني
وأسهر معاه ولا فيش عذول و أسمع غناه
والليل يطول  الليل الليل يطول
وأنا والجميل قاعدين سوا قاعدين سوا
قاعدين سوا  على شط النيل`
},
"ya-habaybi-ya-ghaybin":{
"audioUrl":"https://abd.albumaty.com/uploads/songs/Fared.Al2trsh/Nagham.Fi.Hayati.Enta.Habibi/1 - Ya Habaybi Ya Ghaybin.mp3",
"lyrics":`يا حبايبي يا غايبين، واحشيني يا غاليين
آه يا حبايبي يا غايبين، واحشيني يا غاليين
لو أغمض وأفتح، لو أغمض وأفتح وألاقيكم جايين، جايين
يا حبايبي يا غايبين، واحشيني يا غاليين
آه يا حبايبي يا غايبين، واحشيني يا غاليين
لو أغمض وأفتح، لو أغمض وأفتح
وألاقيكم جايين، جايين يا حبايبي جايين، جايين
يا حبايبي من يوم ما بعدنا، ولا شيء في الدنيا بيسعدنا
يا حبايبي من يوم ما بعدنا، ولا شيء في الدنيا بيسعدنا
ولا وردة بتزوق بيتنا، ولا شمعة بتنور عيدنا
ولا وردة بتزوق بيتنا، ولا شمعة بتنور عيدنا
يا حبايبي أيامي فداكم ينساني الفرح ولا أنساكم
يا حبايبي أيامي فداكم ينساني الفرح ولا أنساكم
والله، والله، والله وكمان والله
والله، والله، والله، والله
أنا صبح وليل، ده أنا صبح وليل
ده أنا صبح وليل، أنا صبح وليل، أنا صبح وليل
أنا صبح وليل بستناكم
آه يا حبايبي وحشتوني تعالوا، مطرحكم لسه على حاله
يا حبايبي وحشتوني تعالوا، تعالوا مطرحكم لسه على حاله
بستنا يا حلوين، يا حبايبي يا غايبين
آه بستنا يا حلوين، يا حبايبي يا غايبين
لو أغمض وأفتح، لو أغمض وأفتح وألاقيكم جايين، جايين
بستنا يا حلوين، يا حبايبي يا غايبين
آه بستنا يا حلوين، يا حبايبي يا غايبين
لو أغمض وأفتح، لو أغمض وأفتح
وألاقيكم جايين، جايين يا حبايبي جايين، جايين
يا اللي حياتي عشانكم حزن وأيام أصعب من لياليها
كل جراح البعد قاسيتها وكل آلام الشوق بقاسيها
آه يا اللي حياتي عشانكم حزن وأيام أصعب من لياليها
كل جراح البعد قاسيتها وكل آلام الشوق بقاسيها
يا حياة، يا حياة قلبي يا كل، يا كل حبايبي
يا حياة، يا حياة، يا حياة قلبي يا كل، يا كل حبايبي
إزاي يجرى ده كله لقلبي وألقى الناس كلها، كلها حواليّ
إلا أعز، إلا أعز، إلا أعز، أعز، أعز حبايبي
يا حبايبي وحشتوني تعالوا، مطرحكم لسه على حاله
يا حبايبي وحشتوني تعالوا، تعالوا مطرحكم لسه على حاله
بستنا يا حلوين، يا حبايبي يا غايبين
بستنا يا حلوين، يا حبايبي يا غايبين
لو أغمض وأفتح، لو أغمض وأفتح وألاقيكم جايين، جايين
يا حبايبي يا غايبين، واحشيني يا غاليين
آه يا حبايبي يا غايبين، واحشيني يا غاليين
لو أغمض وأفتح، لو أغمض وأفتح
وألاقيكم جايين، جايين يا حبايبي جايين، جايين`
},
"hebbina-hebbina":{
"audioUrl":"https://dl.nghmaty.com/s1/71gP96H7.mp3",
"lyrics":`حبينا حبينا، حبيناكي حبينا
لو ما حبينا عيونك، لا تعذَّبنا ولا جينا
حبينا حبينا حبيناكي حبينا..
وقعنا بالحب وقعنا، وعا درب الهوى ضعنا
وياما وياما تلوَّعنا، وياما وياما تلوَّعنا
وياما وراكي مشــينا
وحياتك منضحِّي الروح ومش ممكن بالسر نبوح
مطرح ما بدِّك منـروح، مطرح ما بدِّك منـروح
وين مـا بدِّك ودِّينــا
موَّال
ياليل غني الحب بعده بأوَّلــه خلِّي الحبايب يتقلوا ويتدلَّلوا
يا حلوة الحلوين حبي وسهري ده الحب بين النـاس الله محله
يا ليل
حبيناكي من زمان، يا زهرة على غصن البان
حنِّي عالقلب الولهان، حنِّي عالقلب الولهان،
ويا حلوة توصِّي فينـا
وحياة الطير الشادي الروح باسمك بتنادي
حنِّي يا غزال الوادي، حنِّي يا غزال الوادي
وجوَّا قلبك خبِّينــا
حبينا حبينا حبيناكي حبينا`
},
"kalby-we-moftaho":{
"audioUrl":"https://dl.nghmaty.com/s1/42rU57Gv.mp3",
"lyrics":`قلبى و مفتاحه دول ملك ايديك
و مساه و صباحه بيسألنى عليك
قلبى و مفتاحه دول ملك ايديك
و مساه و صباحه بيسألنى عليك
قلبى و مفتاحه و مفتاحه دول ملك ايديك
كان حبك شمع فى يوم عيدى
و طفاه الدمع و تنهيدى
من يوم ما ايديك لمست ايدى
و كانك قلت يا نار إيدى
و مادام مشغول يا حبيبى
مش كنت تقول يا حبيبى
دا القلب جراحه من رمش عينيك
و مساه و صباحه بيسألنى عليك
قلبى و مفتاحه و مفتاحه دول ملك ايديك
يا حبيبى يا ريت ابئا حبيبك
و اكون من بختك و نصيبك
دا انا مهما بتقسا برضه راضى بك
و تسيبنى الروح قبل ما اسيبك
قلبى عمل ايه يا حبيبى
ليه تقسا عليه يا حبيبى
وحشته افراحه من شوقه اليك
و مساه صباحه بيسالنى عليك
قلبى و مفتاحه و مفتاحه دول ملك ايديك
ياللى ما يصعبش عليك غالى
و فى بحر هواك الموج عالى
و الكلمه الحلوه اللى فى بالى
تحرم لو غيرك قالها لى
قلبى الحيران يا حبيبى
و عينيا كمان يا حبيبى
هجرونى و راحو هايمين حواليك
و مساه و صباحه بيسالنى عليك
قلبى و مفتاحه و مفتاحه دول ملك ايديك`
},
"ya-habibi-taala-elhaani":{
"audioUrl":"https://serv100.albumaty.com/dl/alf/asmhan/Albumaty.Asmhan.Ya.Habiby.T3ala.El.72ny.mp3",
"lyrics":`يا حبيبى تعالا الحقنى شوف اللى جرا لى
من بعدك
سهرانه من وجدى بناجى خيالك
مين أدك
و انا كاتمه غرامى و غرامى هالكنى
ولا عندى لا اب ولا ام ولا عم أشكى له
نار حبك
روحى و قلبى و جسمى و عقلى و جمالى فى يدك
محتاره أعمل لك ايه ف دلالك و ف صدك
ليه اخبى غرامى و غرامى هالكنى
لاشكى و ابكى و احكى بلكى يا غزالى يلين قلبك
ابعت مراسيل و اكتب جوابات أشكى لك و اتذلل
ساكته و صابره و راضيه بأحوالك م الأول
و انا كاتمه غرامى و غرامى هالكنى
و افديك بحياتى و روحى و أهلى و مالى ولا تسأل
روحى و قلبى و جسمى و عقلى و جمالى فى يدك
محتاره أعمل لك ايه ف دلالك و ف صدك
ليه اخبى غرامى و غرامى هالكنى
لاشكى و ابكى و احكى بلكى يا غزالى يلين قلبك
ولا عندى لا عم ولاب اب ولاجد اشكيلو`
},
"ana-ahwa":{
"audioUrl":"https://serv100.albumaty.com/dl/alf/asmhan/Albumaty.Asmhan.Ahwa.mp3",
"lyrics":`قهوه .. قهوه
انا انا انا انا اهوا
يا مين يقول لى قهوه
اسقيه بايدى قهوه
انا انا انا انا اهوا
اهوا القمر يسكرنى ضياه و اقضى طول الليل وياه
يخلى قلبى فى نشوه و الدنيا همس و نجوا
يا مين يقول لى قهوه
اسقيه بايدى قهوه
انا انا انا انا اهوا
يا اللى تبات الليل سهران من ايدى لو تشرب فنجان
راح تلقا فيه السلوا و الدنيا تبقا حلوه
يا مين يقول لى قهوه
اسقيه بايدى قهوه
انا انا انا انا اهوا
ابعد همومك عن روحك ايه تجنى منها غير نوحك
و الدنيا ايه تسوا و ايه تفيد الشكوا
يا مين يقول لى قهوه
اسقيه بايدى قهوه
انا انا انا انا اهوا`
},
"ya-touyour":{
"audioUrl":"https://serv100.albumaty.com/dl/alf/asmhan/Albumaty.Asmhan.Ya.Tyor.mp3",
"lyrics":`يا طيور غني حبي وانشدي وجدي وآمالى
للي جنبي واللــي شايف ماجرى لي
اشتـــكى لـــه يبتسم ويزيـــد ولوعـــــي
ياطيور صوري له حالي من سهدى ودموعي
غنت الاطيار من فوق الاشجار اعذب الاشعار
مالت الاغصان من هنا الالحان والفؤاد ولهان
والنســــيم يســــــري عليل يحمل الصوت الجمــيل
والزهور فاحت بعطر الاماني والغدير ردد معاها الاغاني
امتلا الجو حنان يشرح الشوق والهوان
ياريت نصيبي عطفه ووداده وميله ليا
سعيد بحسنه وشبابه خالي من الاشجان
لو كان بيعشق ونابه حظي وانا سهران
لكان بكى من عذابه وناح مع الكروان`
},
"otlob-enaya":{
"audioUrl":"https://dl.nghmaty.com/s1/57ui41Mc.mp3",
"lyrics":`أطلب عينيا ..قلبى و عينيا فداك
غاليين على...و أغلى منهم رضاك
صحيتنى من أحلامى ...و مليت بإيدك كاسى
كان الغرام أنغامى...غناها لك إحساسي
و النار فى ضلوعى..من القرب يوم الفراق
و بكيت بدموعى ...حنان و خوف و إشتياق
مهما جرالى فى حبك ..أحب نارك و أحبك
خليتنى أفهم فى الغرام ...معناه ميتقلش فى كلام
نسيت معاك ألامى و وحدتى و تعذيبى
إزاى أعيش آيامى و انت بعيد يا حبيبى
من حيرتى و ذلى سؤال ملهش جواب
مش كنت تقولى أن الغرام فيه عذاب
آه من عذابك بحبه و احب حبك و غلبه
صدفه اتقابلنا فى الحياة ... بعدها البعد و شقاه
أطلب عينيا`
},
"malich-amal":{
"audioUrl":"https://dl.nghmaty.com/s4/74PN7739.mp3",
"lyrics":`ماليش امل فى الدنيا دي
غير اني اشوفك متهنّي
حتى ان لقيت ان بعدي
راح يسعدك ابعد عني
اما انا مهما جرى
حافضل اصون عهد الهوى
وان غبت يوم ولا سنة
حافضل انا برضه انا
عندي من الايام ايام اقدر اصورها ف بالي
وعندي من أحلام أحلام حافضل اعيشها فى خيالي
واللي انت شايفه فى عينيا صورة هواك ..
علشان لو الشوق فاض بيا
هنده عليك واقدر اشوفك
اما انا مهما جرى
حافضل اصون عهد الهوى
وان غبت يوم ولا سنة
حافضل انا برضه انا
أحلفك بعذابي اللى انت عايش فيه متهني
واحلفك بشبابي اللى لا نابك يوم ولا نابنى
ان جيت فى يوم ومحبتنيش
اكدب عليا ولا تقوليش
خلينى احبك .. وافضل احبك
من غير ما اعرف ايه سر قلبك
خلينى خلينى خلينى احبك
اما انا مهما جرى
حافضل اصون عهد الهوى
وان غبت يوم ولا سنة
حافضل انا برضه انا`
},
"leh-khaletny-ahebak":{
"audioUrl":"https://ls1.arabmelody.net/124/L7n_me_Leh_Khltne_A7bk_9456.mp3",
"lyrics":`ليه خليتنى احبك .. لا تلومنى ولا اعاتبك
فين اهرب من حبك.. روح منك لله
بدموعى الحيرانه ..و عيونى السهرانه
بادعى لك بأمانه.. روح منك لله
كان حبك عذاب و أسيه .. و هوانى ما بعده هوان
لو كان الغرام بايديا.. مكانش جرا اللى كان
يا خاين ملكش امان.. وريتنى العذاب ألوان
ليه ليه
ليه خلتنى احبك.. لا تلومنى ولا اعاتبك
فين اهرب من حبك.. روح منك لله
بدموعى الحيرانه ..و عيونى السهرانه
بادعى لك بأمانه.. روح منك لله
بكيتنى فى ليلة عيدى ..يا خسارة غرامى فيك
و طفيت شمعتى بتنهيدى .. و دعيت ربنا يهديك
نسيتنى ابتسامة فرحى .. وريتنى مرارة جرحى
ليه ليه
ليه خليتنى احبك لا تلومنى ولا اعاتبك
فين اهرب من حبك.. روح منك لله
بدموعى الحيرانه.. و عيونى السهرانه
بادعى لك بأمانه.. روح منك لله
ياما غيرى هيشرب كاس.. سئتهولى السنين بإيديك
و الحب الجميل احساس.. مش ممكن يمر عليك
انا وحدى اللى ليا فيه .. و انا وحدى فضلت ائاسيه
ليه ليه`
},
"saat-saat":{
"audioUrl":"https://serv100.albumaty.com/dl/sen/sabah/30_-_Saat_Saat.mp3",
"lyrics":`ساعات ساعات
احب عمري ...واعشق الحاجات
احب كل الناس .. واتملي احساس
واحس جوايا بميت نغم .. ميت نغم يملي السكات
ساعات .. ساعات
وساعات ساعات .. احب عمري واعشق الحاجات
وساعات ساعات
احس اد ايه وحيده .. واد ايه الكلمه فى لساني مهيش جديده
واد ايه منيش سعيده .. وان النجوم .. النجوم بعيده
وتقيله خطوه الزمن .. تقيله دقة الساعات
ساعات .. ساعات
ساعات ساعات .. ساعات ساعات
احب عمري واعشق الحاجات
وساعات ساعات
اضحك والعب زي عصفورة ربيع .. زي النسيم
زي النسيم ما يعدي وف لحظه يضيع .. اضيع
افرح اوي .. واضحك اوي .. اوي
واحب عمري واعشق اليوم اللى فات
ساعات .. ساعات
ساعات ساعات .. ساعات ساعات
احب عمري واعشق الحاجات
غريبه .. وغريبه
نفس اللى بيفرحني .. مايفرحني
وغريبه نفس اللى بيريحني .. مايريحني
واحس ان عمري فات .. من غير مااحب عمري واعشق الحياة
كده ساعات .. وكده ساعات
وغريبه .. غريبه دقة الزمن
وغريبه .. غريبه لعبه الساعات
غريبه غريبه لعبة الساعات ..
ساعات ساعات .. ساعات ساعات
احب عمري واعشق الحاجات`
},
"zi-el-asal":{
"audioUrl":"https://serv100.albumaty.com/dl/sen/sabah/32_-_Zay_Elasl.mp3",
"lyrics":`قابلت كتير
فرشوا لي عشاني الارض حرير
وشفت كتير وماشفتش زي حبيبي امير
مانيش رايده الا هو مافيش فايده الا هو
فى البعد عاشقاه فى القرب عاشقاه
زي العسل على قلبي هواه
من صغرنا واحنا بنبني عشنا مع بعضنا
من حبنا يتعلم الطير مننا الهوى زينا
وكبرنا والهوى كبر ولا حد فى الدنيا قدر
يفرقنا ولو ليلة
دي قصتنا قــصــة طويلة
فى البعد عاشقاه فى القرب عاشقاه
زي العسل على قلبي هواه
لو جابوا القمرمن العالي
والنجوم حطوها على شالي
راح أرد وأقول وأنا مالي
ماقدرش أسيب حبيبي الغالي
دا القمر هو حبيبي
والنجوم دي عيون حبيبي
والدنيا دية هيا حبيبي
فى البعد عاشقاه فى القرب عاشقاه
زي العسل على قلبي هواه`
},
"yana-yana":{
"audioUrl":"https://serv100.albumaty.com/dl/sen/sabah/29_-_Yana_Yana.mp3",
"lyrics":`يانا يانا يانا يانا
فى حبيبي اموت انا فى حبيبي
اموت انا بلهيبي و عذابي وحبيبي
وحبيبي ما داري بي
وعلشانه اموت انا
يانا يانا يا تاعبني يانا يانا يا سايبني
للعذاب يسهر عليا والسهر يتسلى بيا
لو صحيح مش داري بيا ليه بتتلفت عليا
ولما بتقابلك عنيا ليه بتهرب من عنيا
و اموت انا بلهيبي يا عذابي وحبيبي
وحبيبي ما داري بي
وعلشانه اموت انا
يانا يانا يا تاعبني يانا يانا يا سايبني
للعذاب يسهر عليا والسهر يتسلى بيا
لو صحيح مش داري بيا ليه بتتلفت عليا
ولما بتقابلك عنيا ليه بتهرب من عنيا
اموت انا بلهيبي يا عذابي وحبيبي
وحبيبي ما داري بي
وعلشانه اموت انا
لو تشرق او تغرب مهما تبعد راح تقرب
راح تجرب ناري ديا يا جميل تصعب عليا
نار تخلي التلج يغلي راح تصرخ منها قبلي
واللى هينجيك عنيا يا جميل تصعب عليا
اموت انا بلهيبي يا عذابي وحبيبي
وحبيبي ما داري بي
وعلشانه اموت انا
انت خايف من رموشي بيجرحو بيجرحوشي
دول حبايبك يا حبيبي ولا خايف حبي ياخدك
بحر تغرق فيه لوحدك لا ده انا معاك يا حبيبي
ولا اقولك طب وحبك غصب عنك راح تحب
ذنبك ايه ذنبك بحبك هو بعد الحب ذنب
وعلشانه اموت انا`
},
"ba-habbak":{
"audioUrl":"https://serv100.albumaty.com/dl/sen/sabah/27_-_Bh_Fatha_Bh.mp3",
"lyrics":`ب فتحه با باحبك .. ب كسره بي بشده
ب فتحه با باحبك.. ب كسره بي بشده
ر ضمه روحي .. روحي جنبك
بس أنا ساكته و مستنيه لما تقرب مني شويه
عايزاك تكبر ما بتكبرشي عايزاك تعقل ما بتعقلشي
وساعتها ها ارد و اجاوبك وبكل شجاعه ها أقابلك
وبكل صراحه ها أقولك:
ب فتحه با باحبك .. ب كسره بي بشده
ب فتحه با باحبك.. ب كسره بي بشده
ر ضمه روحي.. روحي جنبك
أنا حاسه بحبك مش ناكره يمكن من قبل إنت ما تدرا
لكن شايفاك بتبص وراك و بتنسا إن إحنا ولاد بكرا
بتحكي لي عن الجنه ومش عارف طريقها فين
و بتعشــــــمني بالحنه و مش عارف تجيبها منين
عايزاك لما تقول لي بأحبك تبقا الكلمه طريق مرسوم
تتهجاها صبر وعشره علشان دي مــــش عشره يوم
شوف روحي بتقولها ازاي : ب فتحه با بحبك
شوف قلبي بيتهجا ازاي : ب كسره بي. بشده
ب فتحه با بحبك . ب كسره بي بشده
ر. ضمه روحي.. روحي جنبك
أنا شايفه حواجز في طريقنا كل ما بنقرب تبعدنا
أنا عايزه هواك أبنيه وياك بالحب اللي يعمر بيتنا
أنا مش عايزه يوم أندم علا حبك ولا إنت كمان
عذاب النار سنين أرحم من الجنه مع الحرمان
عايزاك لما تقول لي بأحبك تبقا الكلمه طريق مرسوم
تتهجاها صبر وعشره علشان دي مــــش عشرة يوم
شوف روحي بتقولها ازاي : ب فتحه با بحبك
شوف قلبي بيتهجا ازاي : ب كسره بي بشده
ب فتحه با باحبك .. ب كسره بي بشده
ب فتحه با باحبك..ب كسره بي بشده
ر ضمه روحي .. روحي جنبك`
},
"batwanes-beek":{
"audioUrl":"https://serv100.albumaty.com/dl/waw/warda/Batwanes_Beek.mp3",
"lyrics":`بتونس بيك وانت معايا
بتونس بيك وبلاقي بقربك دنيايا
لما تقرب انا بتونس بيك
ولما بتبعد انا بتونس بيك
وخيالك بيكون ويايا ويايا
وان جاه صوتك صوتك بيونسني
وهواك فى البعد بيحرسني
والشوق يناديلك جوايا
وانا وانا وانا وانا وانا وانا
انا بتونس بيك وانت معايا
بتمر ساعات بعد لقانا
والروح لوجودك عطشانه
توحشني عينيك
وبلاقي الدنيا بقت فاضيه
مع انو الناس رايحه وجايه
وانا بحلم بيك
على طول فى خيالي بناديلك
وبقول يا تجيني يا حاجيلك
من غير مواعيد
ويا دوبك وف نفس الثانيه
بلاقيك قدامي يا عينيه
والايد بالايد
لماتقرب انا بتونس بيك
ولما بتبعد انا بتونس بيك
والشوق يناديلك جوايا
وانا وانا وانا وانا وانا
بتونس بيك وانت معايا
وساعات بتمنى اني اشوفك
او لحد اشوف منك طيفك
مع حلم جميل
وما بين لحظه وبين الثانيه
اسمع صوتك مالي الدنيا
وف عز الليل
انت اللي بتسعد اوقاتي
وتاثر على كل حياتي اجمل تاثير
ارجوك ما تسبني وحديه
وان غبت ولو لحد شويه كلمني كتير
لما تقرب انا بتونس بيك
ولما بتبعد انا بتونس بيك
والشوق يناديلك جوايا
وانا وانا وانا وانا....
بتونس بيك وانت معايا`
},
"haremt-ahebak":{
"audioUrl":"https://abd.albumaty.com/uploads/songs/Warda/7aramt.A7ebak/01.7arramt A7ebak.mp3",
"lyrics":`حرمت احبك ما تحبنيش
وابعد بقلبك وسيبنى اعيش
ولا تشاغلنى ولا تحايلني
بعد اللى قلته واللى عملته
حرمت احبك ما تحبنيش
ظلمت قلبى وتقول بريء
وسايبنى وحدى وسط الطريق
عايز حياتك وذكرياتك
عشان ما تخسرش اى شيء
ولا تشاغلنى ولا تحايلني
بعد اللى قلته واللى عملته
حرمت احبك ما تحبنيش
ما اعرفش انت حبيتنى ليه
ولا انت حبيتنى ولا ايه
ولا انت فاكر ان انت قادر
وقلبى ملكك تحكم عليه
ولا تشاغلنى ولا تحايلني
بعد اللى قلته واللى عملته
حرمت احبك ما تحبنيش
حرمت احبك ما تحبنيش
وابعد بقلبك وسيبنى اعيش
ولا تشاغلنى ولا تحايلني
بعد اللى قلته واللى عملته
حرمت احبك ما تحبنيش`
},
"nar-el-ghera":{
"audioUrl":"https://dl.nghmaty.com/s1/233532MX.mp3",
"lyrics":`جرب نار الغيرة
جرب نار الغيرة
وقولي، قولي، إيه رأيك رأيك
جرب ووصفلي
(جرب نار الغيرة (جرب
(جرب نار الغيرة (جرب
(وقولي (قولي) قولي (قولي
إيه رأيك (آه) رأيك (آه) جرب ووصفلي
جرب ليلك يبقى نهار ليلك يبقى نهار
تحتك شوك وعيونك نار عيونك نار
(جرب ليلك يبقى نهار (ليلك يبقى نهار
(تحتك شوك وعيونك نار (عيونك نار
تحتك شوك وعيونك نارعيونك نار جرب
(جرب نار الغيرة (جرب
جرب نار الغيرة
(وقولي (قولي) قولي (قولي
إيه رأيك، رأيك جرب ووصفلي
يا ما الغيرة خدتني، قدامك وجابتني
وإنت في ناري فايتني، ولا حاسس إيه بيّ
أتاريك مش على بالك أو غيرتي بتحلى لك
قلت أذوقها لك و تجربها شوية
يا ما الغيرة خدتني، قدامك وجابتني
وإنت في ناري فايتني، ولا حاسس إيه بيّ
أتاريك مش على بالك أو غيرتي بتحلى لك
قلت أذوقها لك و تجربها شوية و تجربها شوية
جرب ليلك يبقى نهار ليلك يبقى نهار
تحتك شوك وعيونك نارعيونك نار
(جرب ليلك يبقى نهار (ليلك يبقى نهار
(تحتك شوك وعيونك نار (عيونك نار
تحتك شوك وعيونك نار عيونك نار جرب
(جرب نار الغيرة (جرب
(جرب نار الغيرة (جرب
(وقولي (قولي) قولي (قولي
إيه رأيك (آه) رأيك (آه) جرب ووصفلي
سبتك مرة تشوفني، في عيون واحد شافني
لا أعرفه ولا يعرفني وبيتقرب ليّ
شفت في عينك نظرة، فيها الغيرة المرة
كده من أول مرة، طيب ذوق الثانية
سبتك مرة تشوفني، في عيون واحد شافني
لا أعرفه ولا يعرفني وبيتقرب ليّ
شفت في عينك نظرة، فيها الغيرة المرة
كده من أول مرة، طيب ذوق الثانية
طيب ذوق الثانية
جرب ليلك يبقى نهار ليلك يبقى نهار
تحتك شوك وعيونك نار عيونك نار
(جرب ليلك يبقى نهار (ليلك يبقى نهار
(تحتك شوك وعيونك نار (عيونك نار
تحتك شوك وعيونك نارعيونك نار جرب
جرب نار الغيرة
جرب نار الغيرة
(وقولي (قولي) قولي (قولي
إيه رأيك (آه) رأيك (آه) جرب ووصفلي`
},
"wehyat-eineik":{
"audioUrl":"https://cdn1.esm3.com/music/162/shadia39.mp3",
"lyrics":`وحياة عينيك وفداها عينيّ أنا بحبك قد عينيّ
وحياة عينيك وفداها عينيّ أنا بحبك قد عينيّ
لاء قد روحي لاء، لاء شوية
طب قد عمري برضه شوية
حيرتني توهتني غلبتني وياك كده ليه
نسيتني كنت حقول لك إيه
آه وحياة عينيك وفداها عينيّ أنا بحبك قد عينيّ
ولا حد قبلك فات على قلبي
ولا حد بعدك يملا عينيّ يا عينيّ
كنت بخاف من حبك من ظلمك لحبايبك
لكن غصبٍ عني قلبي عملها وحبك
كنت بخاف من حبك من ظلمك لحبايبك
لكن غصبٍ عني قلبي عملها وحبك
ماقدرش ما أحبكش وحياتك ماقدرش
ماقدرش ما أحبكش وحياتك ماقدرش
ماقدرش ما أحبكش وحياتك ماقدرش
ماقدرش ما أحبكش وحياتك ماقدرش
في إيديك قوة تهد جبال في إيديك قوة
وعليك صبر وطولة بال وعينيك حلوة
في إيديك قوة تهد جبال في إيديك قوة
وعليك صبر وطولة بال وعينيك حلوة
ماقدرش ما أحبكش وحياتك ماقدرش
ماقدرش ما أحبكش وحياتك ماقدرش
عايز تخاصمني خاصمني بس إوعى تبعد عني
عايز تصالحني تعالى قبل الشوق ما يجنني
عايز تخاصمني خاصمني بس إوعى تبعد عني
عايز تصالحني تعالى قبل الشوق ما يجنني
عارفة إنك طيب هتجيني قريب
ولّا هتنده لي وأقول لك طيب يا عينيّ`
},
"asmarani-el-loon":{
"audioUrl":"https://dl.nghmaty.com/s2/214b613L.mp3",
"lyrics":`اه يا اسمراني اللون حبيبي الاسمراني
يا عيوني ناسياني عيون حبيبي الاسمراني
آه تحت الرمش عتاب وحنين وعذاب وعيون ما تنام
آه دقت معاك طعم الايام دلوقتي تغيب يا سلام
جوني سالوني جوبتهم عني دموع عيني
علشانك امشيها بلاد حبيبي يا اسمراني من غير ولا ميه ولا زاد يا حبيبي يا اسمراني
اه ياللي عيونك شمعه وضحكه وبحر و انسان صيف
اه انت رسيت وانا وسط الشوق حيران من غير مأديف
جوني سالوني جاوبتهم عني دموع عيني جوني سالوني جاوبتهم عني دموع عيني
يا طير يامسافر لبعيد روح قول للأسمراني
ليه سافر ونسي المواعيد يا حبيبي يا اسمراني
ليه وانت تحس الشوق اكتر مني وقلبك عطشان
ليه وانت قايلي ان غبت يغيب من الدنيا احلى مكان
جوني سالوني جاوبتهم عني
دموع عيني
قالو قولت دوايا عيون حبيبي ياسمرانى
بتغرقنى بسحر اللون ياحبيبى ياسمرانى
قالو قولت دوايا عيون حبيبي ياسمرانى
بتغرقنى بسحر اللون حبيبى ياسمرانى
اه يا اسمراني اللون حبيبي الاسمراني`
},
"in-rah-menak-ya-ain":{
"audioUrl":"https://dl.nghmaty.com/s2/135m86ZC.mp3",
"lyrics":`ان راح منك يا عين هيروح من قلبى فين
ده القلب يحب مره ميحبش مرتين
ميحبش مرتين
الحب اللى فى قلوبنا الناس فاكرينه ايه
ده شاغلنا مهما تبنا و الا حلفنا عليه
ومهما بعدنا عنه نسيانه اقوا منه
و تخافى ليه يا عين هيروح من قلبى فين
ده القلب يحب مره ميحبش مرتين
ميحبش مرتين
وحياة اللى جرالى وياه من غير معاد
لأسهره الليالى و احرمه البعاد
و اطفى بناره نارى و اخلص منه تارى
و لا يهمك يا عين هيروح من قلبى فين
ده القلب يحب مره ميحبش مرتين
ميحبش مرتين
اياه يقسا عليّا اياه ينسا اللى كان
لسه الليالى جايه و اكتر من زمان
و يا حيرته آه يا ويله فى نهار الشوق و ليله
خليه يروح يا عين هيروح من قلبي فين
ده القلب يحب مره ميحبش مرتين
ميحبش مرتين`
},
"ya-habibty-ya-masr":{
"audioUrl":"https://serv100.albumaty.com/songs_2020/Albumaty.Com_shadyt_ya_hbybty_ya_msr.mp3",
"lyrics":`يابلادى
يا احلى البلاد يا بلادى
فداكى انا والولاد يا بلادى
بلادى يا حبيبتى يا مصر يا مصر
يـــــــــا مصر
ما شفش الامل فى عيون الولاد
وصبايا البلد
ولا شاف العمل سهران فى البلاد
والعزم اتولد
ولا شاف النيل فى احضان الشجر
ولا سمع مواويل
فى ليالى القمر
اصله معداش على مصر
يا حبيبتى يا مصر يا مصر
يا بلادى يا احلى البلاد يا بلادى
فداكى انا والولاد يا بلادى
بلادى
مشفش الرجال السمر الشداد
فوق كل المحن
ولا شاف العناد فى عيون الولاد
وتحدى الزمن
ولا شاف اصرار فى عيون البشر
بيقول احرار ولازم ننتصر
اصله معداش على مصر
يا حبيبتى يا مصر يا مصر
يا حبيبتى يامصر
يا بلادى ياحلى البلاد يابلادى
فداكى انا والولاد يا بلادى
يا حبيبتى يا مصر يا مصر`
},
"alayk-salat-allah":{
"audioUrl":"https://dl.nghmaty.com/s1/82pw99x5.mp3",
"lyrics":`عليك صلاة الله وسلامه .. شفاعة يا جد الحسنين
ده محملك رجعت أيامه .. هنية واتمليت به العين
كرامة لله يا قاصد مكة ونيتك بالكعبة تطوف
تبوسلي فيها تراب السكة أمانة من مؤمن ملهوف
سالت دموعه وطال دعاه .. في يوم خشوعه ينول مناه
دي قبلتك يا نبي قدامه .. عليك صلاة الله وسلامه
وامتى عيني تشوف منظركم يا ماذنتين فوق الحرمين
واطول مطال حجاج اتباركم وشربوا من زمزم بقين
وفي المدينة نالوا القبول .. بنور نبينا طه الرسول
يا بخت زواره باكرامه .. عليك صلاة الله وسلامه
يا ما أسعد اللي يقف ويكبر على منى وعرفات لله
ويحذف الجمرات ويعبر تايب نصوح متمني هداه
غفر ذنوبه مدى الحياة .. وعاش ينوبه ثواب تقاه
في جاه نبي الهدى ومقامه .. عليك صلاة الله وسلامه`
},
"qariat":{
"audioUrl":"https://serv100.albumaty.com/dl/3en/abd-elhalim/singels/57.Kareaat_Al_Fengan.mp3",
"lyrics":`جلست والخوف بعينيها .. تتـأمـل فنجـانى الـمقلوب
قالت يا ولدى لا تحـزن .. الحـب علـيك هـو الـمكتـوب
يا ولدى .. قـد مات شهيــداً .. من مات فـداء للمحبـوب ياولدى ياولدي
بـصرت بصرت ونجـمت كثــــير لكنى لم أقرأ أبـــــــداً
فنجان يشبـــــــه فنــــــــــجانك
بصرت بصرت ونجـمت كثـــــــير لكنى لم أعرف أبــــــداً
أحـــزان تشــــبه أحــــزانك
مقدورك أن تمضى أبــدا فـى بـحر الحب بغيـر قلــوع
وتكـــون حـــياتك طـــول العمـــر كتاب دمـــــوع
مقدورك أن تبقى مسجـــون بيــن المـاء وبيـن النـــــار
فبرغم كل حرائقه .. وبرغم كل سوابقه
وبرغــــم الحزن الساكـــن فيـــنا ليل نهار
وبرغم الـريح وبـرغـــم الـجو المـاطر والإعصــــار
الحـــب سيبقــــى يـــــا ولــدى أحلـــى الأقــــدار ياولدى ياولدي
بحياتك يا ولدى إمرأة عيناها سبحان المعبـــود .. فمهــا مـرسـوم كـالـعنقـــود
ضحكتها أنــغام وورود .. والشـعر الـغجرى المـجنـون
يسافـر فى كل الدنــــيا قد تغدو إمرأة ياولدى يهواها القلب هيا الدنيا
لـكن سمـاءك ممطــــرة وطـــريقـك مـســدود
فحبيبــة قلبك يا ولدى نائمــــــة فى قصـــــر مرصــود
من يدخل حجرتها من يطلــب يدها من يدنــو من سور حديقتــها
مـــن حــاول فك ضفائـرها مفقــود
ستفتش عنــها يا ولدى فى كل مكان .. وستسأل عنها مـوج البــحر
وتــــسأل فيــــروز الشـــطآن
وتجوب بحارا وبحارا .. وتفيض دموعك أنــهار .. وسيكبر حزنك لحد يبقا شجر
وسترجع يوم يا ولدى مهزوم مكسور الوجدان .. وستعرف بعد رحيل العمـــر
بأنك كنــت تـــطارد خيط دخان
فحبيبــة قلبك ليس عندها أرض أو وطن أو عنـــوان
ما أصعب يا ولدى أن تهوى امراةً ليس ليها عنوان
ليس ليها عنوان ياولدى ياولدي`
}
};

const worksCounts={"wahab":252,"rihani":71,"fawzi":67,"badie":106,"kassar":40,"asia":36,"nagat":76,"aziza":29,"meligy":245,"ibrahimlama":26,"karim":18,"estefan":40,"fatmarushdi":33,"wagdi":53,"zaki":58,"bahiga":15,"sunbati":106,"bayram":72,"togo":27,"zakaria":34,"wahbi":82,"nabulsi":47,"mary":15,"zeinabsidki":10,"hussein":59,"tahia":188,"mounira":117,"bashara":45,"ferdos":27,"rami":82,"barakat":151,"hassanfayek":58,"badrlama":13,"zeinat":64,"umm":166,"niazi":132,"riyadkasabgi":23,"raqia":11,"abbasfares":35,"zakitalimat":1,"ahmedbadrakhan":39,"abdelghanisayed":9,"ragaaabdo":7,"mimishakib":31,"samiha":184,"amina":37,"zouzounabil":25,"laila":82,"ahmedsalem":8,"mahmoudzulfikar":49,"husseinfawzi":38,"ismail":126,"asmahan":34,"faten":79,"ezz":41,"qasabgi":32,"aqilarateb":24,"farid":200,"samia":64,"kasri":28,"marimounib":27,"nawira":11,"madiha":98,"yahyashahin":40,"lailafawzy":23,"ahmedkamelmorsi":16,"elsayedbeder":32,"naji":7,"fathia":12,"ibrahimhamouda":6,"shafiknour":13,"aminasherif":3,"kahlawy":11,"abdelazizmahmoud":13,"shokoko":96,"sabah":82,"nouralhoda":19,"gamalmadkour":11,"emad":261,"abdelmotaleb":9,"abbasbalidi":6,"karem":44,"abuseif":33,"faridshawqi":367,"shadia":220,"hind":89,"hassan":76,"soadmekawy":16,"badiaasadek":1,"azizahilmy":32,"naima":26,"kamalshennawy":93,"warda":447,"rushdy":160,"soadmohamed":21,"shoukry":194,"magda":74,"horreya":4,"fatin":71,"sanaa":168,"faydakamel":1,"salahmansour":15,"huda":246,"nouraldemerdash":12,"chahine":52,"zahraelola":37,"mazhar":139,"madbouly":159,"monemibrahim":52,"mariam":91,"kamelsheikh":27,"mohandes":142,"najah":95,"samira":15,"monir":100,"kandil":2,"halim":163,"mougy":102,"atefsalem":37,"omar":85,"ahmedramzy":37,"nazim":19,"tawil":70,"zubaida":33,"zulfikar":141,"hossameldinmostafa":57,"jahin":63,"lobna":26,"yousseffakhr":24,"baligh":238,"fayza":59,"nadia":72,"mursi":75,"soheirbabli":7,"mahasabry":9,"soad":95,"moharam":33,"husseinsayed":4,"tawfik":63,"nazek":1,"hassanyoussef":61,"qabbani":93,"magdakhatib":25,"lailataher":17,"mekawy":55,"mahmoudmorsy":90,"nagdyhafez":12,"aliismail":29,"nabiela":46,"abubakr":28,"shwikar":32,"samirghanem":66,"georges":12,"amin":14,"mohamedreda":43,"eldeif":6,"abdullahghaith":8,"adlelemam":111,"youssefshaban":51,"samirsabry":50,"salahkabil":40,"nadiaelgendy":23,"adelaadham":44,"madihakamel":55,"husseinkamal":24,"bousi":44,"shams":19,"nour":143,"mohamedawad":33,"nahed":51,"hassanmostafa":37,"abdelrahmanelabnoudi":2,"mervat":72,"mohamedroshdy":3,"naglaa":47,"shadi":7,"galalsharqawy":5,"ezzat":37,"husseinfahmy":72,"aidaelshaer":10,"soheirramzy":59,"saidsaleh":83,"salahsaadany":36,"mahmoudyassin":92,"saadarafa":6,"ahmedzaki":40,"alibadrakhan":9,"abdullahfarghaly":10,"karima":8,"mohamedsultan":8,"mahmoudabdelaziz":64,"abuzahra":8,"imam":35,"gamel":47,"younes":41,"hady":6,"mohamedsabry":9,"ahmedbadir":45,"hamdyghaith":12,"mahmoudelgendy":28,"yousseffrances":2,"abdelwahabmohamed":2,"shahrazad":16,"habrouk":14,"abdelazimmohamed":7,"kamelkhalai":14,"mahmoudsharif":15,"fouadnagm":2,"kamelshennawy2":10,"samirwalidin":1,"sayeddarwish":3,"saadardash":2,"alia":1,"salehabdelhay":1,"fathyqora":2,"nemat":2,"mohamedhamza":4,"abdelfattahmostafa":1,"ahmedshafikkamel":1,"ahmedabdelkader":1,"sayedesmail":1,"mahmoudhassanismail":1,"lailanazmy":1,"maamounshennawy":3,"zakimurad":10,"nagridi":10,"ahmedsodky":12,"helmybaker":4,"salehgawdat":2,"salahabdelsabour":9,"alimahmoudtaha":8,"fouadhadad":12,"abouelilamohamed":2,"daoudhosny":4,"sayedshehab":16};
const addedArtists=[
{"id":"adlelemam","ar":"عادل إمام","en":"Adel Emam","y":"مواليد ١٩٤٠","k":"act","r":["act"],"t":"ممثل مصري لُقّب بـ«الزعيم»، جمع الكوميديا بالسينما السياسية والاجتماعية على مدى ستة عقود.","w":[],"bio":["وُلد عادل محمد إمام في ١٧ مايو ١٩٤٠، وبدأ حياته الفنية في مطلع الستينيات، فظهر في أدوار صغيرة قبل أن يصبح واحدًا من أكثر الممثلين شعبية في مصر والعالم العربي.","قدّم في بداية صعوده أعمالًا جمعت الكوميديا بالرومانسية، مثل «مراتي مدير عام» (١٩٦٦) و«كرامة زوجتي» (١٩٦٧) و«عفريت مراتي» (١٩٦٨)، ثم اتسعت أدواره إلى الكوميديا ذات الطابع السياسي والاجتماعي.","بلغ رصيده نحو ١٢٦ فيلمًا و١٦ مسلسلًا و١١ مسرحية، ومن مسرحياته «مدرسة المشاغبين» (١٩٧١) و«شاهد ما شفش حاجة» (١٩٧٦)."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A7%D8%AF%D9%84_%D8%A5%D9%85%D8%A7%D9%85","https://en.wikipedia.org/wiki/Adel_Emam"]},
{"id":"nour","ar":"نور الشريف","en":"Nour El-Sherif","y":"١٩٤٦ – ٢٠١٥","k":"act","r":["act"],"t":"ممثل ومنتج ومخرج مصري، من أبرز وجوه السينما المصرية الحديثة، ولُقّب بـ«صائد الجوائز».","w":[],"realName":"محمد جابر محمد عبد الله","nickname":"صائد الجوائز","bio":["وُلد محمد جابر محمد عبد الله، المعروف بنور الشريف، في ٢٨ أبريل ١٩٤٦، وتوفي في ١١ أغسطس ٢٠١٥. عمل ممثلًا ومنتجًا ومخرجًا، ويُعد من أهم من جسّد الشخصية المصرية بصورها الاجتماعية المختلفة على الشاشة.","قدّم أعمالًا في السينما والتلفزيون والمسرح، وله سبعة أفلام في قائمة أفضل مئة فيلم مصري في استفتاء النقاد عام ١٩٩٦، وحصل على جوائز عديدة حتى لُقّب بـ«صائد الجوائز».","من أعماله السينمائية «مدرسة المشاغبين» (١٩٧٣) مع ميرفت أمين وعبد المنعم مدبولي، وقدّم في التلفزيون أعمالًا درامية وتاريخية واسعة الانتشار."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D9%88%D8%B1_%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81","https://en.wikipedia.org/wiki/Nour_El-Sherif"]},
{"id":"husseinfahmy","ar":"حسين فهمي","en":"Hussein Fahmy","y":"مواليد ١٩٤٠","k":"act","r":["act"],"t":"ممثل مصري خرج من المعهد العالي للسينما، وعمل بين السينما والمسرح والتلفزيون منذ الستينيات.","w":[],"birthPlace":"القاهرة","bio":["وُلد حسين فهمي في القاهرة في ٢٢ مارس ١٩٤٠، وتخرّج في المعهد العالي للسينما عام ١٩٦٣، ثم درس الإخراج في جامعة كاليفورنيا بالولايات المتحدة.","اكتشفه المخرج حسن الإمام ممثلًا، فأرجأ مشروعه في الإخراج ليعمل بين السينما والمسرح والتلفزيون. من مسرحياته «أهلاً يا بكوات» و«إمبراطور عماد الدين» و«سحلب» و«كعب عالي».","ومن أعماله التلفزيونية «ألف ليلة وليلة» و«المال والبنون»، وظل حاضرًا على الشاشة عبر أجيال مختلفة من المشاهدين."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%8A%D9%86_%D9%81%D9%87%D9%85%D9%8A","https://en.wikipedia.org/wiki/Hussein_Fahmy"]},
{"id":"mahmoudyassin","ar":"محمود ياسين","en":"Mahmoud Yassin","y":"١٩٤١ – ٢٠٢٠","k":"act","r":["act"],"t":"ممثل مصري عُرف بالأدوار الدرامية والنفسية والرومانسية، وبحضور بارز في الدراما التاريخية والدينية.","w":[],"birthPlace":"بورسعيد","bio":["وُلد محمود ياسين في ٢ يونيو ١٩٤١ بمدينة بورسعيد، وكان والده موظفًا في هيئة قناة السويس، وعاشت الأسرة في فيلا تابعة للشركة قبل أن تتغير أحوالها بعد قرارات التأميم في الخمسينيات.","عمل في السينما والتلفزيون المصريين، وعُرف بأدواره الدرامية والنفسية والرومانسية، كما جسّد أدوارًا بارزة في المسلسلات ذات الطابع الديني والتاريخي.","توفي في ١٤ أكتوبر ٢٠٢٠، بعد مسيرة امتدت نحو نصف قرن بين السينما والمسرح والتلفزيون."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D9%8A%D8%A7%D8%B3%D9%8A%D9%86","https://en.wikipedia.org/wiki/Mahmoud_Yassin"]},
{"id":"ahmedzaki","ar":"أحمد زكي","en":"Ahmed Zaki","y":"١٩٤٦ – ٢٠٠٥","k":"act","r":["act"],"t":"ممثل ومنتج مصري، عُرف بقدرته على تقمّص الشخصيات، وبأدواره التراجيدية والدرامية.","w":[],"realName":"أحمد زكي متولي عبد الرحمن بدوي","bio":["وُلد أحمد زكي متولي عبد الرحمن بدوي في ١٨ نوفمبر ١٩٤٦، وتخرّج في المعهد العالي للفنون المسرحية قسم تمثيل وإخراج عام ١٩٧٣ بتقدير امتياز.","بدأ في أدوار صغيرة على المسرح، ثم عُرف بقدرته على تقمّص الشخصية وبكثافة ظهوره على الشاشة، ويُعتبر واحدًا من أكثر الممثلين موهبة في الأدوار الدرامية والتراجيدية.","توفي في ٢٧ مارس ٢٠٠٥، بعد أن جمع بين السينما والمسرح والتلفزيون، وشارك في مسرحية «مدرسة المشاغبين» (١٩٧١) ومسرحية «العيال كبرت» (١٩٧٩)."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%B2%D9%83%D9%8A","https://en.wikipedia.org/wiki/Ahmed_Zaki_%28actor%29"]},
{"id":"mahmoudabdelaziz","ar":"محمود عبد العزيز","en":"Mahmoud Abdel Aziz","y":"١٩٤٦ – ٢٠١٦","k":"act","r":["act"],"t":"ممثل مصري تنقّل بين الرومانسية والكوميديا والدراما الوطنية، ومن أشهر أعماله التلفزيونية «رأفت الهجان».","w":[],"bio":["وُلد محمود عبد العزيز في ٤ يونيو ١٩٤٦، وتوفي في ١٢ نوفمبر ٢٠١٦. بدأ في السبعينيات بأدوار رومانسية وشبابية، ثم أصبح نجمًا بارزًا في الثمانينيات.","قدّم في الثمانينيات أفلامًا جمعت الكوميديا والدراما الاجتماعية، مثل «الكيف» و«الشقة من حق الزوجة»، ثم رسّخ مكانته كرمز للدراما الوطنية في مسلسل «رأفت الهجان».","اتجه في مراحل لاحقة إلى أدوار أكثر نضجًا، وظل حاضرًا في السينما والتلفزيون حتى وفاته."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2","https://en.wikipedia.org/wiki/Mahmoud_Abdel_Aziz"]},
{"id":"hassanyoussef","ar":"حسن يوسف","en":"Hassan Youssef","y":"١٩٣٤ – ٢٠٢٤","k":"act+dir","r":["act","dir"],"t":"ممثل ومخرج مصري اشتهر في الستينيات بأدوار «الولد الشقي»، ثم اتجه إلى الإخراج في السبعينيات.","w":[],"birthPlace":"السيدة زينب، القاهرة","bio":["وُلد حسن يوسف في ١٤ أبريل ١٩٣٤ بحي السيدة زينب في القاهرة، وتوفي في ٢٠٢٤. اشتهر في الستينيات من القرن العشرين بأدوار «الولد الشقي».","تزوج في بداية حياته الأسرية الفنانة لبلبة عام ١٩٦٤ واستمر الزواج ثماني سنوات، ثم تزوج الفنانة شمس البارودي عام ١٩٧٢ حتى وفاته.","اتجه إلى الإخراج في السبعينيات، فمثّل وأخرج عددًا من الأفلام، وظل اسمه مرتبطًا بجيل الستينيات في السينما المصرية."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%86_%D9%8A%D9%88%D8%B3%D9%81_%28%D9%85%D9%85%D8%AB%D9%84%29","https://en.wikipedia.org/wiki/Hassan_Youssef_%28actor%29"]},
{"id":"ahmedramzy","ar":"أحمد رمزي","en":"Ahmed Ramzy","y":"١٩٣٠ – ٢٠١٢","k":"act","r":["act"],"t":"ممثل مصري اشتهر بأدوار الشاب الوسيم خفيف الظل في أفلام الخمسينيات والستينيات.","w":[],"birthPlace":"الإسكندرية","bio":["وُلد أحمد رمزي في الإسكندرية في ٢٣ مارس ١٩٣٠، وكان والده الطبيب المصري محمود بيومي ووالدته الاسكتلندية هيلين مكاي، وتوفي في ٢٨ سبتمبر ٢٠١٢.","درس في مدرسة الأورمان ثم كلية فيكتوريا، والتحق بعدها بكلية الطب مثل والده وأخيه الأكبر، لكنه لم يكمل الطريق الطبي واتجه إلى التمثيل.","اشتهر بأدوار الشاب الوسيم الشقي خفيف الظل في أفلام ناجحة، منها «إشاعة حب» (١٩٦٠) و«الوسادة الخالية» (١٩٥٧)."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%B1%D9%85%D8%B2%D9%8A","https://en.wikipedia.org/wiki/Ahmed_Ramzy"]},
{"id":"ezzat","ar":"عزت العلايلي","en":"Ezzat El Alaili","y":"١٩٣٤ – ٢٠٢١","k":"act","r":["act"],"t":"ممثل مصري من جيل الستينيات، بدأ سينمائيًا بـ«رسالة من امرأة مجهولة» واشتهر بـ«الأرض».","w":[],"birthPlace":"باب الشعرية، القاهرة","bio":["وُلد عزت العلايلي في ١٥ سبتمبر ١٩٣٤ بحي باب الشعرية بالقاهرة، وتوفي في ٥ فبراير ٢٠٢١. حصل على بكالوريوس المعهد العالي للفنون المسرحية عام ١٩٦٠.","لم يبدأ التمثيل فور تخرجه لأنه تكفّل برعاية أخواته الأربعة بعد وفاة والده، فعمل فترة معدّ برامج تلفزيونية، حتى جاءته الفرصة في فيلم «رسالة من امرأة مجهولة» عام ١٩٦٢.","تعددت أدواره بين السينما والمسرح والتلفزيون، ويُذكر خصوصًا بدوره في فيلم «الأرض» (١٩٧٠) عن رواية عبد الرحمن الشرقاوي."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%B2%D8%AA_%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%8A%D9%84%D9%8A","https://en.wikipedia.org/wiki/Ezzat_El_Alaili"]},
{"id":"youssefshaban","ar":"يوسف شعبان","en":"Youssef Shaban","y":"١٩٣١ – ٢٠٢١","k":"act","r":["act"],"t":"ممثل مصري عمل بين السينما والتلفزيون والمسرح نحو خمسين عامًا، وكان نقيبًا للممثلين لدورتين.","w":[],"realName":"يوسف شعبان شحاتة شميس","birthPlace":"شبرا، القاهرة","bio":["وُلد يوسف شعبان شحاتة شميس في حي شبرا بالقاهرة في ١٦ يوليو ١٩٣١، وكان والده مصمم إعلانات في «الإجبشيان جازيت»، وتوفي في ٢٨ فبراير ٢٠٢١.","تلقى تعليمه في مدرسة الإسماعيلية ثم مدرسة التوفيقية الثانوية، وبدأ مسيرته الفنية في المسرح قبل أن يتوزع عمله بين التلفزيون والسينما.","كان نقيبًا للممثلين لدورتين متتاليتين من ١٩٩٧ إلى ٢٠٠٣، وقدّم خلال خمسين عامًا أعمالًا تلفزيونية وسينمائية ومسرحية."],"sources":["https://ar.wikipedia.org/wiki/%D9%8A%D9%88%D8%B3%D9%81_%D8%B4%D8%B9%D8%A8%D8%A7%D9%86","https://en.wikipedia.org/wiki/Yousuf_Shaaban_%28actor%29"]},
{"id":"kamalshennawy","ar":"كمال الشناوي","en":"Kamal el-Shennawi","y":"١٩١٨ – ٢٠١١","k":"act","r":["act"],"t":"ممثل مصري قدّم أكثر من مئتي عمل، ويُعد من أعمدة السينما المصرية في القرن العشرين.","w":[],"birthPlace":"ملكال، السودان","bio":["وُلد كمال الشناوي في ٢٦ ديسمبر ١٩١٨ بمدينة ملكال في السودان، التي كانت مع مصر تشكّل المملكة المصرية، ثم انتقل مع والده إلى مصر واستقرا في المنصورة.","قدّم أكثر من مائتي عمل بين السينما والتلفزيون، ويُعد أحد أعمدة السينما المصرية في القرن العشرين.","كان آخر أعماله المشاركة في فيلم «ظاظا» عام ٢٠٠٦، وتوفي في ٢٢ أغسطس ٢٠١١."],"sources":["https://ar.wikipedia.org/wiki/%D9%83%D9%85%D8%A7%D9%84_%D8%A7%D9%84%D8%B4%D9%86%D8%A7%D9%88%D9%8A","https://en.wikipedia.org/wiki/Kamal_el-Shennawi"]},
{"id":"salahkabil","ar":"صلاح قابيل","en":"Salah Kabil","y":"١٩٣١ – ١٩٩٢","k":"act","r":["act"],"t":"ممثل مصري بدأ من مسرح التلفزيون، وأدى أدوار البطولة في السبعينيات.","w":[],"birthPlace":"نوسا الغيط، أجا، الدقهلية","bio":["وُلد صلاح قابيل في ٢٧ يونيو ١٩٣١ بقرية نوسا الغيط في مركز أجا بمحافظة الدقهلية، وتوفي في ٣ ديسمبر ١٩٩٢.","انتقلت أسرته إلى القاهرة فأكمل دراسته الثانوية، والتحق بكلية الحقوق، لكنه تركها لشغفه بالتمثيل ودخل معهد الفنون المسرحية.","بعد تخرجه التحق بفرقة مسرح التلفزيون المصري، وقدّم معها مسرحيات منها «شيء في صدري»، ثم عمل في السينما والتلفزيون."],"sources":["https://ar.wikipedia.org/wiki/%D8%B5%D9%84%D8%A7%D8%AD_%D9%82%D8%A7%D8%A8%D9%8A%D9%84"]},
{"id":"galalsharqawy","ar":"جلال الشرقاوي","en":"Galal El-Sharkawy","y":"١٩٣٤ – ٢٠٢٢","k":"act+dir","r":["act","dir"],"t":"مخرج مسرحي وممثل مصري، أخرج «مدرسة المشاغبين» (١٩٧١)، وله حضور في الدراما التلفزيونية.","w":[],"bio":["وُلد جلال الشرقاوي في ١٤ يونيو ١٩٣٤، وتوفي في ٤ فبراير ٢٠٢٢. حصل على بكالوريوس العلوم من جامعة القاهرة عام ١٩٥٤، ثم دبلوم في التربية وعلم النفس من جامعة عين شمس عام ١٩٥٥.","درس المسرح والإخراج، فنال بكالوريوس المعهد العالي للفنون المسرحية بتقدير امتياز عام ١٩٥٨، ودبلوم إخراج من معهد جوليان برتو للدراما في فرنسا عام ١٩٦٠، ودبلومًا في الإخراج من المعهد العالي للدراسات السينمائية بفرنسا عام ١٩٦٢.","أخرج مسرحية «مدرسة المشاغبين» عام ١٩٧١، ومثّل في مسلسلات منها «ملحمة الحب والرحيل» في الأردن و«المفسدون»."],"sources":["https://ar.wikipedia.org/wiki/%D8%AC%D9%84%D8%A7%D9%84_%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D8%A7%D9%88%D9%8A"]},
{"id":"shams","ar":"شمس البارودي","en":"Shams al-Baroudi","y":"مواليد ١٩٤٥","k":"act","r":["act"],"t":"ممثلة مصرية بدأت في الستينيات باسم «شمس الملوك» ثم اعتزلت التمثيل، ومن نجمات أفلام تلك المرحلة.","w":[],"realName":"شمس الملوك جميل عزت البارودي","birthPlace":"الوراق، القاهرة","bio":["وُلدت شمس الملوك جميل عزت البارودي، المعروفة بشمس البارودي، في ٤ أكتوبر ١٩٤٥ بالوراق في القاهرة.","درست في معهد الفنون المسرحية نحو عامين ونصف، وكان أول أدوارها في مسلسل تلفزيوني بعنوان «العسل المر». بدأت حياتها الفنية في مطلع الستينيات باسم «شمس الملوك»، ثم غيّرت اسم شهرتها إلى شمس البارودي نسبة إلى عائلتها.","تعددت أدوارها في السينما، ثم اعتزلت التمثيل، وهي زوجة الفنان حسن يوسف من عام ١٩٧٢ حتى وفاته."],"sources":["https://ar.wikipedia.org/wiki/%D8%B4%D9%85%D8%B3_%D8%A7%D9%84%D8%A8%D8%A7%D8%B1%D9%88%D8%AF%D9%8A","https://en.wikipedia.org/wiki/Shams_al-Baroudi"]},
{"id":"mervat","ar":"ميرفت أمين","en":"Mervat Amin","y":"مواليد ١٩٤٨","k":"act","r":["act"],"t":"ممثلة مصرية من نجمات السبعينيات والثمانينيات، بدأت من السينما الجامعية ثم أصبحت بطلة للأفلام الكوميدية والرومانسية.","w":[],"birthPlace":"المنيا","bio":["وُلدت ميرفت أمين في ٢٤ نوفمبر ١٩٤٨ بالمنيا، من أب مصري وأم اسكتلندية، وحصلت على ليسانس الآداب قسم اللغة الإنجليزية من جامعة عين شمس.","كانت من أشهر ممثلات السبعينيات والثمانينيات في السينما المصرية، وشاركت في أفلام كوميدية ورومانسية واجتماعية.","من أعمالها فيلم «مدرسة المشاغبين» (١٩٧٣)، حيث أدّت دور المدرّسة عفاف أمام نور الشريف وعبد المنعم مدبولي."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D9%8A%D8%B1%D9%81%D8%AA_%D8%A3%D9%85%D9%8A%D9%86","https://en.wikipedia.org/wiki/Mervat_Amin"]},
{"id":"naglaa","ar":"نجلاء فتحي","en":"Naglaa Fathi","y":"مواليد ١٩٥١","k":"act","r":["act"],"t":"ممثلة مصرية من نجمات السبعينيات، اختار لها اسمها الفني عبد الحليم حافظ.","w":[],"birthPlace":"الفيوم","bio":["وُلدت نجلاء فتحي في ٢١ ديسمبر ١٩٥١ لوالدين مصريين في محافظة الفيوم، وعاشت طفولتها هناك.","اختار لها اسمها الفني الفنان عبد الحليم حافظ، وبدأت العمل في السينما في الستينيات لتتحول في السبعينيات إلى واحدة من نجمات الشاشة.","تزوجت الإعلامي حمدي قنديل من عام ١٩٩٥ حتى وفاته في ٢٠١٨، ولديها ابنة واحدة."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%AC%D9%84%D8%A7%D8%A1_%D9%81%D8%AA%D8%AD%D9%8A","https://en.wikipedia.org/wiki/Naglaa_Fathi"]},
{"id":"nabiela","ar":"نبيلة عبيد","en":"Nabila Ebeid","y":"مواليد ١٩٤٥","k":"act","r":["act"],"t":"ممثلة مصرية اكتشفها عاطف سالم، وحققت أفلامها إيرادات كبيرة في الثمانينيات والتسعينيات.","w":[],"birthPlace":"شبرا، القاهرة","bio":["وُلدت نبيلة عبيد في ٢١ يناير ١٩٤٥ بحي شبرا في القاهرة، في أسرة متوسطة الحال، ونشأت على حب التمثيل ومشاهدة الأفلام في سينما شبرا «بالاس».","اكتشفها المخرج عاطف سالم وقدمها في فيلم «مافيش تفاهم»، ثم قدّمت عددًا كبيرًا من الأفلام في السينما المصرية.","حققت أفلامها إيرادات كبيرة في الثمانينيات والتسعينيات، واستمرت في التمثيل بين السينما والتلفزيون."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%A8%D9%8A%D9%84%D8%A9_%D8%B9%D8%A8%D9%8A%D8%AF","https://en.wikipedia.org/wiki/Nabila_Ebeid"]},
{"id":"nadiaelgendy","ar":"نادية الجندي","en":"Nadia Al-Gindi","y":"مواليد ١٩٤٦","k":"act","r":["act"],"t":"ممثلة مصرية بدأت بفيلم «جميلة» (١٩٥٨)، ثم صارت من نجمات البطولة النسائية في السبعينيات.","w":[],"birthPlace":"الإسكندرية","bio":["وُلدت نادية الجندي في ٢٤ مارس ١٩٤٦، ونشأت في عائلة من الطبقة المتوسطة، وكان أبوها عبد السلام الجندي من أعلام حزب الوفد قبل ثورة ١٩٥٢.","بدأت مشوارها الفني بفيلم «جميلة» عام ١٩٥٨ بدور المجاهدة علياء، بعد مشاركتها في مسابقة ملكة جمال الإسكندرية في السنة الأخيرة من الدراسة الثانوية.","تجاوزت سنوات عملها السينمائي ٦٤ عامًا، وكانت في السبعينيات من أبرز بطلات الأفلام ذات البطولة النسائية."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%A7%D8%AF%D9%8A%D8%A9_%D8%A7%D9%84%D8%AC%D9%86%D8%AF%D9%8A","https://en.wikipedia.org/wiki/Nadia_Al-Gindi"]},
{"id":"madihakamel","ar":"مديحة كامل","en":"Madiha Kamel","y":"١٩٤٨ – ١٩٩٧","k":"act","r":["act"],"t":"ممثلة مصرية بدأت بأدوار صغيرة في الستينيات، ثم وصلت إلى البطولة أمام فريد شوقي.","w":[],"birthPlace":"الإسكندرية","bio":["وُلدت مديحة كامل في ٣ أغسطس ١٩٤٨ بالإسكندرية، وتوفيت في ١٣ يناير ١٩٩٧. انتقلت إلى القاهرة عام ١٩٦٢ والتحقت بكلية الآداب في جامعة عين شمس عام ١٩٦٥.","بدأت مشوارها الفني عام ١٩٦٤ بأدوار صغيرة في السينما والمسرح، وعملت أيضًا في عروض الأزياء، وتدرّجت في الأدوار الثانوية.","حصلت على دور البطولة أمام فنان الشعب فريد شوقي في فيلم «٣٠ يوم في السجن» في أواخر الستينيات."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AF%D9%8A%D8%AD%D8%A9_%D9%83%D8%A7%D9%85%D9%84","https://en.wikipedia.org/wiki/Madiha_Kamel"]},
{"id":"nahed","ar":"ناهد شريف","en":"Nahed Sherif","y":"١٩٤٢ – ١٩٨١","k":"act","r":["act"],"t":"ممثلة مصرية برزت في الأفلام المصرية واللبنانية في الستينيات والسبعينيات.","w":[],"birthPlace":"بني سويف","bio":["وُلدت ناهد شريف في ١ يناير ١٩٤٢ بمحافظة بني سويف، وتوفيت في ٧ أبريل ١٩٨١.","اكتشفها المخرج حسين حلمي المهندس، الذي تزوجته لاحقًا، وقدمها في عدة أفلام، ثم تزوجت بعده الفنان كمال الشناوي.","عملت في السينما المصرية واللبنانية، وشاركت في ١٩٥٨ بفيلم «حبيب حياتي» مع صباح، ثم برزت في الستينيات والسبعينيات."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%A7%D9%87%D8%AF_%D8%B4%D8%B1%D9%8A%D9%81","https://en.wikipedia.org/wiki/Nahed_Sherif"]},
{"id":"soheirramzy","ar":"سهير رمزي","en":"Soheir Ramzi","y":"مواليد ١٩٤٩","k":"act","r":["act"],"t":"ممثلة مصرية ابنة الفنانة درية أحمد، ظهرت طفلة ثم عادت إلى السينما في الستينيات.","w":[],"bio":["وُلدت سهير رمزي في ٢ مارس ١٩٤٩، وهي ابنة الفنانة درية أحمد. كان أول ظهور لها في السينما وهي في السابعة، في فيلم «صحيفة سوابق» عام ١٩٥٦.","توقفت عن العمل الفني أربع سنوات، ثم شاركت بفيلم «البنات والصيف»، وعملت مضيفة جوية ثم عارضة أزياء.","عادت إلى السينما في العشرين من عمرها بفيلم «الناس اللي جوه»، ثم فيلم «ميرامار» عام ١٩٦٩."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%87%D9%8A%D8%B1_%D8%B1%D9%85%D8%B2%D9%8A","https://en.wikipedia.org/wiki/Soheir_Ramzi"]},
{"id":"samira","ar":"سميرة أحمد","en":"Samira Ahmed","y":"مواليد ١٩٣٥","k":"act","r":["act"],"t":"ممثلة ومنتجة مصرية بدأت من الكومبارس في الأربعينيات، ثم صارت من نجمات الخمسينيات والستينيات.","w":[],"birthPlace":"أسيوط","bio":["وُلدت سميرة أحمد في ١٥ نوفمبر ١٩٣٥ لأب يعمل خطّاطًا بمحكمة استئناف في محافظة أسيوط، وهي شقيقة الممثلة الكوميدية خيرية أحمد.","انتقلت مع أسرتها إلى القاهرة وهي صغيرة، وعملت هي وشقيقتها كومبارس مقابل أجر يومي بعد أن تعرّضت الأسرة لأزمة مالية، فبدأت من الأدوار الصغيرة.","سرعان ما انتقلت إلى أدوار أكبر، وعملت ممثلة ومنتجة، وصارت من نجمات الخمسينيات والستينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%85%D9%8A%D8%B1%D8%A9_%D8%A3%D8%AD%D9%85%D8%AF_%28%D9%85%D9%85%D8%AB%D9%84%D8%A9_%D9%85%D8%B5%D8%B1%D9%8A%D8%A9%29"]},
{"id":"bousi","ar":"بوسي","en":"Poussi","y":"مواليد ١٩٥٢","k":"act","r":["act"],"t":"ممثلة مصرية عملت في السينما والتلفزيون والمسرح، ومن أشهر أدوارها التلفزيونية «خالتي صفية والدير».","w":[],"birthPlace":"شبرا، القاهرة","bio":["وُلدت بوسي في ٢٦ نوفمبر ١٩٥٢ بحي شبرا في القاهرة، وتخرجت في كلية التجارة عام ١٩٧٧.","بدأت التمثيل في سن مبكرة، إذ شاركت في مسلسل «جنة الأطفال» وهي في العاشرة، ثم عملت في السينما والتلفزيون والمسرح.","من أبرز أدوارها التلفزيونية «خالتي صفية والدير»، وهي شقيقة الممثلة نورا، وتزوجت الفنان نور الشريف."],"sources":["https://ar.wikipedia.org/wiki/%D8%A8%D9%88%D8%B3%D9%8A","https://en.wikipedia.org/wiki/Poussi"]},
{"id":"lailataher","ar":"ليلى طاهر","en":"Laila Taher","y":"مواليد ١٩٤٢","k":"act","r":["act"],"t":"ممثلة ومذيعة مصرية قدمت أفلامًا ومسلسلات وعملت مقدمة برامج في الستينيات.","w":[],"realName":"شيرويت مصطفى إبراهيم فهمي","bio":["وُلدت شيرويت مصطفى إبراهيم فهمي، المعروفة بليلى طاهر، في ١٣ مارس ١٩٤٢، وكان والدها مهندسًا زراعيًا ووالدتها ربة منزل.","اهتمت أسرتها بتعليمها حتى حصلت على بكالوريوس الخدمة الاجتماعية، وكان من المفترض أن تعمل أخصائية اجتماعية كما كان يخطط والدها.","قدّمت أفلامًا ومسلسلات، وعملت مذيعة ومقدمة برامج في الستينيات."],"sources":["https://ar.wikipedia.org/wiki/%D9%84%D9%8A%D9%84%D9%89_%D8%B7%D8%A7%D9%87%D8%B1","https://en.wikipedia.org/wiki/Laila_Taher"]},
{"id":"karima","ar":"كريمة مختار","en":"Karima Mokhtar","y":"١٩٣٤ – ٢٠١٧","k":"act","r":["act"],"t":"ممثلة مصرية بدأت صوتًا في برنامج «بابا شارو»، وعُرفت بأدوار الأم في السينما والتلفزيون والمسرح.","w":[],"realName":"عطيات محمد البدري","bio":["وُلدت عطيات محمد البدري، المعروفة بكريمة مختار، في ١٦ يناير ١٩٣٤، وتوفيت في ١٢ يناير ٢٠١٧. حصلت على بكالوريوس الفنون المسرحية.","بدأت من برنامج الأطفال الإذاعي «بابا شارو» في الخمسينيات، حيث اشتهرت كصوت إذاعي قادر على تقديم الأعمال الدرامية.","تزوجت المخرج نور الدمرداش وأنجبت منه أربعة أبناء، وشاركت في مسرحية «العيال كبرت» (١٩٧٩) بدور الأم زينب جاد الله."],"sources":["https://ar.wikipedia.org/wiki/%D9%83%D8%B1%D9%8A%D9%85%D8%A9_%D9%85%D8%AE%D8%AA%D8%A7%D8%B1","https://en.wikipedia.org/wiki/Karima_Mokhtar"]},
{"id":"samirghanem","ar":"سمير غانم","en":"Samir Ghanem","y":"١٩٣٧ – ٢٠٢١","k":"act","r":["act"],"t":"ممثل كوميدي مصري، أحد أعمدة «ثلاثي أضواء المسرح» مع جورج سيدهم والضيف أحمد.","w":[],"birthPlace":"الزقازيق","bio":["وُلد سمير يوسف غانم في ١٥ يناير ١٩٣٧، وتوفي في ٢٠ مايو ٢٠٢١. تخرّج في كلية الزراعة بجامعة الإسكندرية، وهناك التقى جورج سيدهم والضيف أحمد.","كوّن الثلاثة فرقة «ثلاثي أضواء المسرح»، وقدّموا على المسرح اسكتشات كوميدية غنائية، من أشهرها «طبيخ الملايكة» و«روميو وجوليت»، ثم قدّموا أفلامًا ومسرحيات.","انحلّت الفرقة بعد وفاة الضيف أحمد عام ١٩٧٠، فواصل سمير غانم وجورج سيدهم العمل معًا، وشارك سمير غانم في فيلم «مدرسة المشاغبين» (١٩٧٣)."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%85%D9%8A%D8%B1_%D8%BA%D8%A7%D9%86%D9%85","https://en.wikipedia.org/wiki/Samir_Ghanem"]},
{"id":"georges","ar":"جورج سيدهم","en":"George Sidhom","y":"١٩٣٨ – ٢٠٢٠","k":"act","r":["act"],"t":"ممثل كوميدي مصري وعضو «ثلاثي أضواء المسرح»، بدأ من فرق التلفزيون المسرحية.","w":[],"birthPlace":"جرجا، سوهاج","bio":["وُلد جورج سيدهم في ٢٨ مايو ١٩٣٨ بمدينة جرجا في محافظة سوهاج، وتوفي في ٢٧ مارس ٢٠٢٠.","تخرّج في كلية الزراعة بجامعة عين شمس عام ١٩٦١ قسم إنتاج حيواني، وحصل على ماجستير في التلقيح الصناعي، وكان يستعد للدكتوراه قبل أن ينشغل بالفن.","بدأ مشواره الفني موظفًا في فرق التلفزيون المسرحية التي تكوّنت مع بدء الإرسال التلفزيوني، ثم شارك مع سمير غانم والضيف أحمد في «ثلاثي أضواء المسرح»، وظهر في فيلم «مدرسة المشاغبين» (١٩٧٣)."],"sources":["https://ar.wikipedia.org/wiki/%D8%AC%D9%88%D8%B1%D8%AC_%D8%B3%D9%8A%D8%AF%D9%87%D9%85","https://en.wikipedia.org/wiki/George_Sidhom"]},
{"id":"eldeif","ar":"الضيف أحمد","en":"El Deif Ahmed","y":"١٩٣٦ – ١٩٧٠","k":"act","r":["act"],"t":"ممثل كوميدي مصري، عضو «ثلاثي أضواء المسرح»، رحل شابًا في ١٩٧٠.","w":[],"birthPlace":"تمي الأمديد، الدقهلية","bio":["وُلد الضيف أحمد الضيف في ١٢ فبراير ١٩٣٦ بمدينة تمي الأمديد في محافظة الدقهلية، وتوفي في ٦ سبتمبر ١٩٧٠.","ظهرت موهبته في التمثيل وهو طالب، فنال جوائز عن أدواره على مسرح الجامعة وعن إخراجه لعدد من أعمال المسرح العالمي.","لم يعرف الشهرة الواسعة إلا بعد تكوينه مع سمير غانم وجورج سيدهم فرقة «ثلاثي أضواء المسرح»، وقد توقفت الفرقة بعد وفاته المبكرة."],"sources":["https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D8%B6%D9%8A%D9%81_%D8%A3%D8%AD%D9%85%D8%AF","https://en.wikipedia.org/wiki/El_Deif_Ahmed"]},
{"id":"adelaadham","ar":"عادل أدهم","en":"Adel Adham","y":"١٩٢٨ – ١٩٩٦","k":"act","r":["act"],"t":"ممثل مصري برع في الشخصيات الدرامية والأدوار الشريرة في السينما المصرية.","w":[],"birthPlace":"الجمرك البحري، الإسكندرية","bio":["وُلد عادل أدهم في ٨ مارس ١٩٢٨ بحي الجمرك البحري في الإسكندرية، وتوفي في ٩ فبراير ١٩٩٦. كان والده موظفًا كبيرًا في الحكومة ووالدته من أصل تركي.","مارس في صباه ألعاب القوى ثم الجمباز، قبل أن يتجه إلى التمثيل.","برع في أداء الشخصيات ذات الطابع الدرامي والأدوار الشريرة، وأدى في أفلام إيطالية أيضًا، ومنها «Come rubammo la bomba atomica» عام ١٩٦٧."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A7%D8%AF%D9%84_%D8%A3%D8%AF%D9%87%D9%85","https://en.wikipedia.org/wiki/Adel_Adham"]},
{"id":"mohamedawad","ar":"محمد عوض","en":"Mohamed Awad","y":"١٩٣٢ – ١٩٩٧","k":"act","r":["act"],"t":"ممثل كوميدي مصري بدأ من مسرح الجامعة بإعادة تقديم مسرحيات نجيب الريحاني.","w":[],"bio":["وُلد محمد عوض في ١٢ يونيو ١٩٣٢، وتوفي في ٢٧ فبراير ١٩٩٧. حصل على ليسانس الآداب من جامعة عين شمس عام ١٩٥٧، ودبلوم المعهد العالي للفنون المسرحية عام ١٩٦٢.","كانت بدايته الحقيقية في مسرح الجامعة، فأنشأ فرقة تمثيل في كلية الآداب قسم الفلسفة وأعاد تقديم مسرحيات نجيب الريحاني.","اشتهر بالأفلام الكوميدية، وشارك في فيلم «مدرسة المشاغبين» (١٩٧٣) بدور مرسي الزناتي."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%B9%D9%88%D8%B6"]},
{"id":"amin","ar":"أمين الهنيدي","en":"Amin El-Heneidi","y":"١٩٢٥ – ١٩٨٦","k":"act","r":["act"],"t":"ممثل كوميدي مصري من أشهر وجوه الكوميديا في المسرح والسينما، بدأ من فرقة نجيب الريحاني.","w":[],"bio":["وُلد أمين الهنيدي في ١ أكتوبر ١٩٢٥، وتوفي في ٣ يوليو ١٩٨٦، ويُعد من أشهر ممثلي الكوميديا المصريين.","انضم في شبابه إلى فرقة نجيب الريحاني ومثّل على مسرحها، ثم التحق بكلية الآداب وشارك في فريق التمثيل، قبل أن ينتقل إلى كلية الحقوق ثم إلى المعهد العالي للتربية الرياضية، حيث تخرّج عام ١٩٤٩ وعمل مدرسًا للتربية الرياضية.","واصل العمل المسرحي والسينمائي إلى جانب عمله في التدريس، وأصبح أحد الأسماء المعروفة في الكوميديا المصرية."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D9%85%D9%8A%D9%86_%D8%A7%D9%84%D9%87%D9%86%D9%8A%D8%AF%D9%8A"]},
{"id":"soheirbabli","ar":"سهير البابلي","en":"Soher El Bably","y":"١٩٣٧ – ٢٠٢١","k":"act","r":["act"],"t":"ممثلة مصرية أتقنت الكوميديا والدراما معًا، وشاركت في «مدرسة المشاغبين» بدور أبلة عفت.","w":[],"birthPlace":"فارسكور، دمياط","bio":["وُلدت سهير حلمي إبراهيم البابلي في ١٤ فبراير ١٩٣٧ بمركز فارسكور في محافظة دمياط، وتوفيت في ٢١ نوفمبر ٢٠٢١، ونشأت في المنصورة حيث كانت أصول عائلتها.","كان والدها معلم رياضيات وناظرًا لمدرسة المنصورة الثانوية العسكرية، وظهرت موهبتها في سن مبكرة.","تميزت في اللونين الكوميدي والدرامي، وأدّت في مسرحية «مدرسة المشاغبين» (١٩٧١) دور المدرّسة عفت عبد الكريم، وهو من أشهر أدوارها."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%87%D9%8A%D8%B1_%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%D9%84%D9%8A","https://en.wikipedia.org/wiki/Soher_El_Bably"]},
{"id":"hassanmostafa","ar":"حسن مصطفى","en":"Hassan Mostafa","y":"١٩٣٣ – ٢٠١٥","k":"act","r":["act"],"t":"ممثل مصري من علامات المسرح الكوميدي، شارك في «مدرسة المشاغبين» و«العيال كبرت».","w":[],"bio":["وُلد حسن مصطفى في ٢٦ يونيو ١٩٣٣، وتوفي في ١٩ مايو ٢٠١٥. التحق بالمعهد العالي للفنون المسرحية وتخرّج فيه عام ١٩٥٧.","يُعد من علامات المسرح الكوميدي المصري، وتدرّج في المسرح من أول السلم حتى أعلى درجاته، وعمل في فرقة إسماعيل يس وفي «الفنانين المتحدين» ومسارح التلفزيون.","من أهم أعماله المسرحية «مدرسة المشاغبين» (١٩٧١) و«العيال كبرت» (١٩٧٩) و«الكدابين قوي» و«أصل وخمسة» و«حواء الساعة ١٢» و«سيدتي الجميلة»."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%86_%D9%85%D8%B5%D8%B7%D9%81%D9%89"]},
{"id":"abubakr","ar":"أبو بكر عزت","en":"Abu Bakr Ezzat","y":"١٩٣٣ – ٢٠٠٦","k":"act","r":["act"],"t":"ممثل مصري مخضرم عمل في المسرح والسينما والتلفزيون، ونال جائزة أحسن ممثل في مهرجان القاهرة السينمائي.","w":[],"birthPlace":"السيدة زينب، القاهرة","bio":["وُلد أبو بكر عزت في ٨ أغسطس ١٩٣٣ بحي السيدة زينب في القاهرة، وتوفي في ٢٧ فبراير ٢٠٠٦.","درس في مدرسة الخديوية الثانوية التي تخرّج منها كثير من الفنانين المصريين، ثم التحق بكلية الآداب قسم الاجتماع، وأخرج أعمالًا مسرحية وهو طالب بالجامعة.","حصل على جائزة أحسن ممثل عام ١٩٩٦ من مهرجان القاهرة السينمائي، وقدّم أعمالًا في المسرح والسينما والتلفزيون."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%A8%D9%88_%D8%A8%D9%83%D8%B1_%D8%B9%D8%B2%D8%AA"]},
{"id":"gamel","ar":"جميل راتب","en":"Gamil Ratib","y":"١٩٢٦ – ٢٠١٨","k":"act","r":["act"],"t":"ممثل مصري بدأ سينمائيًا بـ«أنا الشرق» (١٩٤٦)، وعمل في أفلام أجنبية منها «لورانس العرب».","w":[],"birthPlace":"القاهرة","bio":["وُلد جميل أبو بكر راتب في القاهرة في ١٨ أغسطس ١٩٢٦، وتوفي في ١٩ سبتمبر ٢٠١٨.","بدأ حياته الفنية عام ١٩٤٦ في أول أفلامه «أنا الشرق»، ثم اتجه إلى المسرح، وعاد إلى السينما في منتصف السبعينيات.","قدّم نحو ٦٧ فيلمًا، وشارك في أعمال أجنبية بالإنجليزية والفرنسية من أبرزها «لورانس العرب»، إضافة إلى مسلسلات تلفزيونية عديدة، وكُرّم عدة مرات."],"sources":["https://ar.wikipedia.org/wiki/%D8%AC%D9%85%D9%8A%D9%84_%D8%B1%D8%A7%D8%AA%D8%A8","https://en.wikipedia.org/wiki/Gamil_Ratib"]},
{"id":"tawfik","ar":"توفيق الدقن","en":"Tawfik El-Dekn","y":"١٩٢٣ – ١٩٨٨","k":"act","r":["act"],"t":"ممثل مصري من المسرح القومي، اشتهر بأدوار الشر مع حضور كوميدي، وبدأ بـ«ظهور الإسلام» (١٩٥١).","w":[],"birthPlace":"بركة السبع، المنوفية","bio":["وُلد توفيق الدقن في ٣ مايو ١٩٢٣ بمركز بركة السبع في محافظة المنوفية، وتوفي في ٢٦ نوفمبر ١٩٨٨. حصل على بكالوريوس المعهد العالي للفنون المسرحية عام ١٩٥٠.","بدأ حياته الفنية وهو طالب في المعهد بأدوار صغيرة، حتى شارك في فيلم «ظهور الإسلام» عام ١٩٥١.","التحق بعد تخرجه بالمسرح الحر سبع سنوات، ثم بالمسرح القومي وظل عضوًا فيه حتى إحالته إلى التقاعد. اشتهر بأدوار الشر وإن لم يخلُ أداؤه من الكوميديا."],"sources":["https://ar.wikipedia.org/wiki/%D8%AA%D9%88%D9%81%D9%8A%D9%82_%D8%A7%D9%84%D8%AF%D9%82%D9%86"]},
{"id":"saidsaleh","ar":"سعيد صالح","en":"Saeed Saleh","y":"١٩٤٠ – ٢٠١٤","k":"act","r":["act"],"t":"ممثل كوميدي مصري لُقّب بـ«فتى المسرح»، وعمل في مئات الأفلام والمسرحيات.","w":[],"bio":["وُلد سعيد صالح في ٣١ يوليو ١٩٤٠، وتوفي في ١ أغسطس ٢٠١٤. حصل على ليسانس الآداب عام ١٩٦٠، واكتشفه حسن يوسف الذي قدّمه إلى مسرح التلفزيون.","عمل في أكثر من ٥٠٠ فيلم وأكثر من ٣٠٠ مسرحية، وكان يؤكد في لقاءاته انتماءه للمسرح وتعلقه به، واصفًا نفسه بـ«فتى المسرح».","من أشهر أدواره المسرحية دور مرسي الزناتي في «مدرسة المشاغبين» (١٩٧١)، كما شارك في «العيال كبرت» (١٩٧٩) وفي أعمال سينمائية كثيرة مع عادل إمام."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D8%B9%D9%8A%D8%AF_%D8%B5%D8%A7%D9%84%D8%AD","https://en.wikipedia.org/wiki/Saeed_Saleh"]},
{"id":"younes","ar":"يونس شلبي","en":"Younes Shalaby","y":"١٩٤١ – ٢٠٠٧","k":"act","r":["act"],"t":"ممثل مصري جذب الانتباه بدور منصور في «مدرسة المشاغبين»، وتخصص في شخصية الفتى الأهوج.","w":[],"birthPlace":"المنصورة","bio":["وُلد يونس شلبي في ٣١ مايو ١٩٤١ بميدان الطميهي في المنصورة، وتوفي في ١٢ نوفمبر ٢٠٠٧. درس في المعهد العالي للفنون المسرحية بالقاهرة.","جذب الانتباه في بدايته الفنية بدور منصور في مسرحية «مدرسة المشاغبين» (١٩٧١)، وقدّم بعدها شخصية الفتى الأهوج غير الناضج عقليًا في مسرحيات منها «العيال كبرت» و«حاول تفهم يا زكي».","شارك بأدوار صغيرة في نحو ٧٧ فيلمًا سينمائيًا، وببطولة عدد قليل من الأفلام التي يعتبرها النقاد ذات طابع تجريبي."],"sources":["https://ar.wikipedia.org/wiki/%D9%8A%D9%88%D9%86%D8%B3_%D8%B4%D9%84%D8%A8%D9%8A"]},
{"id":"nadiashokry","ar":"نادية شكري","en":"Nadia Shokry","y":"مواليد ١٩٥٥","k":"act","r":["act"],"t":"ممثلة مصرية عُرفت بشخصية «سحر» في مسرحية «العيال كبرت» (١٩٧٩).","w":[],"bio":["وُلدت نادية شكري في ١٥ يناير ١٩٥٥. رغم أن أدوارها كانت ثانوية وبسيطة، تركت بصمة واضحة في المسرح.","ارتبط اسمها بشخصية «سحر» في مسرحية «العيال كبرت» التي عُرضت على مسرح الليسيه ثم نُقلت إلى بورسعيد حيث صُوّرت، فحققت بها شهرة واسعة.","بدأت التمثيل أثناء الدراسة على مسرح الطفل قبل أن تنتقل إلى المسرح والسينما والتلفزيون."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%A7%D8%AF%D9%8A%D8%A9_%D8%B4%D9%83%D8%B1%D9%8A"]},
{"id":"hady","ar":"هادي الجيار","en":"Hady El-Gayyar","y":"١٩٤٩ – ٢٠٢١","k":"act","r":["act"],"t":"ممثل مصري اشتهر بدور لطفي في «مدرسة المشاغبين»، وعمل في السينما والمسرح والتلفزيون.","w":[],"bio":["وُلد هادي الجيار في ١٥ أكتوبر ١٩٤٩، وتوفي في ١٠ يناير ٢٠٢١. حصل على بكالوريوس المعهد العالي للفنون المسرحية.","كانت أنجح مسرحياته «مدرسة المشاغبين» (١٩٧١) التي أدّى فيها دور لطفي، وظهر في أكثر من سبعة أفلام منها «مقص عم قنديل» عام ١٩٨٥.","اشتهر بتنوع أدواره، واستمر في التمثيل في المسلسلات حتى سنواته الأخيرة، ومنها «سك على إخواتك» و«الاختيار ٢»."],"sources":["https://ar.wikipedia.org/wiki/%D9%87%D8%A7%D8%AF%D9%8A_%D8%A7%D9%84%D8%AC%D9%8A%D8%A7%D8%B1"]},
{"id":"abdullahfarghaly","ar":"عبد الله فرغلي","en":"Abdullah Farghaly","y":"١٩٢٨ – ٢٠١٠","k":"act","r":["act"],"t":"ممثل كوميدي مصري من فرقة «الفنانين المتحدين»، شارك في «مدرسة المشاغبين» وكتب بعض المسرحيات.","w":[],"bio":["وُلد عبد الله فرغلي في ٣ مارس ١٩٢٨، وتوفي في ١٨ مايو ٢٠١٠. حصل على ليسانس الآداب والتربية.","عمل في السينما والمسرح والتلفزيون، وبدأ بمسرحيات عديدة لفرقة «الفنانين المتحدين»، منها «حواء الساعة ١٢» و«سيدتي الجميلة» و«مع خالص شكري» و«سكر زيادة» و«الزيارة انتهت» و«الصول والحرامي» و«حارة الضحك» و«لعبة الزواج».","كتب بعض المسرحيات، وأدّى في «مدرسة المشاغبين» (١٩٧١) دور علام الملواني."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%84%D9%87_%D9%81%D8%B1%D8%BA%D9%84%D9%8A"]},
{"id":"mahmoudelgendy","ar":"محمود الجندي","en":"Mahmoud El-Gendy","y":"١٩٤٥ – ٢٠١٩","k":"act","r":["act"],"t":"ممثل مصري بدأ في السبعينيات، عُرف بحضوره الدرامي وبصوته في غناء المواويل.","w":[],"birthPlace":"أبو المطامير، البحيرة","bio":["وُلد محمود حسين الجندي في ٢٤ فبراير ١٩٤٥ بمركز أبو المطامير في محافظة البحيرة، وتوفي في ١١ أبريل ٢٠١٩. تخرّج في المعهد العالي للسينما.","بدأ حياته الفنية في السبعينيات، وقدّم أفلامًا ومسلسلات ومسرحيات، وكان يشتهر بصوته في غناء المواويل، فكان يقدّم مقاطع غنائية في عدد من أعماله.","قدّم ألبومًا غنائيًا باسم «فنان فقير» عام ١٩٩٠، وصرّح بأنه حاول دخول مجال الغناء لكنه لم يحب استكمال الطريق فيه."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%A7%D9%84%D8%AC%D9%86%D8%AF%D9%8A","https://en.wikipedia.org/wiki/Mahmoud_el-Gendy"]},
{"id":"samirwalidin","ar":"سمير ولي الدين","en":"Samir Waleyeldin","y":"١٩٣٨ – ١٩٧٨","k":"act","r":["act"],"t":"ممثل مصري من فرقة عبد الرحمن الخميسي، أدّى دور الشاويش حسين في «شاهد ما شفش حاجة».","w":[],"bio":["وُلد سمير ولي الدين في ١٠ أغسطس ١٩٣٨ لأب أزهري، وتوفي في ٤ أغسطس ١٩٧٨.","اكتشفه عبد الرحمن الخميسي وضمّه إلى فرقته المسرحية، فعمل في المسرح والسينما، وشارك في تمثيليات منها «نجفة بولاق» و«هارب من الأيام».","من مسرحياته «أصل وصورة» و«زيارة عراقية» و«شفيقة القبطية» و«درب العوالم»، وأدّى دور الشاويش حسين في مسرحية «شاهد ما شفش حاجة» (١٩٧٦)، وشارك في «مدرسة المشاغبين» بدور جابر فراش المدرسة."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%85%D9%8A%D8%B1_%D9%88%D9%84%D9%8A_%D8%A7%D9%84%D8%AF%D9%8A%D9%86"]},
{"id":"nazim","ar":"نظيم شعراوي","en":"Nazim Shaarawy","y":"١٩٢٢ – ٢٠١٠","k":"act","r":["act"],"t":"ممثل مصري بدأ في نهاية الأربعينيات، واشتهر بأدواره المسرحية مع فؤاد المهندس.","w":[],"bio":["وُلد نظيم شعراوي في ١٢ أكتوبر ١٩٢٢، وتوفي في ٣٠ يونيو ٢٠١٠. بدأ مشواره الفني في نهاية الأربعينيات.","في بداية الأربعينيات التحق بمعهد خاص يديره الريجيسير قاسم وجدي، وكانت المحاضرات يلقيها كبار الممثلين المصريين، ثم كان قاسم وجدي يصطحب الطلاب لأداء أدوارهم على المسرح.","عمل في مسرح رمسيس والمسرح القومي، ونال شهرته بأدواره المسرحية مع فؤاد المهندس، ومن أشهرها دوره في «شاهد ما شفش حاجة» (١٩٧٦) و«مدرسة المشاغبين» (١٩٧١)."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%B8%D9%8A%D9%85_%D8%B4%D8%B9%D8%B1%D8%A7%D9%88%D9%8A"]},
{"id":"ahmedbadir","ar":"أحمد بدير","en":"Ahmed Bedier","y":"مواليد ١٩٤٥","k":"act","r":["act"],"t":"ممثل مصري عمل بين المسرح والسينما والتلفزيون والإذاعة، بدأ من مسارح مراكز الشباب.","w":[],"bio":["وُلد أحمد بدير في ٢٠ يونيو ١٩٤٥. حصل على الثانوية العامة عام ١٩٦٦، ثم على الإجازة الجامعية في الآداب من جامعة القاهرة عام ١٩٧٠.","عمل ممثلًا في مسارح مراكز الشباب، ثم مؤلفًا ومخرجًا، قبل أن يعمل ممثلًا في الإذاعة في مسلسلات منها «طائر الليل الحزين» و«الزيني بركات» و«حلم الليل والنهار» و«أبواب».","شارك بعد ذلك في أعمال المسرح والسينما والتلفزيون، وظل حاضرًا في الدراما المصرية عبر أجيال مختلفة."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%A8%D8%AF%D9%8A%D8%B1","https://en.wikipedia.org/wiki/Ahmed_Bedier_%28actor%29"]},
{"id":"aminasherif","ar":"أمينة شريف","en":"Amina Sherif","aliases":["أمنية شريف"],"y":"غير محددة","k":"act","r":["act"],"t":"ممثلة مصرية بدأت من فرقة يوسف وهبي المسرحية، ومثّلت في أكثر من عشرين فيلمًا ثم ابتعدت عن التمثيل.","w":[],"bio":["أمينة شريف ممثلة مصرية اشتهرت بالأعمال المسرحية في فرقة يوسف وهبي، ثم انتقلت إلى السينما.","شاركت في تمثيل أكثر من عشرين فيلمًا، منها «أبو زيد الهلالي» و«غدر وعذاب» و«الطائشة» و«مجد ودموع» و«حرم الباشا» و«ملاك الرحمة» و«الله معنا» و«عمالقة البحار».","ابتعدت عن العمل الفني في أواخر خمسينيات القرن العشرين، ولم تُسجَّل لها عودة إلى التمثيل بعد ذلك."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D9%85%D9%8A%D9%86%D8%A9_%D8%B4%D8%B1%D9%8A%D9%81","https://elcinema.com/person/1057932/"]},
{"id":"estefan","ar":"إستيفان روستي","en":"Stephan Rosti","y":"١٨٩١ – ١٩٦٤","k":"act","r":["act"],"t":"ممثل مصري اشتهر بأدوار «الشرير الظريف» في السينما المصرية.","w":[],"bio":["وُلد استيفانو دي روستي في ١٦ نوفمبر ١٨٩١ من أم إيطالية وأب نمساوي كان سفيرًا للنمسا في القاهرة، وتوفي في ١٢ مايو ١٩٦٤.","انفصل والده عن والدته بسبب مشكلات عمله الدبلوماسي، فعاش طفلًا مع والدته الإيطالية والتحق بمدرسة رأس التين الابتدائية.","عمل في السينما المصرية واشتهر بأدوار الشرير الظريف، وصار من الوجوه المألوفة في أفلام منتصف القرن العشرين."],"sources":["https://ar.wikipedia.org/wiki/%D8%A5%D8%B3%D8%AA%D9%81%D8%A7%D9%86_%D8%B1%D9%88%D8%B3%D8%AA%D9%8A","https://en.wikipedia.org/wiki/Stephan_Rosti"]},
{"id":"bashara","ar":"بشارة واكيم","en":"Bishara Wakim","y":"١٨٩٠ – ١٩٤٩","k":"act+dir","r":["act","dir"],"t":"ممثل ومخرج مصري من رواد المسرح والسينما، عمل في أكثر من ٣٨٠ عملًا مسرحيًا وسينمائيًا.","w":[],"realName":"بشارة يواقيم","birthPlace":"الفجالة، القاهرة","bio":["وُلد بشارة يواقيم، المعروف ببشارة واكيم، في حي الفجالة بالقاهرة في ٥ مارس ١٨٩٠، وتوفي في ٣٠ نوفمبر ١٩٤٩. تعلّم في مدرسة الفرير بالخرنفش، وتخرج في مدرسة الحقوق عام ١٩١٧.","بدأ عمله ممثلًا في فرقة عبد الرحمن رشدي، ثم في فرقة جورج أبيض، ثم في فرقة رمسيس مع يوسف وهبي، وكوّن فرقة خاصة به بعد ذلك.","عمل في أكثر من ٣٨١ عملًا بين المسرح والسينما، وجمع بين التمثيل والإخراج."],"sources":["https://ar.wikipedia.org/wiki/%D8%A8%D8%B4%D8%A7%D8%B1%D8%A9_%D9%88%D8%A7%D9%83%D9%8A%D9%85","https://en.wikipedia.org/wiki/Bishara_Wakim"]},
{"id":"hassanfayek","ar":"حسن فايق","en":"Hassan Fayek","y":"١٨٩٨ – ١٩٨٠","k":"act","r":["act"],"t":"ممثل كوميدي مصري بدأ من المسرح في سن السادسة عشرة وكوّن فرقة مسرحية باسمه.","w":[],"bio":["وُلد حسن فايق في ٧ يناير ١٨٩٨، وتوفي في ١٤ سبتمبر ١٩٨٠. بدأ مسيرته الفنية في سن السادسة عشرة مع فرقة هواة.","عمل عام ١٩١٤ مع روز اليوسف في مسرحية «فران البندقية»، ثم انضم إلى فرقة عزيز عيد حتى عام ١٩١٧ حين قرر تكوين فرقة خاصة به، وشارك في افتتاحها الممثل يوسف وهبي.","كتب للمسرح عرضًا بعنوان «ملكة الجمال» قدّمه في افتتاح فرقته، واستمر في المسرح والسينما حتى صار من وجوه الكوميديا المعروفة."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%86_%D9%81%D8%A7%D9%8A%D9%82"]},
{"id":"hamdyghaith","ar":"حمدي غيث","en":"Hamdy Ghaith","y":"١٩٢٤ – ٢٠٠٦","k":"act","r":["act"],"t":"ممثل مصري من نجوم المسرح القومي، بدأ سينمائيًا بـ«صراع في الوادي» (١٩٥٤).","w":[],"bio":["وُلد حمدي غيث في ٧ يناير ١٩٢٤، وتوفي في ٧ مارس ٢٠٠٦. وهو الأخ الأكبر للممثل عبد الله غيث الذي توفي عام ١٩٩٣.","التحق بكلية الحقوق ثم بمعهد التمثيل وكان الأول على زملائه، وترك الحقوق عندما جاءته منحة إلى باريس لاستكمال دراسته المسرحية.","كانت بدايته الفنية عام ١٩٥٤ بأول أفلامه «صراع في الوادي»، وتوالت بعده الأفلام حتى بلغت نحو ١٩ فيلمًا، إلى جانب عمله المسرحي."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D9%85%D8%AF%D9%8A_%D8%BA%D9%8A%D8%AB"]},
{"id":"raqia","ar":"راقية إبراهيم","en":"Raqia Ibrahim","y":"١٩١٩ – ١٩٧٧","k":"act","r":["act"],"t":"ممثلة مصرية من نجمات الأربعينيات والخمسينيات، اكتشفتها بهيجة حافظ.","w":[],"realName":"راشيل إبراهام ليفي","bio":["وُلدت راقية إبراهيم في ٢٢ يونيو ١٩١٩، وتوفيت في ١٣ سبتمبر ١٩٧٧. اسمها الحقيقي راشيل (راحيل) إبراهام ليفي، وتنتمي إلى أسرة يهودية، وتعلّمت في المدارس الفرنسية.","اكتشفتها بهيجة حافظ عام ١٩٣٧ عندما ظهرت معها في فيلم «ليلى بنت الصحراء»، واستمرت في التمثيل بعد ذلك.","كان أوج شهرتها في الأربعينيات والخمسينيات، ثم هاجرت إلى الولايات المتحدة في منتصف الخمسينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%B1%D8%A7%D9%82%D9%8A%D8%A9_%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85"]},
{"id":"riyadkasabgi","ar":"رياض القصبجي","en":"Riyad El-Kasabgi","y":"١٩٠٣ – ١٩٦٣","k":"act","r":["act"],"t":"ممثل مصري خرج من فرق المسرح إلى السينما، وعمل في أدوار مساندة في الخمسينيات والستينيات.","w":[],"bio":["وُلد رياض القصبجي في ١٣ سبتمبر ١٩٠٣، وتوفي في ٢٣ أبريل ١٩٦٣. عمل في بداية حياته العملية مساريًا في السكة الحديد.","بدافع حبه المبكر للتمثيل انضم إلى فرقة التمثيل الخاصة بالسكة الحديد وأصبح عضوًا بارزًا فيها، ثم انتقل إلى فرق مسرحية عديدة.","عمل في فرقة الهواة وفرقة أحمد الشامي وفرقة علي الكسار وفرقة جورج ودولت أبيض، وانتهى إلى فرقة إسماعيل يس المسرحية."],"sources":["https://ar.wikipedia.org/wiki/%D8%B1%D9%8A%D8%A7%D8%B6_%D8%A7%D9%84%D9%82%D8%B5%D8%A8%D8%AC%D9%8A"]},
{"id":"zakitalimat","ar":"زكي طليمات","en":"Zaki Tulaimat","y":"١٨٩٤ – ١٩٨٢","k":"act+dir","r":["act","dir"],"t":"ممثل ومخرج ومؤلف من رواد المسرح المصري، وأول مدير للمعهد العالي للتمثيل.","w":[],"bio":["وُلد زكي طُليمات في ٢٩ أبريل ١٨٩٤، وتوفي في ٢٢ ديسمبر ١٩٨٢. أسس المسرح المدرسي في مصر عام ١٩٣٧، وشغل منصب أول مدير للمعهد العالي للتمثيل عام ١٩٤٤.","أخرج ١٢ عملًا مسرحيًا، وعمل على ترجمة عدد من الأعمال المسرحية العالمية إلى العربية.","عرفه الجمهور السينمائي بدور الدوق آرثر في فيلم «الناصر صلاح الدين»، وحاز جائزة التفوق المسرحي، ومنحه المجلس الأعلى لرعاية الفنون والآداب والعلوم الاجتماعية تكريمًا لمسيرته."],"sources":["https://ar.wikipedia.org/wiki/%D8%B2%D9%83%D9%8A_%D8%B7%D9%84%D9%8A%D9%85%D8%A7%D8%AA"]},
{"id":"zahraelola","ar":"زهرة العلا","en":"Zahret El-Ola","y":"١٩٣٤ – ٢٠١٣","k":"act","r":["act"],"t":"ممثلة مصرية قدمت نحو ١٢٠ فيلمًا، وتتلمذت على يوسف وهبي في مسرحه.","w":[],"bio":["وُلدت زهرة العلا في ١٠ يونيو ١٩٣٤، وتوفيت في ١٨ ديسمبر ٢٠١٣. تزوجت المخرج حسن الصيفي، وهي والدة المخرجة منال الصيفي.","بعد حصولها على دبلوم معهد الفنون المسرحية انتقلت مع أسرتها إلى المحلة الكبرى ثم إلى القاهرة، حيث تتلمذت على يوسف وهبي وعملت في مسرحه.","اتجهت بعد ذلك إلى السينما وقدّمت أعمالًا بلغت نحو ١٢٠ فيلمًا، منها «رد قلبي» و«جميلة» و«إسماعيل يس في الطيران» و«جمعية»."],"sources":["https://ar.wikipedia.org/wiki/%D8%B2%D9%87%D8%B1%D8%A9_%D8%A7%D9%84%D8%B9%D9%84%D8%A7","https://en.wikipedia.org/wiki/Zahret_El-Ola"]},
{"id":"zouzounabil","ar":"زوزو نبيل","en":"Zozo Nabil","y":"١٩١٨ – ١٩٩٦","k":"act","r":["act"],"t":"ممثلة مصرية اشتهرت بأدوار الأم والزوجة القاسية والعجوز المتصابية في أفلام القرن العشرين.","w":[],"bio":["وُلدت زوزو نبيل في ٦ يوليو ١٩١٨، وتوفيت في ٣ مايو ١٩٩٦. بدأت رحلتها مع الفن في فرقة مختار عثمان، ثم انتقلت إلى فرقة يوسف وهبي.","كان أول أفلامها «الدكتور» عام ١٩٣٧، وكانت بدايتها السينمائية دور صديقة أم كلثوم في فيلم «سلامة».","اشتهرت بتقديم دور الأم المنحرفة أو الزوجة القاسية أو العجوز المتصابية، وظلت تعمل في السينما والتلفزيون عقودًا."],"sources":["https://ar.wikipedia.org/wiki/%D8%B2%D9%88%D8%B2%D9%88_%D9%86%D8%A8%D9%8A%D9%84"]},
{"id":"zeinabsidki","ar":"زينب صدقي","en":"Zeinab Sedky","y":"١٨٩٥ – ١٩٩٣","k":"act","r":["act"],"t":"ممثلة مصرية من رائدات المسرح الناطق بالفصحى، بدأت التمثيل عام ١٩١٧.","w":[],"bio":["وُلدت زينب صدقي في ١٥ أبريل ١٨٩٥ من أصل تركي، وتوفيت في ٢٣ مايو ١٩٩٣. تربّت في أسرة محافظة، وبدأت التمثيل عام ١٩١٧.","في عام ١٩٢٦ نالت الجائزة الأولى في التمثيل الدرامي في مسابقة أقامتها لجنة تشجيع التمثيل والغناء المسرحي، وتفوقت في المسرحيات الناطقة بالفصحى.","عملت في مسرح رمسيس ومسرح الريحاني وفرقة عبد الرحمن رشدي، وتبنّت طفلة يتيمة الأبوين هي ميمي صدقي."],"sources":["https://ar.wikipedia.org/wiki/%D8%B2%D9%8A%D9%86%D8%A8_%D8%B5%D8%AF%D9%82%D9%8A"]},
{"id":"samirsabry","ar":"سمير صبري","en":"Samir Sabry","y":"١٩٣٦ – ٢٠٢٢","k":"act","r":["act"],"t":"ممثل ومذيع مصري، عمل في الإذاعة الإنجليزية ثم في السينما والغناء وتقديم البرامج.","w":[],"bio":["وُلد سمير صبري في ٢٧ ديسمبر ١٩٣٦، وتوفي في ٢٠ مايو ٢٠٢٢. عمل في بداياته مذيعًا في الإذاعة الإنجليزية، ثم اتجه إلى التمثيل والغناء.","له أفلام مصرية كثيرة شارك في تمثيلها منذ بداية مسيرته في الستينيات والسبعينيات، ومثّل عددًا منها مع عادل إمام، مثل «البحث عن فضيحة» بطولة ميرفت أمين.","من أعماله التلفزيونية مسلسل «حضرة المتهم أبي» الذي أُنتج عام ٢٠٠٦."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%85%D9%8A%D8%B1_%D8%B5%D8%A8%D8%B1%D9%8A"]},
{"id":"shafiknour","ar":"شفيق نور الدين","en":"Shafik Nour El-Din","y":"١٩١١ – ١٩٨١","k":"act","r":["act"],"t":"ممثل مصري بدأ من مسرح سلامة حجازي، واشتهر في المسرح بتشابه أدواره.","w":[],"birthPlace":"المنوفية","bio":["وُلد شفيق نور الدين في ١٥ سبتمبر ١٩١١ بالمنوفية، وتوفي في ١٤ فبراير ١٩٨١.","دخل المجال الفني عبر مسرح الشيخ سلامة حجازي، وبدأ يعمل ملقّنًا في عدد من المسرحيات قبل أن يقدّمه سلامة حجازي في أدوار صغيرة.","من مسرحياته «المحروسة» و«سكة السلامة»، وتنقّل بين المسارح فعمل مع جورج أبيض وزكي طليمات وغيرهما، واشتهر في المسرح وعُرف بتشابه أدواره في السينما."],"sources":["https://ar.wikipedia.org/wiki/%D8%B4%D9%81%D9%8A%D9%82_%D9%86%D9%88%D8%B1_%D8%A7%D9%84%D8%AF%D9%8A%D9%86"]},
{"id":"salahsaadany","ar":"صلاح السعدني","en":"Salah El-Saadany","y":"١٩٤٣ – ٢٠٢٤","k":"act","r":["act"],"t":"ممثل مصري من نجوم السبعينيات، وزميل عادل إمام في كلية الزراعة.","w":[],"birthPlace":"كفر القرينين، المنوفية","bio":["وُلد صلاح الدين بن عثمان السعدني في كفر القرينين بمحافظة المنوفية في ٢٣ أكتوبر ١٩٤٣، وتوفي في ٢٠٢٤.","درس هندسة الزراعة وحصل على بكالوريوس كلية الزراعة بجامعة القاهرة، وكان من زملاء دفعته الفنان عادل إمام.","هو شقيق الكاتب الصحفي الساخر محمود السعدني ووالد الممثل أحمد السعدني، وبدأ مسيرته الفنية في فترة السبعينيات في السينما والتلفزيون."],"sources":["https://ar.wikipedia.org/wiki/%D8%B5%D9%84%D8%A7%D8%AD_%D8%A7%D9%84%D8%B3%D8%B9%D8%AF%D9%86%D9%8A","https://en.wikipedia.org/wiki/Salah_El-Saadany"]},
{"id":"salahmansour","ar":"صلاح منصور","en":"Salah Mansour","y":"١٩٢٣ – ١٩٧٩","k":"act","r":["act"],"t":"ممثل مصري اشتهر في الستينيات بأدوار الشر، ومن مؤسسي المسرح الحر.","w":[],"birthPlace":"شبين القناطر","bio":["وُلد صلاح منصور عام ١٩٢٣ في شبين القناطر، وتوفي في ١٩ يناير ١٩٧٩. تخرج في معهد التمثيل عام ١٩٤٧.","بدأ حياته الفنية على المسرح المدرسي عام ١٩٣٨ أثناء دراسته، وعمل محررًا في «روز اليوسف» عام ١٩٤٠، وأسس المسرح المدرسي مع زكي طليمات.","كوّن مع زملاء دفعته فرقة المسرح الحر عام ١٩٥٤، وشارك في مسرحيات منها «الناس اللي تحت»، واشتهر في الستينيات بأدوار الشر في السينما المصرية."],"sources":["https://ar.wikipedia.org/wiki/%D8%B5%D9%84%D8%A7%D8%AD_%D9%85%D9%86%D8%B5%D9%88%D8%B1","https://en.wikipedia.org/wiki/Salah_Mansour"]},
{"id":"abbasfares","ar":"عباس فارس","en":"Abbas Fares","y":"١٩٠٢ – ١٩٧٨","k":"act","r":["act"],"t":"ممثل مصري ارتبط بأدوار الباشوية والعمودية في زمن الأفلام الأبيض والأسود.","w":[],"bio":["وُلد عباس فارس في ٢٢ أبريل ١٩٠٢، وتوفي في ١٣ فبراير ١٩٧٨. ارتبط اسمه بزمن الأفلام الأبيض والأسود، ومثّل أيضًا في بعض الأفلام الملونة.","من أشهر أدواره دور الشيخ العز بن عبد السلام في فيلم «واإسلاماه»، ودوره في فيلم «أبو حلموس» ناظر الوقف المختلس الذي يقتنع بذكاء نجيب الريحاني في ضبط المستندات.","ارتبط في السينما المصرية بأدوار الباشا والعمدة، وظل يعمل حتى السبعينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%A7%D8%B3_%D9%81%D8%A7%D8%B1%D8%B3","https://en.wikipedia.org/wiki/Abbas_Fares"]},
{"id":"abuzahra","ar":"عبد الرحمن أبو زهرة","en":"Abdul Rahman Abu Zahra","y":"١٩٣٤ – ٢٠٢٦","k":"act","r":["act"],"t":"ممثل مصري من أعمدة المسرح القومي منذ ١٩٥٩، ومن أشهر أدواره التلفزيونية «لن أعيش في جلباب أبي».","w":[],"bio":["وُلد عبد الرحمن أبو زهرة في ٨ مارس ١٩٣٤، وتوفي في ١١ مايو ٢٠٢٦. تخرج في المعهد العالي للفنون المسرحية عام ١٩٥٨، والتحق بالمسرح القومي عام ١٩٥٩.","قدّم على المسرح القومي مسرحيات بارزة منها «سيرانو دي برجراك» و«زهرة الصبار».","حقق شهرة واسعة في الدراما التلفزيونية بأدوار بقيت في الذاكرة، أبرزها المعلم إبراهيم سردينة في «لن أعيش في جلباب أبي»، والشاعر أحمد رامي في مسلسل «أم كلثوم»، ودور الحجاج بن يوسف."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86_%D8%A3%D8%A8%D9%88_%D8%B2%D9%87%D8%B1%D8%A9","https://en.wikipedia.org/wiki/Abdul_Rahman_Abu_Zahra"]},
{"id":"nabulsi","ar":"عبد السلام النابلسي","en":"Abdel Salam Al Nabulsy","y":"١٨٩٩ – ١٩٦٨","k":"act","r":["act"],"t":"ممثل من أصل فلسطيني عمل في السينما المصرية، ولُقّب في الأوساط الفنية بـ«الكونت».","w":[],"nickname":"الكونت","birthPlace":"طرابلس، لبنان","bio":["وُلد عبد السلام النابلسي في ٢٣ أغسطس ١٨٩٩ بمدينة طرابلس في لبنان، وتوفي في ٥ يوليو ١٩٦٨.","انتقل إلى القاهرة في العشرين من عمره، وعمل في الصحافة قبل أن يتجه إلى الإخراج والتمثيل، ولُقّب في الأوساط الفنية بـ«الكونت».","شارك نجومًا كبارًا مثل إسماعيل يس وعبد الحليم حافظ ومحمد فوزي وفريد الأطرش، ثم عاد إلى لبنان عام ١٩٦٢ وأدار شركة الفنون المتحدة للأفلام."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85_%D8%A7%D9%84%D9%86%D8%A7%D8%A8%D9%84%D8%B3%D9%8A","https://en.wikipedia.org/wiki/Abdel_Salam_Al_Nabulsy"]},
{"id":"kasri","ar":"عبد الفتاح القصري","en":"Abdel Fattah El-Kasri","y":"١٨٩٧ – ١٩٦٤","k":"act","r":["act"],"t":"ممثل مصري من عمالقة الكوميديا في السينما، بدأ من فرق المسرح الكبرى.","w":[],"bio":["وُلد عبد الفتاح القصري في ١٥ أبريل ١٨٩٧، وتوفي في ٨ مارس ١٩٦٤. كان والده ثريًا يعمل في تجارة الذهب، ودرس في مدرسة الفرير بالخرنفش.","من فرط حبه للتمثيل التحق بفرقة عبد الرحمن رشدي ثم فرقة نجيب الريحاني ثم فرقة إسماعيل ياسين، وكان عمله بالتمثيل ضد رغبة أبيه.","اشتهر بالأدوار الكوميدية ويُعد من عمالقة الكوميديا في السينما المصرية."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%81%D8%AA%D8%A7%D8%AD_%D8%A7%D9%84%D9%82%D8%B5%D8%B1%D9%8A"]},
{"id":"abdullahghaith","ar":"عبد الله غيث","en":"Abdullah Gaith","y":"١٩٣٠ – ١٩٩٣","k":"act","r":["act"],"t":"ممثل مصري من نجوم المسرح القومي والسينما، وشقيق الممثل حمدي غيث.","w":[],"birthPlace":"كفر شلشلمون، منيا القمح، الشرقية","bio":["وُلد عبد الله غيث في ٢٨ يناير ١٩٣٠ بكفر شلشلمون في منيا القمح بمحافظة الشرقية، وتوفي في ١٣ مارس ١٩٩٣.","نشأ في أسرة تمتلك مئات الأفدنة، وكان أصغر أبنائها، وتوفي والده وهو صغير فاستمر في دراسته بالقرية.","عمل في المسرح القومي والسينما والتلفزيون، وهو الشقيق الأصغر للممثل حمدي غيث، وشارك في أعمال درامية وتاريخية واسعة الانتشار."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%84%D9%87_%D8%BA%D9%8A%D8%AB","https://en.wikipedia.org/wiki/Abdullah_Gaith"]},
{"id":"monemibrahim","ar":"عبد المنعم إبراهيم","en":"Abdel Moneim Ibrahim","y":"١٩٢٤ – ١٩٨٧","k":"act","r":["act"],"t":"ممثل كوميدي مصري تتلمذ على زكي طليمات في المسرح الحديث.","w":[],"birthPlace":"بني سويف","bio":["وُلد عبد المنعم إبراهيم في ٢٤ أكتوبر ١٩٢٤ بمدينة بني سويف، وجذوره من بلدة ميت بدر حلاوة بمحافظة الغربية، وتوفي في ١٧ نوفمبر ١٩٨٧.","حصل على دبلوم المدارس الثانوية الصناعية ببولاق، ثم التحق بالمعهد العالي للفنون المسرحية ونال البكالوريوس منه عام ١٩٤٩.","تتلمذ على يد زكي طليمات الذي ضمه إلى فرقة المسرح الحديث التي أسسها، وشارك في مسرحياتها ثم في السينما والتلفزيون."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%85%D9%86%D8%B9%D9%85_%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85"]},
{"id":"azizahilmy","ar":"عزيزة حلمي","en":"Aziza Helmy","y":"١٩٢٩ – ١٩٩٤","k":"act","r":["act"],"t":"ممثلة مصرية اشتهرت بأدوار الأم في أفلام الخمسينيات والستينيات.","w":[],"birthPlace":"الزقازيق","bio":["وُلدت عزيزة حلمي في ٦ يونيو ١٩٢٩ بالزقازيق في محافظة الشرقية، وتوفيت في ١٨ أبريل ١٩٩٤.","بدأت في المجال الفني عام ١٩٤٢ بأعمال صغيرة، ثم قدّمتها زينب صدقي وفردوس محمد للمخرج أحمد بدرخان.","أسند إليها بدرخان دورًا في فيلم «قلبي يا أبي» مع محمد فوزي ونور الهدى عام ١٩٤٧، واشتهرت بعد ذلك بأدوار الأم."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%B2%D9%8A%D8%B2%D8%A9_%D8%AD%D9%84%D9%85%D9%8A"]},
{"id":"aqilarateb","ar":"عقيلة راتب","en":"Aqila Rateb","y":"١٩١٦ – ١٩٩٩","k":"act+sing","r":["act","sing"],"t":"مغنية وممثلة مصرية بدأت من فرق المسرح الغنائي في الثلاثينيات.","w":[],"birthPlace":"القاهرة","bio":["وُلدت عقيلة راتب في ٢٢ مارس ١٩١٦ بالقاهرة، وتوفيت في ٢٢ فبراير ١٩٩٩. تخرجت من مدرسة التوفيق القبطية، وكان أبوها رئيسًا لقسم الترجمة بوزارة الخارجية.","اشتهرت في بدايتها بصوتها، وقدّمته من خلال فرقتي علي الكسار وعزيز عيد الغنائيتين المسرحيتين في القاهرة.","بدأت حياتها الفنية في الثلاثينيات، وعملت ممثلة في المسرح في فرقة علي الكسار مع زوجها المطرب حامد مرسي."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D9%82%D9%8A%D9%84%D8%A9_%D8%B1%D8%A7%D8%AA%D8%A8"]},
{"id":"ferdos","ar":"فردوس محمد","en":"Ferdoos Mohammed","y":"١٩٠٦ – ١٩٦١","k":"act","r":["act"],"t":"ممثلة مصرية عاشت يتيمة وبدأت من الأوبريت والمسرح، وعملت في السينما حتى ١٩٦١.","w":[],"bio":["وُلدت فردوس محمد عام ١٩٠٦، وتوفيت في ٣٠ يناير ١٩٦١. عاشت يتيمة الأبوين، فتولّت أسرتها تربيتها وألحقتها بمدرسة إنجليزية في حي الحلمية.","بدأت موهبتها في التمثيل تنمو، فانضمت إلى فرقة عبد العزيز خليل وعملت خلالها في الأوبرتات وعدد من المسرحيات.","انتقلت بعد ذلك إلى السينما المصرية، حيث عملت في أدوار الأم والمساندة حتى وفاتها."],"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%B1%D8%AF%D9%88%D8%B3_%D9%85%D8%AD%D9%85%D8%AF","https://en.wikipedia.org/wiki/Ferdoos_Mohammed"]},
{"id":"lailafawzy","ar":"ليلى فوزي","en":"Laila Fawzi","y":"١٩١٨ – ٢٠٠٥","k":"act","r":["act"],"t":"ممثلة مصرية من نجمات الأربعينيات والخمسينيات، وُلدت في تركيا لأسرة مصرية.","w":[],"birthPlace":"تركيا","bio":["وُلدت ليلى فوزي في ٢٠ أكتوبر ١٩١٨ في تركيا، وتوفيت في ١٢ يناير ٢٠٠٥. كان أبوها تاجر أقمشة مصريًا يملك محالًا في القاهرة ودمشق وإسطنبول.","أمها كانت حفيدة قيصر لي باشا، أحد قادة الجيش التركي في عهد السلاطين العثمانيين.","تعتبر من أجمل الفنانات اللاتي ظهرن في تاريخ السينما المصرية، بحسب معايير الذوق السائد في منتصف القرن العشرين، وعملت في السينما طوال الأربعينيات والخمسينيات."],"sources":["https://ar.wikipedia.org/wiki/%D9%84%D9%8A%D9%84%D9%89_%D9%81%D9%88%D8%B2%D9%8A","https://en.wikipedia.org/wiki/Laila_Fawzi"]},
{"id":"magdakhatib","ar":"ماجدة الخطيب","en":"Magda El-Khatib","y":"١٩٤٣ – ٢٠٠٦","k":"act","r":["act"],"t":"ممثلة مصرية بدأت عام ١٩٦٠، واشتهرت بأدوار المرأة القوية في السبعينيات.","w":[],"bio":["وُلدت ماجدة الخطيب في ٢ أكتوبر ١٩٤٣، وتوفيت في ١٦ ديسمبر ٢٠٠٦. بدأت حياتها الفنية في مطلع ١٩٦٠ بدور صغير في فيلم «حب ودلع».","شاركت بعدها في فيلم «لحن السعادة»، ثم توالت أفلامها في الستينيات، ومن أشهرها «نص ساعة جواز» مع رشدي أباظة وشادية وعادل إمام.","في عام ١٩٧٠ قدّمت أول بطولة مطلقة لها مع المخرج حسن الإمام في فيلم «دلال المصرية»، ثم برزت في أدوار المرأة القوية في السبعينيات."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%A7%D8%AC%D8%AF%D8%A9_%D8%A7%D9%84%D8%AE%D8%B7%D9%8A%D8%A8","https://en.wikipedia.org/wiki/Magda_El-Khatib"]},
{"id":"marimounib","ar":"ماري منيب","en":"Mary Mounib","y":"حوالي ١٩٠٢ – ١٩٦٩","k":"act","r":["act"],"t":"ممثلة كوميدية مصرية من أصول شامية، عُرفت بأدوار الأم والست الشعبية.","w":[],"realName":"ماري سليم حبيب نصر الله","birthPlace":"دمشق","notes":"سنة الميلاد مختلفة داخل مقالة ويكيبيديا نفسها: ١٩٠٢ في المقدمة و١٩٠٥ في قسم حياتها، ولذلك كُتبت «حوالي».","bio":["وُلدت ماري سليم حبيب نصر الله، المعروفة بماري منيب، في دمشق، وتوفيت في ٢١ يناير ١٩٦٩. جاءت مع أسرتها إلى مصر وسكنت في حي شبرا بالقاهرة.","بدأت موهبتها الفنية في سن صغيرة، وكانت بدايتها راقصة في الملاهي، ثم بدأت حياتها الفنية في ثلاثينيات القرن العشرين على المسرح.","انضمت إلى فرقة الريحاني عام ١٩٣٧، وتوالت أعمالها في المسرح والسينما، واشتهرت بأدوار الأم والست الشعبية."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%A7%D8%B1%D9%8A_%D9%85%D9%86%D9%8A%D8%A8","https://en.wikipedia.org/wiki/Mary_Mounib"]},
{"id":"mohamedreda","ar":"محمد رضا","en":"Mohamed Reda","y":"١٩٢١ – ١٩٩٥","k":"act","r":["act"],"t":"ممثل مصري اشتهر بأدوار ابن البلد وأدوار المعلم، وعمل مهندس بترول قبل الفن.","w":[],"birthPlace":"أسيوط","bio":["وُلد محمد رضا في ٢٠ ديسمبر ١٩٢١ بأسيوط، وتوفي في ٢١ فبراير ١٩٩٥. حصل على دبلوم الهندسة التطبيقية العليا عام ١٩٣٨، ثم على دبلوم المعهد العالي للفنون المسرحية عام ١٩٥٣.","تتلمذ على يدي يوسف وهبي وزكي طليمات، وعمل مهندس بترول قبل أن يعمل بالفن.","بدأ حياته الفنية في نهاية الأربعينيات أثناء دراسته في المعهد، واشتهر بأدوار ابن البلد وأدوار المعلم، وشارك في فيلم «مدرسة المشاغبين» (١٩٧٣)."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%B1%D8%B6%D8%A7_%28%D9%85%D9%85%D8%AB%D9%84%29"]},
{"id":"mohamedsabry","ar":"محمد صبحي","en":"Mohamed Sobhi","y":"مواليد ١٩٤٨","k":"act+dir","r":["act","dir"],"t":"ممثل ومؤلف ومخرج مسرحي مصري، بدأ من مسرح الجامعة وصار من أعمدة مسرح القطاع الخاص.","w":[],"birthPlace":"القاهرة","bio":["وُلد محمد صبحي في ٣ مارس ١٩٤٨ بالقاهرة. عاش في طفولته مع أسرته في منطقة أرض شريف قرب شارع محمد علي، المعروف بشارع الفن، وكان منزل الأسرة أمام سينما الكرنك وسينما بارادي الصيفي.","أتاحت له هذه النشأة متابعة المسرح والسينما منذ الطفولة، فاتجه إلى التمثيل ثم إلى الكتابة والإخراج المسرحي.","عمل في مسرح ودراما السبعينيات وما بعدها، وجمع في أعماله بين التمثيل والتأليف والإخراج."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%B5%D8%A8%D8%AD%D9%8A","https://en.wikipedia.org/wiki/Mohamed_Sobhi_%28actor%29"]},
{"id":"mimishakib","ar":"ميمي شكيب","en":"Mimi Chakib","y":"١٩١٣ – ١٩٨٣","k":"act","r":["act"],"t":"ممثلة مصرية تتلمذت على نجيب الريحاني، وعُرفت مع أختها زوزو شكيب بـ«الشكيبتين».","w":[],"birthPlace":"القاهرة","bio":["وُلدت ميمي شكيب في ٢٥ ديسمبر ١٩١٣ بالقاهرة، وتوفيت في ٢٠ مايو ١٩٨٣. كانت بداية مشوارها الفني مع فرقة نجيب الريحاني حيث تتلمذت على يديه.","شاركت في عدد من مسرحيات الفرقة، ثم انتقلت إلى السينما وقدّمت أفلامًا بالأبيض والأسود وأخرى ملونة.","تزوجت الفنان سراج منير، وهي أخت الممثلة زوزو شكيب، وكانت الصحافة الفنية تطلق عليهما «الشكيبتين»."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D9%8A%D9%85%D9%8A_%D8%B4%D9%83%D9%8A%D8%A8","https://en.wikipedia.org/wiki/Mimi_Chakib"]},
{"id":"nemat","ar":"نعمت مختار","en":"Neamat Mokhtar","y":"مواليد ١٩٣٢","k":"act","r":["act"],"t":"ممثلة وراقصة مصرية عملت في السينما ثم أنتجت فيلمًا وبطّلته قبل أن تعتزل.","w":[],"bio":["وُلدت نعمت مختار في ١٦ نوفمبر ١٩٣٢. احترفت الرقص وعملت في بداية حياتها راقصة في الكازينوهات قبل أن تنتقل إلى السينما.","جسّدت أدوارًا صغيرة في عدد من الأفلام، ثم قررت إنتاج فيلم «المرأة التي غلبت الشيطان» والقيام ببطولته.","بعد هذه التجربة قررت اعتزال الفن والتفرغ لحياتها الخاصة، وظهرت في مسلسلات منها «بنت الحتة» و«المطاردة» و«ناعسة»."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%B9%D9%85%D8%AA_%D9%85%D8%AE%D8%AA%D8%A7%D8%B1"]},
{"id":"yahyashahin","ar":"يحيى شاهين","en":"Yehia Chahine","y":"١٩١٧ – ١٩٩٤","k":"act","r":["act"],"t":"ممثل ومنتج أفلام مصري عمل في السينما المصرية من الأربعينيات إلى التسعينيات.","w":[],"realName":"يحيى يحيى حسن شاهين","birthPlace":"ميت عقبة، الجيزة","bio":["وُلد يحيى يحيى حسن شاهين في جزيرة ميت عقبة بمحافظة الجيزة في ٢٨ يوليو ١٩١٧، وتوفي في ١٨ مارس ١٩٩٤.","تلقى دراسته الابتدائية في مدرسة عابدين، واشترك في فريق التمثيل بالمدرسة حيث ظهرت موهبته، ولم يمضِ قليل حتى ترأس فريق التمثيل.","عمل في مؤسسة السينما المصرية في فترة امتدت من عقد الأربعينيات إلى التسعينيات، وله أعمال تلفزيونية، وعمل أيضًا منتجًا للأفلام."],"sources":["https://ar.wikipedia.org/wiki/%D9%8A%D8%AD%D9%8A%D9%89_%D8%B4%D8%A7%D9%87%D9%8A%D9%86","https://en.wikipedia.org/wiki/Yehia_Chahine"]},
{"id":"yousseffakhr","ar":"يوسف فخر الدين","en":"Youssef Fakhr Eddine","y":"١٩٣٥ – ٢٠٠٢","k":"act","r":["act"],"t":"ممثل مصري من أدوار البطولة الثانية في الستينيات، وشقيق مريم فخر الدين.","w":[],"birthPlace":"مصر الجديدة، القاهرة","bio":["وُلد يوسف فخر الدين في ١٥ يناير ١٩٣٥ بحي مصر الجديدة في القاهرة لأم مجرية وأب مصري، وتوفي في ٢٧ ديسمبر ٢٠٠٢. وهو شقيق الفنانة مريم فخر الدين.","حصل على الثانوية العامة عام ١٩٥٥ وتوقف عن الدراسة في السنة الثانية الجامعية، ثم دخل التمثيل وقدّم أدوار البطولة الثانية في الستينيات.","تزوج الممثلة نادية سيف النصر التي توفيت عام ١٩٧٤ في حادث سير، فأصابته حالة اكتئاب شديدة وابتعد عن الأضواء وفضّل السفر خارج البلاد."],"sources":["https://ar.wikipedia.org/wiki/%D9%8A%D9%88%D8%B3%D9%81_%D9%81%D8%AE%D8%B1_%D8%A7%D9%84%D8%AF%D9%8A%D9%86","https://en.wikipedia.org/wiki/Youssef_Fakhr_Eddine"]},
{"id":"ibrahimhamouda","ar":"إبراهيم حمودة","en":"Ibrahim Hamouda","y":"١٩١٣ – ١٩٨٦","k":"sing+act","r":["sing","act"],"t":"مغني وممثل مصري تتلمذ على محمد عبد الوهاب، وغنّى في مسرح بديعة مصابني.","w":[],"birthPlace":"باب الشعرية، القاهرة","bio":["وُلد إبراهيم حمودة في ١٣ أغسطس ١٩١٣ بحي باب الشعرية، وتوفي في ١٦ يناير ١٩٨٦. كان أبوه منشدًا في جامع الخازندار، وانضم معه في فرقته الإنشادية.","التحق بمعهد الإذاعة العربية ثم بمدرسة فن الاستعراض، وتتلمذ على يد محمد عبد الوهاب ومصطفى رضا وصفر علي، وغنّى في الملاهي وتنقل بين المسارح والكازينوهات، وأشهرها مسرح بديعة مصابني.","مثّل في أوبريت «شهرزاد» عام ١٩٤٦ وكانت البطولة أمامه رجاء عبده، وعمل بعد ذلك في السينما والمسرح."],"sources":["https://ar.wikipedia.org/wiki/%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85_%D8%AD%D9%85%D9%88%D8%AF%D8%A9"]},
{"id":"badiaasadek","ar":"بديعة صادق","en":"Badiaa Sadek","y":"١٩٢٣ – ٢٠١٠","k":"sing","r":["sing"],"t":"مغنية مصرية من جيل الأربعينيات والخمسينيات، تعلّمت الغناء على يد زكريا أحمد.","w":[],"realName":"بديعة محمد صادق","birthPlace":"ملوي، المنيا","bio":["وُلدت بديعة محمد صادق في ٢٢ أغسطس ١٩٢٣ بمدينة ملوي في محافظة المنيا، وتوفيت في ٧ يناير ٢٠١٠. كان والدها المدير الفني لفرقة فوزي منيب، وكانت والدتها تصحبه في رحلاته الفنية.","رقصت بديعة وهي في الرابعة من عمرها ثم تركت الرقص إلى الغناء، وتولاها زكريا أحمد فعلّمها الغناء وأسمعها كثيرًا من النغمات.","اشتهرت في الأربعينيات والخمسينيات، وعملت في الفرق الغنائية المسرحية إلى جانب الغناء في الإذاعة."],"sources":["https://ar.wikipedia.org/wiki/%D8%A8%D8%AF%D9%8A%D8%B9%D8%A9_%D8%B5%D8%A7%D8%AF%D9%82"]},
{"id":"horreya","ar":"حورية حسن","en":"Horreya Hassan","y":"١٩٣٢ – ١٩٩٤","k":"sing+act","r":["sing","act"],"t":"مغنية وممثلة مصرية لُقّبت بمطربة الأوبريت الأولى، وشاركت في أوبريت «الليلة الكبيرة».","w":[],"birthPlace":"طنطا","bio":["وُلدت حورية حسن في ٩ أغسطس ١٩٣٢، وتوفيت في ٨ يونيو ١٩٩٤. كانت في طفولتها معروفة في محافظة طنطا، ثم جاءت إلى القاهرة عام ١٩٤٨ وعمرها لم يتجاوز السادسة عشرة، وكانت أمنيتها أن تغني في الإذاعة.","اشتهرت بغناء الأوبريتات حتى وُصفت بمطربة الأوبريت الأولى، ومن أهمها «معروف الإسكافي» وهو أول أوبريت غنّته.","شاركت في أوبريت «الليلة الكبيرة» لمسرح العرائس، وهو من أشهر الأعمال التي ارتبط اسمها بها."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D9%88%D8%B1%D9%8A%D8%A9_%D8%AD%D8%B3%D9%86"]},
{"id":"ragaaabdo","ar":"رجاء عبده","en":"Ragaa Abdo","y":"١٩١٩ – ١٩٩٩","k":"sing+act","r":["sing","act"],"t":"مغنية وممثلة مصرية دخلت التمثيل من الغناء، ومن أشهر أغنياتها «البوسطجيه اشتكوا».","w":[],"birthPlace":"شبرا، القاهرة","bio":["وُلدت رجاء عبده في ٣ نوفمبر ١٩١٩ بشبرا، وتوفيت في ١٣ يناير ١٩٩٩. دخلت عالم التمثيل عبر الغناء، إذ بدأت تغني قبل أن تتم العاشرة في المحطات الأهلية والحكومية، وعملت مطربة في الإذاعة الأهلية.","كانت مرشحة لبطولة فيلم «الوردة البيضاء»، لكن لقاءها بمحمد عبد الوهاب تأخر إلى فيلم «ممنوع الحب».","من أشهر أغنياتها «البوسطجيه اشتكوا»، وعملت في أوبريتات غنائية منها «شهرزاد»، وفي مسرحيات غنائية."],"sources":["https://ar.wikipedia.org/wiki/%D8%B1%D8%AC%D8%A7%D8%A1_%D8%B9%D8%A8%D8%AF%D9%87"]},
{"id":"zakimurad","ar":"زكي مراد","en":"Zaki Murad","y":"١٨٨٠ – ١٩٤٦","k":"sing+comp","r":["sing","comp"],"t":"ملحن ومغنٍّ مصري من جيل الرواد، ووالد ليلى مراد ومنير مراد.","w":[],"birthPlace":"الإسكندرية","bio":["وُلد زكي مراد عام ١٨٨٠ في الإسكندرية لأسرة من اليهود المصريين تجار الأقمشة، وتوفي عام ١٩٤٦. كبر في تجارة الأقمشة، لكن موهبته بدأت تظهر فيما كان يردده من أعمال عبده الحامولي ومحمد عثمان.","انتقل إلى القاهرة لتعلم الموسيقى والغناء، فالتحق بالمعهد الأهلي للموسيقى الذي أسسه سامي أفندي الشوا ومنصور أفندي عوض، ثم سجّل أسطواناته الأولى في شركة أسطوانات.","وهو والد الفنانين ليلى مراد ومنير مراد، وقد قدّم المطرب عبد الغني السيد إلى الجمهور بعد أن سمعه في معرض موبيليا."],"sources":["https://ar.wikipedia.org/wiki/%D8%B2%D9%83%D9%8A_%D9%85%D8%B1%D8%A7%D8%AF_%28%D9%85%D8%BA%D9%86%D9%8A%29"]},
{"id":"soadmekawy","ar":"سعاد مكاوي","en":"Soad Mekawy","y":"١٩٢٨ – ٢٠٠٨","k":"sing+act","r":["sing","act"],"t":"مغنية وممثلة مصرية بدأت بالمنولوجات، واشتهرت بالثنائيات الغنائية في السينما.","w":[],"bio":["وُلدت سعاد مكاوي في ١٩ نوفمبر ١٩٢٨، وتوفيت في ٢٠ يناير ٢٠٠٨. هي ابنة الملحن محمد مكاوي، وبدأت حياتها بأغاني المنولوجات.","غنت مع ليلى مراد في فيلم «ليلى بنت الأغنياء» أغنية «سلم علي»، واشتهرت بتقديم الثنائيات الغنائية في السينما مع إسماعيل ياسين.","تزوجت المخرج عباس كامل، ثم الملحن محمد الموجي، ثم الدكتور محمد إسماعيل، وانقطعت عن الطرب سنوات قبل أن تعود إلى الساحة الغنائية في التسعينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D8%B9%D8%A7%D8%AF_%D9%85%D9%83%D8%A7%D9%88%D9%8A"]},
{"id":"sayedesmail","ar":"سيد إسماعيل","en":"Sayed Ismail","y":"١٩٢٨ – ٢٠٠٦","k":"sing+comp","r":["sing","comp"],"t":"مغني وملحن مصري درس العلوم الموسيقية، وزوج المغنية عايدة الشاعر.","w":[],"birthPlace":"البيروم، الشرقية","bio":["وُلد سيد إسماعيل عام ١٩٢٨ بقرية البيروم في مركز قاقوس بمحافظة الشرقية، وتوفي في ١١ يناير ٢٠٠٦. عشق الغناء والموسيقى منذ الصغر وحاول إقناع والده بدراسة الموسيقى دون جدوى.","ساعده شقيقه الأكبر على تحقيق حلمه، فسافر إلى القاهرة ودرس العلوم الموسيقية بمعهد الفنون المسرحية.","تزوج المغنية عايدة الشاعر وأنجب منها ابنتهما الوحيدة رندا، وعمل مغنيًا وملحنًا في الإذاعة والسينما."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%8A%D8%AF_%D8%A5%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84"]},
{"id":"shahrazad","ar":"شهرزاد","en":"Shahrazad","y":"١٩٢٢ – ٢٠١٣","k":"sing+act","r":["sing","act"],"t":"مغنية وممثلة مصرية نشأت على سماع أم كلثوم وسيد درويش، وغنّت في الخمسينيات.","w":[],"realName":"شفيقة محمد السيد","birthPlace":"الراهب، شبين الكوم، المنوفية","bio":["وُلدت شفيقة محمد السيد في ٢ مايو ١٩٢٢ ببلدة الراهب في مركز شبين الكوم بمديرية المنوفية، وتوفيت في ٦ أبريل ٢٠١٣. انتقلت أسرتها إلى منطقة الحلمية بالقاهرة، وكان والدها صاحب محل بقالة كبير.","عشق والداها الطرب الأصيل، فكانا يسمعان أم كلثوم قبل النوم، وسمعت أيضًا سيد درويش ومنيرة المهدية وكامل الخلعي، فبدأت تقلّد تلك الأصوات حتى نضج صوتها.","عملت في الغناء والتمثيل في السينما المصرية في الخمسينيات، وكانت من الأصوات المعروفة في الإذاعة."],"sources":["https://ar.wikipedia.org/wiki/%D8%B4%D9%87%D8%B1%D8%B2%D8%A7%D8%AF_%28%D9%85%D8%BA%D9%86%D9%8A%D8%A9%29"]},
{"id":"salehabdelhay","ar":"صالح عبد الحي","en":"Saleh Abdel Hai","y":"حوالي ١٨٩٦ – ١٩٦٢","k":"sing+comp","r":["sing","comp"],"t":"مغنٍّ وملحن مصري لُقّب بفارس الغناء التقليدي، وأمضى نصف قرن في الغناء المتواصل.","w":[],"birthPlace":"القاهرة","notes":"تتضارب المصادر في سنة ميلاده بين ١٨٨٩ و١٨٩٦، ولذلك كُتبت «حوالي».","bio":["صالح عبد الحي مغنٍّ وملحن مصري من أعلام الغناء الشرقي الأصيل، لُقّب بفارس الغناء التقليدي، وتوفي في ٥ مارس ١٩٦٢.","تتلمذ على يد عبده الحامولي وعبد الحي حلمي وسلامة حجازي، ولم يكن في مثل علمهم بأصول الغناء وقواعد الإيقاع والأداء، لكنه لم يكن أقل منهم في موهبة الغناء.","أمضى نصف قرن في الغناء المتواصل، وظل مرتبطًا بالقصيدة والموشح والدور في زمن تحوّلت فيه الأغنية المصرية إلى القالب الحديث.","«في ٣١ مايو ١٩٣٤، ومع انطلاق أول إذاعة رسمية عربية، كان صالح عبد الحي أول مطرب تُبثّ له وصلة غنائية على الهواء.»"],"sources":["https://ar.wikipedia.org/wiki/%D8%B5%D8%A7%D9%84%D8%AD_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%AD%D9%8A","https://en.wikipedia.org/wiki/Saleh_Abdel_Hai","http://www.3ain.net/Article/8534/%D8%A3%D9%88%D9%84-%D9%85%D8%B7%D8%B1%D8%A8-%D9%8A%D8%BA%D9%86%D9%89-%D9%81%D9%89-%D8%A7%D9%84%D8%A5%D8%B0%D8%A7%D8%B9%D8%A9-%D9%85%D8%A7-%D9%84%D8%A7-%D8%AA%D8%B9%D8%B1%D9%81%D9%87-%D8%B9%D9%86-%D9%85%D9%84%D9%83"]},
{"id":"aidaelshaer","ar":"عايدة الشاعر","en":"Aida El-Shaer","y":"١٩٤٠ – ٢٠٠٤","k":"sing","r":["sing"],"t":"مغنية مصرية من الأصوات الشعبية في الستينيات، وزوجة المغني والملحن سيد إسماعيل.","w":["s:sig-aidaelshaer-1","s:sig-aidaelshaer-2","s:sig-aidaelshaer-3","s:sig-aidaelshaer-4","s:sig-aidaelshaer-5","s:sig-aidaelshaer-6",],"birthPlace":"محلة دمنة، المنصورة","bio":["وُلدت عايدة الشاعر في ٢٠ أكتوبر ١٩٤٠ بقرية محلة دمنة في المنصورة، وتوفيت في ٧ مارس ٢٠٠٤، لأسرة محبة للفن، وكانت والدتها تُجيد تجويد القرآن بصوت جميل.","تعلّمت فن الغناء من والدها الذي كان يتمنى أن يسلك أحد أبنائه طريق الفن، وكان شقيقها محمد يجيد العزف على آلات موسيقية عديدة، فكانت ترافقه وهي صغيرة.","غنّت الأغنية الشعبية في الستينيات، وكانت زوجة المغني والملحن سيد إسماعيل."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A7%D9%8A%D8%AF%D8%A9_%D8%A7%D9%84%D8%B4%D8%A7%D8%B9%D8%B1"]},
{"id":"abbasbalidi","ar":"عباس البليدي","en":"Abbas El-Balidi","y":"١٩١٢ – ١٩٩٦","k":"sing+act","r":["sing","act"],"t":"مغني وممثل وملحن مصري بدأ من حفلات الأفراح ثم انضم إلى الإذاعة.","w":[],"birthPlace":"دمياط","bio":["وُلد عباس البليدي في ١ يناير ١٩١٢ بدمياط، وتوفي في ١٩ سبتمبر ١٩٩٦. اشتهر في بداية حياته في حفلات الأفراح.","درس في معهد الموسيقى بمصر، ثم انضم إلى الإذاعة الأهلية في بداية الثلاثينيات، ثم إلى الإذاعة الرسمية عام ١٩٣٤.","قدّم على المسرح أوبريت «ألف ليلة وليلة»، وعمل في السينما في أفلام منها «عنتر وعبلة» (١٩٤٥) و«لك يوم يا ظالم» (١٩٥١) و«أنا بنت ناس» (١٩٥١) و«اديني عقلك» (١٩٥٢) و«الإيمان» (١٩٥٢)."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%A7%D8%B3_%D8%A7%D9%84%D8%A8%D9%84%D9%8A%D8%AF%D9%8A"]},
{"id":"abdelazizmahmoud","ar":"عبد العزيز محمود","en":"Abdel Aziz Mahmoud","y":"١٩١٤ – ١٩٩١","k":"sing","r":["sing"],"t":"مغنٍّ مصري بدأ من الأفراح والموالد في بورسعيد قبل أن تعتمده الإذاعة.","w":[],"realName":"عبد العزيز محمود الخناجري","birthPlace":"سوهاج","bio":["وُلد عبد العزيز محمود الخناجري في ١١ يناير ١٩١٤ بسوهاج، وتوفي في ٢٦ أغسطس ١٩٩١. عمل في شركة «شل» إلى أن أصيب بكسر في إحدى ساقيه فاستغنت عنه الشركة.","احترف حرفة البمبوطية، وكان معروفًا في بورسعيد بخفة الدم وحسن الصوت، فبدأ يتفرغ للغناء ويمارسه كمهنة، واشتهر بالغناء في الأفراح والموالد.","سمعه مدحت عاصم، رئيس قسم الموسيقى والغناء بالإذاعة، فاعتمده بالإذاعة وقدّم له أول لحن، ومن أشهر ما غنّاه «أنا رايح أشتكي»."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2_%D9%85%D8%AD%D9%85%D9%88%D8%AF"]},
{"id":"abdelghanisayed","ar":"عبد الغني السيد","en":"Abdel Ghani El-Sayed","y":"١٩٠٨ – ١٩٦٢","k":"sing","r":["sing"],"t":"مطرب مصري من أصوات الإذاعة في الأربعينيات والخمسينيات، تبنّاه فنيًا زكي مراد.","w":[],"birthPlace":"القاهرة","bio":["وُلد عبد الغني السيد عام ١٩٠٨ في القاهرة، وتوفي في ٩ ديسمبر ١٩٦٢. لم يحظَ بقدر كبير من التعليم، فعمل «أسترجي» في معرض موبيليا شهير بالقاهرة.","لعبت الصدفة دورها في دخوله عالم الفن حين سمعه الملحن زكي مراد، صديق صاحب المعرض، فقرر تبنّيه فنيًا وقدّمه في الأفراح والمناسبات.","اكتُشفت موهبته كمطرب، ثم اشتهر بأغنياته في الأفراح، ولمع صوته في الإذاعة المصرية."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%BA%D9%86%D9%8A_%D8%A7%D9%84%D8%B3%D9%8A%D8%AF"]},
{"id":"alia","ar":"علية التونسية","en":"Oulaya","y":"١٩٣٦ – ١٩٩٠","k":"sing","r":["sing"],"t":"مغنية تونسية بدأت في سن السادسة عشرة، وغنّت في حضرة أم كلثوم عام ١٩٦٨.","w":[],"birthPlace":"تونس","bio":["وُلدت عُليّة التونسية في ٤ نوفمبر ١٩٣٦، وتوفيت في ١٩ مارس ١٩٩٠. بدأت مشوارها الفني في سن السادسة عشرة وحققت نجاحًا ملحوظًا.","في عام ١٩٥٧، بعد استقلال تونس وإعلان الجمهورية ونهضة الإذاعة الوطنية، نجحت في التقدم إلى الإذاعة التي اعتمدتها كمطربة.","بعدما أحيت أم كلثوم حفلًا في تونس عام ١٩٦٨، غنّت علية في حضرة أم كلثوم أغنية «يا حبيبي كل شيء بقضاء» فأعجبت بصوتها."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D9%84%D9%8A%D8%A9_%D8%A7%D9%84%D8%AA%D9%88%D9%86%D8%B3%D9%8A%D8%A9","https://en.wikipedia.org/wiki/Oulaya"]},
{"id":"faydakamel","ar":"فايدة كامل","en":"Fayda Kamel","y":"١٩٣٢ – ٢٠١١","k":"sing+act","r":["sing","act"],"t":"مغنية وممثلة مصرية غنّت نشيد «الوطن الأكبر»، ثم عملت نائبة في مجلس الشعب.","w":[],"bio":["وُلدت فايدة كامل في ١٢ يوليو ١٩٣٢، وتوفيت في ٢١ أكتوبر ٢٠١١. حاصلة على دبلوم المعهد العالي للموسيقى.","غنّت مجموعة من الأغاني الوطنية، منها نشيد «الوطن الأكبر» عام ١٩٦٠، وكانت تشارك بالغناء خلال الأفلام السينمائية.","بعد أن توقفت عن الغناء أصبحت نائبة في مجلس الشعب لعدة دورات عن دائرة الخليفة بالقاهرة، وترأست لجنة الثقافة والإعلام والسياحة في المجلس."],"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%A7%D9%8A%D8%AF%D8%A9_%D9%83%D8%A7%D9%85%D9%84"]},
{"id":"lailanazmy","ar":"ليلى نظمي","en":"Laila Nazmy","y":"مواليد ١٩٤٥","k":"sing+act","r":["sing","act"],"t":"مغنية وممثلة مصرية من الأصوات الشعبية في الستينيات، خريجة المعهد العالي للموسيقى.","w":[],"birthPlace":"الإسكندرية","bio":["وُلدت ليلى نظمي في ١٦ سبتمبر ١٩٤٥ في الإسكندرية، وهي خريجة المعهد العالي للموسيقى عام ١٩٦٨.","غنّت الأغنية الشعبية الخفيفة في الستينيات، ومن أشهر أغانيها «ماخدش العجوز» و«انا ادلع يا رشيدي» و«حلوه يا عروستنا» و«العتبة جزاز» و«ساعة المغارب».","مثّلت في أفلام منها «يوم واحد عسل» (١٩٦٩) و«مذكرات الآنسة منال» (١٩٧١) و«آنسات وسيدات» (١٩٧٤)."],"sources":["https://ar.wikipedia.org/wiki/%D9%84%D9%8A%D9%84%D9%89_%D9%86%D8%B8%D9%85%D9%8A"]},
{"id":"kahlawy","ar":"محمد الكحلاوي","en":"Mohamed El-Kahlawy","y":"١٩١٢ – ١٩٨٢","k":"sing+act","r":["sing","act"],"t":"مطرب ومنشد ديني وممثل مصري، جمع بين الأغنية الوطنية والإنشاد.","w":[],"birthPlace":"منيا القمح، الشرقية","bio":["وُلد محمد الكحلاوي في ١ أكتوبر ١٩١٢ بمنيا القمح في محافظة الشرقية، وتوفي في ٥ أكتوبر ١٩٨٢. نشأ يتيمًا بعد وفاة والدته أثناء ولادته ثم وفاة والده وهو طفل.","تربى في أسرة فنية، احتضنه خاله الفنان محمد مجاهد الكحلاوي الذي كان معاصرًا لصالح عبد الحي وذا صيت في ذلك الوقت.","كان لملازمته لخاله الأثر الكبير فيه، فتشبّع بالحياة الفنية منذ صغره وورث عنه الصوت الجميل، ثم جمع في مسيرته بين الأغنية والإنشاد الديني والتمثيل."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%A7%D9%84%D9%83%D8%AD%D9%84%D8%A7%D9%88%D9%8A"]},
{"id":"mohamedroshdy","ar":"محمد رشدي","en":"Mohamed Roshdy","y":"١٩٢٨ – ٢٠٠٥","k":"sing","r":["sing"],"t":"مغنٍّ مصري أعاد الأغنية الشعبية إلى الإذاعة، وتعاون مع بليغ حمدي وعبد الرحمن الأبنودي.","w":[],"realName":"محمد محمد عبد الرحمن الراجحي","birthPlace":"دسوق، كفر الشيخ","bio":["وُلد محمد محمد عبد الرحمن الراجحي، المعروف بمحمد رشدي، في ٢٠ يوليو ١٩٢٨ بمدينة دسوق في محافظة كفر الشيخ، وتوفي في ٢ مايو ٢٠٠٥. حفظ القرآن الكريم في كُتّاب القرية ثم جاء إلى القاهرة والتحق بمعهد فؤاد الموسيقي.","قدّم أول أغنية له «قولوا لمأذون البلد»، وفتحت له الإذاعة ميكروفونها غناءً وتلحينًا، وسجّل للإذاعة ملحمة «أدهم الشرقاوي» التي نجحت نجاحًا كبيرًا.","مثّل للسينما ستة أفلام، وكون مع بليغ حمدي والشاعر عبد الرحمن الأبنودي واحدًا من أهم تعاونات الأغنية الشعبية في القرن العشرين."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%B1%D8%B4%D8%AF%D9%8A"]},
{"id":"abdelmotaleb","ar":"محمد عبد المطلب","en":"Mohamed Abdel Muttalib","y":"١٩١٠ – ١٩٨٠","k":"sing","r":["sing"],"t":"مطرب مصري من أصوات الموال والأغنية الشعبية، لحن له محمود الشريف وعمل في فرقة عبد الوهاب.","w":[],"realName":"محمد عبد المطلب عبد العزيز الأحمر","birthPlace":"شبراخيت، البحيرة","bio":["وُلد محمد عبد المطلب عبد العزيز الأحمر في ١٣ أغسطس ١٩١٠ بشبراخيت في محافظة البحيرة، وتوفي في ٢١ أغسطس ١٩٨٠. حفظ القرآن واستمع إلى الأسطوانات في قهاوي البلدة.","طلب شقيقه من داود حسني أن يضمه إلى المذهبجية في تخته، وغنّى في مسرح بديعة عام ١٩٣٢، ثم عيّنه محمد عبد الوهاب «كورسي» في فرقته.","أحب غناء المواويل، ولحن له محمود الشريف «بتسأليني بحبك ليه» فنجحت وسجّلها على أسطوانة، ومن أشهر ما غنّاه «النور مكانه في القلوب»."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%85%D8%B7%D9%84%D8%A8"]},
{"id":"kandil","ar":"محمد قنديل","en":"Mohamed Kandil","y":"١٩٢٩ – ٢٠٠٤","k":"sing","r":["sing"],"t":"مغنٍّ مصري من أصوات الإذاعة، غنّى «جميل وأسمر» و«يا رايحين الغورية».","w":[],"realName":"قنديل محمد حسن","birthPlace":"شبرا، القاهرة","bio":["وُلد قنديل محمد حسن، المعروف بمحمد قنديل، في ١١ مارس ١٩٢٩ بشبرا في القاهرة، وتوفي في ٩ يونيو ٢٠٠٤. كان أبوه موسيقيًا من هواة العزف على العود والقانون، وزوج عمته هو الموسيقار والمطرب عبد اللطيف عمر.","تلقى تعليمه في مدارس شبرا ثم التحق بمعهد الموسيقى، وعمل في الغناء بالإذاعة والسينما.","من أشهر أغانيه «جميل وأسمر» و«سماح» و«يا حلو صبح» و«يا رايحين الغورية» و«بين شطين وميّه»، والأخيرتان من تأليف محمد علي أحمد وتلحين كمال الطويل."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D9%82%D9%86%D8%AF%D9%8A%D9%84"]},
{"id":"mahasabry","ar":"مها صبري","en":"Maha Sabry","y":"١٩٣٢ – ١٩٨٩","k":"sing+act","r":["sing","act"],"t":"مغنية وممثلة مصرية اختار لها اسمها الفني عبد السلام النابلسي، وغنّت «ما تزوقيني يا ماما».","w":[],"bio":["وُلدت مها صبري في ٢٢ مايو ١٩٣٢، وتوفيت في ١٦ ديسمبر ١٩٨٩. اختار لها اسمها الفني الفنان عبد السلام النابلسي.","مثّلت وغنّت في مجموعة من الأفلام، منها «لقمة العيش» مع صلاح ذو الفقار عام ١٩٦٠، و«منتهى الفرح» مع حسن يوسف عام ١٩٦٣، و«دنيا» مع صلاح ذو الفقار عام ١٩٧٤.","من أشهر أغانيها «ما تزوقيني يا ماما» التي غنّتها في فيلم «منتهى الفرح» عام ١٩٦٣، ومثّلت أيضًا مع حسين صدقي وإسماعيل ياسين."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D9%87%D8%A7_%D8%B5%D8%A8%D8%B1%D9%8A"]},
{"id":"nazek","ar":"نازك","en":"Nazek","y":"١٩٢٨ – ١٩٩٩","k":"sing+act","r":["sing","act"],"t":"مغنية وممثلة لبنانية عاشت في مصر، بدأت بفيلم «كل دقة في قلبي» مع محمد فوزي.","w":[],"birthPlace":"بيروت","bio":["وُلدت نازك في ١٤ أكتوبر ١٩٢٨، وتوفيت في ٢٦ مارس ١٩٩٩. مغنية وممثلة لبنانية عاشت فترة في مصر، وتنتمي إلى عائلة ليبية استقرت في بيروت.","أول أعمالها فيلم «كل دقة في قلبي» عام ١٩٥٩ مع المغني محمد فوزي، واستمرت بعده في الغناء والتمثيل.","من أغانيها «متقولش كنا»، وعملت في الإذاعة والسينما المصرية في الخمسينيات والستينيات."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%A7%D8%B2%D9%83"]},
{"id":"nouralhoda","ar":"نور الهدى","en":"Nour Al Hoda","y":"١٩٢٤ – ١٩٩٨","k":"sing+act","r":["sing","act"],"t":"مغنية وممثلة لبنانية تميزت بغناء الموشحات، وسماها يوسف وهبي «نور الهدى».","w":[],"realName":"ألكسندرا نقولا بدران","nickname":"أم كلثوم لبنان","birthPlace":"مرسين، تركيا","bio":["وُلدت ألكسندرا نقولا بدران، المعروفة بنور الهدى، في ٢٤ ديسمبر ١٩٢٤ بمدينة مرسين في تركيا، وتوفيت في ٩ يوليو ١٩٩٨.","اكتشف والدها جمال صوتها وكانت تغني في المدرسة والحفلات الخاصة، ثم أسماها يوسف وهبي «نور الهدى»، وهو الاسم الذي اشتهرت به وعرفها به الجمهور المصري.","تميزت بغناء الموشحات وظهر عليها التأثر بالطقوس الدينية ذات النغم الموسيقي، ولُقّبت بـ«أم كلثوم لبنان»، وعملت في السينما المصرية ممثلة ومغنية."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D9%88%D8%B1_%D8%A7%D9%84%D9%87%D8%AF%D9%89","https://en.wikipedia.org/wiki/Nour_Al_Hoda"]},
{"id":"abouelilamohamed","ar":"أبو العلا محمد","en":"Abu El-Ela Mohamed","y":"حوالي ١٨٨٤ – ١٩٢٧","k":"sing+comp","r":["sing","comp"],"t":"مغنٍّ وملحن مصري من جيل الرواد، بدأ قارئًا للقرآن ثم مطربًا متأثرًا بعبده الحامولي.","w":[],"realName":"أبو العلا بن محمد بن حافظ","notes":"المقالة تذكر ١٨٨٤ في المقدمة و١٨٧٨ في المتن، فكُتبت «حوالي».","bio":["أبو العلا بن محمد بن حافظ، مغنٍّ وملحن مصري، توفي في ٥ يناير ١٩٢٧. حفظ القرآن الكريم وهو صغير، ثم بدأ حياته قارئًا له في المناسبات.","اتجه بعد ذلك إلى العمل بالفن، فبدأ مطربًا وملحنًا متأثرًا بأسلوب عبده الحامولي، الذي كان يحب ألحانه ويحرص على حضور أي محفل يشارك فيه.","يُعد من أساتذة جيل الرواد في الغناء المصري، وممن مهّدوا لانتقال الأغنية من قالب الدور والطقطوقة إلى أشكالها الحديثة."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%A8%D9%88_%D8%A7%D9%84%D8%B9%D9%84%D8%A7_%D9%85%D8%AD%D9%85%D8%AF"]},
{"id":"nagridi","ar":"أحمد صبري النجريدي","en":"Ahmed Sabry El-Nagridi","y":"١٩٠٠ – ١٩٦٩","k":"comp","r":["comp"],"t":"ملحن وعازف وطبيب أسنان مصري، ومن أوائل من لحّنوا لأم كلثوم.","w":[],"bio":["أحمد صبري النجريدي ملحن وعازف وطبيب أسنان مصري، عاش بين ١٩٠٠ و١٩٦٩.","كان من أوائل من لحّنوا لأم كلثوم، ومن الأغاني التي لحّنها لها «يا ستي ليه المكايدة» (١٩٢٦) و«يا كروان والنبي سلم» (١٩٢٦) و«والله ما حدش جني» (١٩٢٧) و«خايف يكون حبك ليا شفقة عليا».","قدّم ألحانًا أيضًا للمطربة فتحية أحمد ولأصوات أخرى من جيله، وجمع بين عمل التلحين ومهنة طب الأسنان."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%B5%D8%A8%D8%B1%D9%8A_%D8%A7%D9%84%D9%86%D8%AC%D8%B1%D9%8A%D8%AF%D9%8A"]},
{"id":"ahmedsodky","ar":"أحمد صدقي","en":"Ahmed Sedky","y":"١٩١٦ – ١٩٨٧","k":"comp","r":["comp"],"t":"ملحن مصري ورائد الأوبريتات الغنائية في الإذاعة المصرية، ومن أشهر ألحانه «يا ظالمني».","w":[],"birthPlace":"العياط","bio":["وُلد أحمد صدقي في ٤ أكتوبر ١٩١٦ بمدينة العياط، وتوفي في ١٤ يناير ١٩٨٧.","لحّن لكبار المطربين مثل فتحية أحمد وعبد الحليم حافظ وليلى مراد ومحمد قنديل، ويُعد رائد الأوبريتات الغنائية الموسيقية التي اشتهرت في الإذاعة المصرية لفترة طويلة.","من أشهر ما ارتبط باسمه أغنية «يا ظالمني»، وظل يعمل في التلحين للإذاعة والسينما حتى الثمانينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%B5%D8%AF%D9%82%D9%8A"]},
{"id":"ahmedabdelkader","ar":"أحمد عبد القادر","en":"Ahmed Abdel Kader","y":"مواليد ١٩١٦","k":"sing+comp","r":["sing","comp"],"t":"مغنٍّ وملحن مصري بدأ الغناء في الثامنة، وتخرّج في المعهد العالي للموسيقى عام ١٩٣٩.","w":[],"birthPlace":"كفر الشيخ","bio":["وُلد أحمد عبد القادر في ١٥ أغسطس ١٩١٦ بمحافظة كفر الشيخ. بدأ الغناء وعمره ثماني سنوات في حلقات «الذكر» مع والده.","عندما بلغ الثانية عشرة كان يغني بعض ألحان أم كلثوم ومحمد عبد الوهاب، ثم حصل على دبلوم المعهد العالي للموسيقى عام ١٩٣٩.","من أغانيه «وحوي يا وحوي» و«يا ناري من كتر جفاك» و«طلع القمر»، وعمل مغنيًا وملحنًا في الإذاعة والسينما."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%82%D8%A7%D8%AF%D8%B1_%28%D9%85%D8%BA%D9%86%D9%8A%29"]},
{"id":"husseingonaid","ar":"حسين جنيد","en":"Hussein Gonaid","y":"١٩١٨ – ١٩٩٠","k":"comp","r":["comp"],"t":"موسيقي وملحن مصري من مشاهير التلحين في القرن العشرين، عمل في الإذاعة والسينما.","w":[],"birthPlace":"الإسكندرية","bio":["وُلد حسين جنيد في الإسكندرية في ١٠ نوفمبر ١٩١٨، وتوفي في القاهرة في ١٥ نوفمبر ١٩٩٠.","كان موسيقيًا وملحنًا من المشاهير في عالم التلحين في القرن العشرين، وعمل في الإذاعة والسينما.","لحّن لأصوات متعددة من مطربي الإذاعة، وارتبط اسمه بأغاني الأفلام في الخمسينيات والستينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%8A%D9%86_%D8%AC%D9%86%D9%8A%D8%AF"]},
{"id":"helmybaker","ar":"حلمي بكر","en":"Helmy Bakr","y":"١٩٣٧ – ٢٠٢٤","k":"comp","r":["comp"],"t":"ملحن مصري بلغت ألحانه نحو ١٥٠٠ لحن، وقدّم نحو ٤٨ مسرحية غنائية.","w":[],"bio":["وُلد حلمي بكر عام ١٩٣٧، وتوفي عام ٢٠٢٤. لحّن لكبار المطربين العرب مثل ليلى مراد ووردة الجزائرية ونجاة الصغيرة ومحمد الحلو وعلي الحجار ومدحت صالح.","بلغت ألحانه قرابة ١٥٠٠ لحن، وقدّم نحو ٤٨ مسرحية غنائية من أشهرها «سيدتي الجميلة» و«حواديت» و«موسيقى في الحي الشرقي».","لحّن أيضًا فوازير المناسبات، وكان من الملحنين الذين جمعوا بين المسرح الغنائي والأغنية الإذاعية والسينمائية."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D9%84%D9%85%D9%8A_%D8%A8%D9%83%D8%B1"]},
{"id":"daoudhosny","ar":"داود حسني","en":"Dawood Hosni","y":"١٨٧٠ – ١٩٣٧","k":"sing+comp","r":["sing","comp"],"t":"مغنٍّ وملحن وعازف عود من رواد الطقطوقة المصرية، وُلد باسم دافيد حاييم ليفي.","w":[],"realName":"دافيد حاييم ليفي","bio":["وُلد داود حسني في ٢٦ فبراير ١٨٧٠ لعائلة مصرية من طائفة اليهود القرائين، واسمه في شهادة الميلاد دافيد حاييم ليفي، وتوفي في ١٠ ديسمبر ١٩٣٧.","عاش في حي الصنداقية الشعبي القريب من حي اليهود القرائيين، وعمل مغنيًا وملحنًا وعازف عود.","يُعد واحدًا من عمالقة الموسيقى المصرية ومن رواد قالب الطقطوقة، وقد ضمّ إلى تخته مطربين شبابًا في بداية مشوارهم."],"sources":["https://ar.wikipedia.org/wiki/%D8%AF%D8%A7%D9%88%D8%AF_%D8%AD%D8%B3%D9%86%D9%8A","https://en.wikipedia.org/wiki/Dawood_Hosni"]},
{"id":"sayeddarwish","ar":"سيد درويش","en":"Sayed Darwish","y":"١٨٩٢ – ١٩٢٣","k":"sing+comp","r":["sing","comp"],"t":"مغنٍّ وملحن مصري مجدّد للموسيقى، ولُقّب بـ«فنان الشعب»، وتوفي في الحادية والثلاثين.","w":[],"realName":"السيد درويش البحر","nickname":"فنان الشعب","birthPlace":"الإسكندرية","bio":["وُلد السيد درويش البحر في ١٧ مارس ١٨٩٢ بالإسكندرية، وتوفي في ١٥ سبتمبر ١٩٢٣. يُعد مجدد الموسيقى وباعث النهضة الموسيقية في مصر والوطن العربي.","بدأ ينشد مع أصدقائه ألحان الشيخ سلامة حجازي والشيخ حسن الأزهري، والتحق بالمعهد الديني بالإسكندرية عام ١٩٠٥، ثم عمل في الغناء في المقاهي.","سافر إلى القاهرة وبزغ نجمه هناك، فغيّر في قوالب الأغنية وأدخل الألحان الوطنية والاجتماعية، ومن أشهر أعماله «بلادي بلادي» و«شد الحزام»."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%8A%D8%AF_%D8%AF%D8%B1%D9%88%D9%8A%D8%B4","https://en.wikipedia.org/wiki/Sayed_Darwish"]},
{"id":"nawira","ar":"عبد الحليم نويرة","en":"Abdel-Halim Nowera","y":"١٩١٦ – ١٩٨٥","k":"comp","r":["comp"],"t":"موسيقي مصري أسّس فرقة الموسيقى العربية في مصر.","w":[],"birthPlace":"الصالحية، فاقوس","bio":["وُلد عبد الحليم نويرة في ١٩ يونيو ١٩١٦ بقرية الصالحية في مركز فاقوس، وتوفي عام ١٩٨٥.","التحق في بداية تعليمه بمدرسة سانت جوزيف بالظاهر حيث تعلّم الفرنسية وأتقنها، لكن والده لاحظ ابتعاده عن العربية السليمة فألحقه بكتّاب الشيخ لتعويض ذلك.","كان له الفضل في تأسيس فرقة الموسيقى العربية في مصر، وقادها في أداء القصائد والموشحات والأعمال الكلاسيكية العربية."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%AD%D9%84%D9%8A%D9%85_%D9%86%D9%88%D9%8A%D8%B1%D8%A9","https://en.wikipedia.org/wiki/Abdel-Halim_Nowera"]},
{"id":"abdelazimmohamed","ar":"عبد العظيم محمد","en":"Abdel Azim Mohamed","y":"١٩٢٣ – ٢٠٠٨","k":"comp","r":["comp"],"t":"ملحن مصري تخرّج في المعهد العالي للموسيقى عام ١٩٥٠، وكان من زملاء دفعته عبد الحليم حافظ.","w":[],"bio":["وُلد عبد العظيم محمد في ٧ يناير ١٩٢٣، وتوفي في ٣٠ يناير ٢٠٠٨. حفظ القرآن الكريم، واستمع إلى التراتيل الكنسية.","ذهب إلى القاهرة عام ١٩٤١ والتحق بالمعهد العالي للموسيقى، وكان من طلبة دفعته عبد الحليم حافظ، وتخرّج عام ١٩٥٠.","تعرف على المطرب جلال فكري، فغنّى له أغنيتي «ذكرى» و«أنغام»، ثم لحّن لكبار مطربي الإذاعة في الخمسينيات والستينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85_%D9%85%D8%AD%D9%85%D8%AF_%28%D9%85%D9%84%D8%AD%D9%86%29"]},
{"id":"kamelkhalai","ar":"كامل الخلعي","en":"Kamel Al-Khola'ie","y":"حوالي ١٨٧٠ – ١٩٣١","k":"sing+comp","r":["sing","comp"],"t":"ملحن ومغنٍّ من أعلام الموسيقى المصرية في بدايات القرن العشرين، وله اهتمام بتطور الموسيقى العربية.","w":[],"realName":"محمد كامل الخلعي","birthPlace":"كوم الشقافة، الإسكندرية","notes":"المقالة تذكر ١٨٧٠ في المقدمة و١٨٨١ في المتن، فكُتبت «حوالي».","bio":["محمد كامل الخلعي ملحن ومغنٍّ مصري، توفي في ٥ يونيو ١٩٣١. وُلد بمدينة كوم الشقافة بحي مينا البصل في مديرية الإسكندرية.","كان من أعلام الموسيقى البارزين في مصر في بدايات القرن العشرين، وله اهتمام كبير بالموسيقى العربية وتطورها، متابعًا أثر الموسيقى التركية فيها.","غنى من ألحانه مطربو جيله، وكان أحد الأصوات التي نشأت على سماعها الأجيال التالية في الإسكندرية والقاهرة."],"sources":["https://ar.wikipedia.org/wiki/%D9%83%D8%A7%D9%85%D9%84_%D8%A7%D9%84%D8%AE%D9%84%D8%B9%D9%8A","https://en.wikipedia.org/wiki/Kamel_al-Khola%27ie"]},
{"id":"mohamedsultan","ar":"محمد سلطان","en":"Mohamed Sultan","y":"١٩٣٧ – ٢٠٢٢","k":"comp+act","r":["comp","act"],"t":"ملحن وممثل مصري، لحّن لفايزة أحمد أشهر أغانيها، وكان زوجها.","w":[],"birthPlace":"الإسكندرية","bio":["وُلد محمد سلطان في ٢٠ يوليو ١٩٣٧ بالإسكندرية، وتوفي في ١٣ نوفمبر ٢٠٢٢. عُرف في بداياته ممثلًا، وترك الكلية البحرية وحصل على ليسانس الحقوق عام ١٩٦٠.","اتجه بعد ذلك إلى التلحين، وتزوج الفنانة فايزة أحمد ولحّن لها أشهر أغانيها: «غريب يا زمان» و«رسالة إلى امرأة» و«قاعد معايا» و«أخد حبيبي».","جمع في مسيرته بين التمثيل والتلحين، وظل من ملحني الستينيات المعروفين في الإذاعة والسينما."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%B3%D9%84%D8%B7%D8%A7%D9%86_%28%D9%85%D9%84%D8%AD%D9%86%29"]},
{"id":"mahmoudsharif","ar":"محمود الشريف","en":"Mahmoud El-Sherif","y":"١٩١٢ – ١٩٩٠","k":"comp","r":["comp"],"t":"ملحن مصري لحّن «رمضان جانا»، وتزوج لفترة قصيرة من أم كلثوم.","w":[],"bio":["وُلد محمود الشريف في ٢ سبتمبر ١٩١٢، وتوفي في ٢٩ يوليو ١٩٩٠. تزوج لفترة قصيرة من المطربة أم كلثوم رغم أنها لم تغنِّ من ألحانه أي أغنية.","لحّن لكارم محمود «على شط بحر الهوى»، ولمحمد قنديل «ثلاث سلامات»، ولشهرزاد «أحب اسمك»، ولشفيق جلال «لما رمتنا العين».","ومن أشهر ألحانه «رمضان جانا» لمحمد عبد المطلب، وهي الأغنية التي يُستقبل بها شهر رمضان في مصر، و«بياع الهوى»."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81"]},
{"id":"ahmedshafikkamel","ar":"أحمد شفيق كامل","en":"Ahmed Shafik Kamel","y":"١٩٢٩ – ٢٠٠٨","k":"lyr","r":["lyr"],"t":"شاعر غنائي مصري كتب لأم كلثوم «أنت عمري» و«أمل حياتي»، ولُقّب بشاعر الهرمين.","w":[],"nickname":"شاعر الهرمين","bio":["وُلد أحمد شفيق كامل في ٩ يونيو ١٩٢٩، وتوفي في ٣١ أغسطس ٢٠٠٨. يُعد من أشهر شعراء الأغنية العربية في القرن العشرين.","ألف أشهر أغاني أم كلثوم مثل «أنت عمري» و«أمل حياتي» و«الحب كله» و«ليلة الحب»، ولُقّب بشاعر الهرمين لأنه كتب أغاني كوكب الشرق التي لحّنها محمد عبد الوهاب.","لُقّب أيضًا بشاعر «لقاء السحاب» الذي جمع أم كلثوم بعبد الوهاب، وكتب لكبار المطربين في النصف الثاني من القرن العشرين."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%B4%D9%81%D9%8A%D9%82_%D9%83%D8%A7%D9%85%D9%84"]},
{"id":"fouadnagm","ar":"أحمد فؤاد نجم","en":"Ahmed Fouad Negm","y":"١٩٢٩ – ٢٠١٣","k":"lyr","r":["lyr"],"t":"شاعر عامية مصري لُقّب بـ«الفاجومي»، ارتبط اسمه بأغاني الشيخ إمام.","w":[],"nickname":"الفاجومي","birthPlace":"كفر أبو نجم، أبو حماد، الشرقية","bio":["وُلد أحمد فؤاد نجم في ٢٢ مايو ١٩٢٩ بقرية كفر أبو نجم في مدينة أبو حماد بمحافظة الشرقية، وتوفي في ٣ ديسمبر ٢٠١٣. يُعد أحد أهم شعراء العامية في مصر.","لُقّب بـ«الفاجومي المصري» بسبب سجنه عدة مرات، وارتبط اسمه بملحن ومغنٍّ هو الشيخ إمام، حيث تلازم شعره مع غنائه.","عبّرت أعماله المشتركة مع الشيخ إمام عن روح السياسة والشارع المصري، ومن أشهر ما غُنّي من كلماته «شيد قصورك» و«مصر يا أمّة يا بهيّة»."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D9%81%D8%A4%D8%A7%D8%AF_%D9%86%D8%AC%D9%85","https://en.wikipedia.org/wiki/Ahmed_Fouad_Negm"]},
{"id":"habrouk","ar":"إسماعيل الحبروك","en":"Ismail El-Habrouk","y":"١٩٢٥ – ١٩٦١","k":"lyr","r":["lyr"],"t":"شاعر غنائي وصحفي وناقد مصري، رأس تحرير «الجمهورية» و«الشعب»، وتوفي في السادسة والثلاثين.","w":[],"birthPlace":"أبو حمص، البحيرة","bio":["وُلد إسماعيل الحبروك في ٥ يناير ١٩٢٥ بأبو حمص في محافظة البحيرة، وتوفي في ١٦ مارس ١٩٦١ عن عمر يناهز ٣٦ عامًا. حصل على ليسانس الحقوق من جامعة الإسكندرية عام ١٩٤٨.","عمل بالصحافة، فرأس تحرير مجلة «الجيل» ثم جريدة «الشعب» ثم جريدة «الجمهورية».","كتب الشعر الغنائي والنقد الأدبي إلى جانب عمله الصحفي، ونُشرت أعماله في الصحف والمجلات المصرية في الخمسينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%A5%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84_%D8%A7%D9%84%D8%AD%D8%A8%D8%B1%D9%88%D9%83"]},
{"id":"husseinsayed","ar":"حسين السيد","en":"Hussein El-Sayed","y":"١٩١٦ – ١٩٨٣","k":"lyr","r":["lyr"],"t":"شاعر غنائي مصري كتب لعبد الحليم حافظ وغيره، ومن أشهر ما كتبه «أهواك».","w":[],"birthPlace":"طنطا","bio":["وُلد حسين السيد في ١٥ مارس ١٩١٦ في طنطا من أب مصري وأم تركية، وتوفي في ٢٧ مارس ١٩٨٣.","نشأ في بيت خاله في طنطا، وكان شيخًا لإحدى التكايا التي يتجمع فيها الدراويش، وهو ما قرّبه من الغناء والإنشاد في سن مبكرة.","كتب الأغنية العاطفية والوطنية، ومن أشهر ما كتبه لعبد الحليم حافظ «أهواك»، إلى جانب أعمال لمطربين آخرين في الخمسينيات والستينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%8A%D9%86_%D8%A7%D9%84%D8%B3%D9%8A%D8%AF"]},
{"id":"sayedshehab","ar":"سيد حجاب","en":"Sayed Hegab","y":"١٩٤٠ – ٢٠١٧","k":"lyr","r":["lyr"],"t":"شاعر عامية مصري كتب للكثير من الأعمال الدرامية والتلفزيونية المصرية.","w":[],"birthPlace":"المطرية، الدقهلية","bio":["وُلد سيد حجاب في ٢٣ سبتمبر ١٩٤٠ بمدينة المطرية في محافظة الدقهلية، وتوفي في ٢٥ يناير ٢٠١٧.","التحق بقسم العمارة بكلية هندسة جامعة الإسكندرية عام ١٩٥٦، ثم انتقل إلى قسم آخر بعد أن غلب عليه الشعر.","عُرف بكتابة أشعاره باللهجة العامية المصرية لكثير من الأعمال الدرامية والتلفزيونية، وكتب أغاني المسلسلات التي بقيت في ذاكرة المشاهدين."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%8A%D8%AF_%D8%AD%D8%AC%D8%A7%D8%A8"]},
{"id":"salehgawdat","ar":"صالح جودت","en":"Saleh Gawdat","y":"١٩١٢ – ١٩٧٦","k":"lyr","r":["lyr"],"t":"شاعر وقاص وروائي مصري لحّن كبار الملحنين قصائده وغناها مشاهير المطربين.","w":[],"birthPlace":"الزقازيق","bio":["وُلد صالح بن كمال الدين جودت في مدينة الزقازيق بمحافظة الشرقية في ١٢ ديسمبر ١٩١٢، وتوفي عام ١٩٧٦، لأسرة متوسطة الحال كان والدها مهندسًا زراعيًا.","عمل في الصحافة والأدب، فكتب الشعر والقصة والرواية.","لحّن كبار الملحنين قصائده وغناها مشاهير المطربين، فجمع بين الشعر الفصيح والأغنية المغناة في منتصف القرن العشرين."],"sources":["https://ar.wikipedia.org/wiki/%D8%B5%D8%A7%D9%84%D8%AD_%D8%AC%D9%88%D8%AF%D8%AA"]},
{"id":"salahabdelsabour","ar":"صلاح عبد الصبور","en":"Salah Abdel Sabour","y":"١٩٣١ – ١٩٨١","k":"lyr","r":["lyr"],"t":"شاعر فصحى مصري من أعلام الشعر العربي، ومن رواد الشعر الحر، وعمل محررًا أدبيًا وصحفيًا.","w":[],"realName":"محمد صلاح الدين عبد الصبور يوسف الحواتكي","birthPlace":"الزقازيق","bio":["وُلد محمد صلاح الدين عبد الصبور يوسف الحواتكي في ٣ مايو ١٩٣١ بمدينة الزقازيق، وتوفي عام ١٩٨١. يُعد من أعلام الشعر العربي ومن رواد الشعر الحر.","عمل محررًا أدبيًا لجريدة «الأهرام» ولمجلتي «روز اليوسف» و«صباح الخير»، ثم نائبًا لرئيس تحرير «روز اليوسف»، ومديرًا عامًا لدار الكتاب العربي، ورئيسًا لتحرير مجلة «الكاتب».","تولى مناصب ثقافية رسمية منها وكيل وزارة الثقافة لشؤون الثقافة الجماهيرية، وكتب للمسرح الشعري إلى جانب دواوينه."],"sources":["https://ar.wikipedia.org/wiki/%D8%B5%D9%84%D8%A7%D8%AD_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B5%D8%A8%D9%88%D8%B1","https://en.wikipedia.org/wiki/Salah_Abdel_Sabour"]},
{"id":"abdelrahmanelabnoudi","ar":"عبد الرحمن الأبنودي","en":"Abdel Rahman El-Abnudi","y":"١٩٣٨ – ٢٠١٥","k":"lyr","r":["lyr"],"t":"شاعر عامية مصري من أشهر شعراء مصر، نشأ على سماع السيرة الهلالية في قنا.","w":[],"nickname":"الخال","birthPlace":"أبنود، قنا","bio":["وُلد عبد الرحمن الأبنودي عام ١٩٣٨ في قرية أبنود بمحافظة قنا في صعيد مصر، وتوفي في ٢١ أبريل ٢٠١٥. كان أبوه الشيخ محمود الأبنودي يعمل مأذونًا شرعيًا.","انتقل إلى مدينة قنا، وهناك استمع إلى أغاني السيرة الهلالية التي أثّرت فيه، ثم صار من أشهر شعراء العامية في مصر.","جمع بين توثيق السيرة الهلالية والأغنية الشعبية، وكتب للأغنية الوطنية والعاطفية، وتعاون مع محمد رشدي وبليغ حمدي في أعمال بارزة."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86_%D8%A7%D9%84%D8%A3%D8%A8%D9%86%D9%88%D8%AF%D9%8A","https://en.wikipedia.org/wiki/Abdel_Rahman_el-Abnudi"]},
{"id":"abdelfattahmostafa","ar":"عبد الفتاح مصطفى","en":"Abdel Fattah Mostafa","y":"مواليد ١٩٢٤","k":"lyr","r":["lyr"],"t":"شاعر غنائي مصري بدأ في الأربعينيات، وغنى له محمد عبد الوهاب ثم كثير من المطربين.","w":[],"realName":"عبد الفتاح مصطفى الغمراوي","birthPlace":"الجمالية، القاهرة","bio":["وُلد عبد الفتاح مصطفى الغمراوي في حي الجمالية بالقاهرة في ٢٣ يناير ١٩٢٤، وتخرج في كلية الحقوق بجامعة القاهرة ونال دبلومة في الشريعة الإسلامية.","في الأربعينيات بدأ مشواره في كتابة الأغاني، وغنى له موسيقار مصر محمد عبد الوهاب، ثم غنى له كثير من المطربين.","في الخمسينيات صار من كتّاب المسلسلات والبرامج الإذاعية، وكتب الأغنية العاطفية والدينية للإذاعة."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%81%D8%AA%D8%A7%D8%AD_%D9%85%D8%B5%D8%B7%D9%81%D9%89"]},
{"id":"abdelwahabmohamed","ar":"عبد الوهاب محمد","en":"Abdel Wahab Mohamed","y":"١٩٣٠ – ١٩٩٦","k":"lyr","r":["lyr"],"t":"شاعر غنائي مصري من أشهر كتاب الأغنية في النصف الثاني من القرن العشرين، كتب «حب إيه» لأم كلثوم.","w":[],"birthPlace":"حي الأزهر، القاهرة","bio":["وُلد عبد الوهاب محمد في ٧ نوفمبر ١٩٣٠ بحي الأزهر، وتوفي في ١٥ يناير ١٩٩٦. يُعد من أشهر كتاب الأغنية المصرية في النصف الثاني من القرن العشرين.","كتب العديد من الأغاني لمعظم المطربين والمطربات المصريين والعرب.","من أشهر ما كتبه لكوكب الشرق أم كلثوم أغنية «حب إيه» عام ١٩٦٠ بتلحين بليغ حمدي، وهي من أشهر أغانيها في تلك المرحلة."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%88%D9%87%D8%A7%D8%A8_%D9%85%D8%AD%D9%85%D8%AF"]},
{"id":"alimahmoudtaha","ar":"علي محمود طه","en":"Ali Mahmoud Taha","y":"١٩٠١ – ١٩٤٩","k":"lyr","r":["lyr"],"t":"شاعر مصري من أبرز شعراء المدرسة الرومانسية العربية، غُنّيت بعض قصائده.","w":[],"realName":"علي محمود طه المهندس","birthPlace":"المنصورة","bio":["وُلد علي محمود طه المهندس عام ١٩٠١، وتوفي عام ١٩٤٩. يُعد من أبرز شعراء المدرسة الرومانسية العربية، مع جبران خليل جبران وبدر شاكر السياب وأمل دنقل وأحمد زكي أبو شادي.","نشأ في المنصورة، والتحق بمدرسة الفنون التطبيقية في القاهرة حيث درس هندسة المباني وتخرج منها، فعُرف بلقب «المهندس».","غُنّيت بعض قصائده من كبار المطربين، ومن أشهر دواوينه الشعرية ما كتبه في الأربعينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D9%84%D9%8A_%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%B7%D9%87","https://en.wikipedia.org/wiki/Ali_Mahmoud_Taha"]},
{"id":"fouadhadad","ar":"فؤاد حداد","en":"Fouad Haddad","y":"١٩٢٧ – ١٩٨٥","k":"lyr","r":["lyr"],"t":"شاعر عامية مصري كتب للسياسة والحياة اليومية، وتعاون مع ملحني عصره في أغانٍ مغنّاة.","w":[],"realName":"فؤاد سليم حداد","birthPlace":"الظاهر، القاهرة","bio":["وُلد فؤاد سليم أمين حداد في ٣٠ أكتوبر ١٩٢٧ بحي الظاهر بالقاهرة، وتوفي في ١ نوفمبر ١٩٨٥. كان والده سليم أمين حداد من بلدة عبية في لبنان.","يُعد من أبرز شعراء العامية المصرية في القرن العشرين، ومن المدافعين عن القضية الفلسطينية في منتصف القرن.","كتب للأغنية المغناة وللإذاعة، وجمع في شعره بين اليومي والسياسي والوجداني."],"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%A4%D8%A7%D8%AF_%D8%AD%D8%AF%D8%A7%D8%AF","https://en.wikipedia.org/wiki/Fouad_Haddad"]},
{"id":"fathyqora","ar":"فتحي قورة","en":"Fathy Qora","y":"١٩١٩ – ١٩٧٧","k":"lyr","r":["lyr"],"t":"كاتب أغاني وشاعر غنائي مصري، رحل في الثامنة والخمسين بعد أن وضع علامات في مسيرة مطربين كثيرين.","w":[],"birthPlace":"العلاقمة، ههيا، الشرقية","bio":["وُلد فتحي محمد قورة في ١٩ نوفمبر ١٩١٩ بقرية العلاقمة في مركز ههيا بمحافظة الشرقية، وتوفي في ١٨ أغسطس ١٩٧٧.","خلال حياته القصيرة، إذ توفي في الثامنة والخمسين، استطاع أن يملأ الساحة الفنية أعمالًا، وأن يضع علامات فارقة في حياة المطربين الذين عمل معهم.","كتب لكبار المطربين في الخمسينيات والستينيات، وارتبط اسمه بأغانٍ ظلت معروفة بعد رحيله."],"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%AA%D8%AD%D9%8A_%D9%82%D9%88%D8%B1%D8%A9"]},
{"id":"kamelshennawy2","ar":"كامل الشناوي","en":"Kamel El-Shennawy","y":"١٩٠٨ – ١٩٦٥","k":"lyr","r":["lyr"],"t":"شاعر وصحفي مصري كتب «لا تكذبي»، وعمل بالصحافة مع طه حسين.","w":[],"realName":"مصطفى كامل الشناوي","birthPlace":"نوسا البحر، أجا، الدقهلية","bio":["وُلد كامل الشناوي في ٧ ديسمبر ١٩٠٨ في «نوسا البحر» بمركز أجا في محافظة الدقهلية، وتوفي عام ١٩٦٥. سُمّي في الأصل «مصطفى كامل» تيمنًا بالزعيم الوطني، وكان ميلاده بعد تسعة أشهر من وفاته.","عمل بالصحافة مع الدكتور طه حسين في «جريدة الوادي» عام ١٩٣٠، وكان والده الشيخ سيد الشناوي من رجال القضاء الشرعي.","كتب الأغنية العاطفية، ومن أشهر ما كتبه «لا تكذبي»، إلى جانب مقالاته وأعماله الصحفية."],"sources":["https://ar.wikipedia.org/wiki/%D9%83%D8%A7%D9%85%D9%84_%D8%A7%D9%84%D8%B4%D9%86%D8%A7%D9%88%D9%8A"]},
{"id":"maamounshennawy","ar":"مأمون الشناوي","en":"Maamoun El-Shennawy","y":"١٩١٤ – ١٩٩٤","k":"lyr","r":["lyr"],"t":"شاعر غنائي مصري من جيل الرواد، كتب لأم كلثوم «أنساك» ولعبد الحليم وفريد.","w":[],"bio":["وُلد مأمون الشناوي في ٢٨ أكتوبر ١٩١٤، وتوفي في ٢٧ يونيو ١٩٩٤. يُعد من أبرز الشعراء الغنائيين في مصر ومن جيل الرواد.","كان له دور في إعادة صياغة أغاني الفلاحين والأغنيات الشعبية الفلكورية المصرية.","شارك بتأليف أغانٍ لكبار المغنين، وعلى رأسهم أم كلثوم في أغنية «أنساك»، وكذلك محمد عبد الوهاب وعبد الحليم حافظ وفريد الأطرش وليلى مراد."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%A3%D9%85%D9%88%D9%86_%D8%A7%D9%84%D8%B4%D9%86%D8%A7%D9%88%D9%8A"]},
{"id":"mohamedhamza","ar":"محمد حمزة","en":"Mohamed Hamza","y":"١٩٤٠ – ٢٠١٠","k":"lyr","r":["lyr"],"t":"شاعر غنائي مصري بدأ عام ١٩٦٣ بأغنية لفايزة أحمد، وبلغ رصيده نحو ١٢٠٠ أغنية.","w":[],"bio":["وُلد محمد حمزة في ٢٠ يونيو ١٩٤٠، وتوفي في ١٨ يونيو ٢٠١٠. بدأ كتابة الشعر الغنائي باحتراف عام ١٩٦٣ عندما قدّمته فايزة أحمد بأغنية «أؤمر يا قمر».","وصل رصيده إلى نحو ١٢٠٠ أغنية عاطفية وشعبية ووطنية.","غنّى من كلماته عبد الحليم حافظ ونجاة الصغيرة وفايزة أحمد وشادية ووردة الجزائرية وصباح ومحمد رشدي وعفاف راضي وغيرهم."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%AD%D9%85%D8%B2%D8%A9_%28%D8%B4%D8%A7%D8%B9%D8%B1%29"]},
{"id":"mahmoudhassanismail","ar":"محمود حسن إسماعيل","en":"Mahmoud Hassan Ismail","y":"١٩١٠ – ١٩٧٧","k":"lyr","r":["lyr"],"t":"شاعر فصحى مصري نبغ مبكرًا، وغنّى له عبد الوهاب وأم كلثوم وعبد الحليم.","w":[],"birthPlace":"النخيلة، أسيوط","bio":["وُلد محمود حسن إسماعيل عام ١٩١٠ ببلدة النخيلة في محافظة أسيوط، وتوفي عام ١٩٧٧. نبغ في الشعر مبكرًا فأصدر ديوانه الأول «أغاني الكوخ» وهو طالب عام ١٩٣٥.","غنّى له من شعره محمد عبد الوهاب وأم كلثوم وعبد الحليم حافظ.","له دواوين كثيرة منها «لا بد» و«تائهون»، ويُعد من أبرز شعراء الفصحى الذين دخلوا الأغنية المصرية."],"sources":["https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%AD%D8%B3%D9%86_%D8%A5%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84"]},
{"id":"ahmedbadrakhan","ar":"أحمد بدرخان","en":"Ahmed Badrakhan","y":"١٩٠٩ – ١٩٦٩","k":"dir","r":["dir"],"t":"مخرج من رواد السينما المصرية، تميز بإخراج الأفلام الغنائية.","w":[],"bio":["أحمد بدرخان مخرج من رواد السينما المصرية الأوائل، عاش بين ١٩٠٩ و١٩٦٩. تميز بإخراج الأفلام الغنائية.","اختار نقاد عام ٢٠٢٣ أربعة من أفلامه الغنائية ضمن قائمة أفضل مئة فيلم غنائي مصري، وإن لم يكن من بينها فيلمه الغنائي «دنانير»، وهو فيلمه الوحيد الذي ظهر سابقًا في قائمة أفضل مئة فيلم مصري الصادرة عام ١٩٩٦.","أخرج «الوردة البيضاء» (١٩٣٣) و«لحن الوفاء» (١٩٥٥)، وعمل في السينما المصرية في مرحلة تأسيسها."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%A8%D8%AF%D8%B1%D8%AE%D8%A7%D9%86","https://en.wikipedia.org/wiki/Ahmed_Badrakhan"]},
{"id":"ahmedkamelmorsi","ar":"أحمد كامل مرسي","en":"Ahmed Kamel Morsi","y":"١٩٠٩ – ١٩٨٧","k":"dir","r":["dir"],"t":"مخرج سينمائي وتلفزيوني ومسرحي وناقد ومترجم، بدأ من معهد التمثيل الحكومي الأول.","w":[],"birthPlace":"القاهرة","bio":["وُلد أحمد كامل مرسي في محافظة القاهرة في ١ يونيو ١٩٠٩، وتوفي في ٣ أغسطس ١٩٨٧. حصل على ليسانس الآداب من جامعة القاهرة عام ١٩٣١.","التحق بمعهد التمثيل الحكومي الأول الذي افتتح عام ١٩٣٠، وكان من أوائل دفعته.","عمل مخرجًا سينمائيًا وتلفزيونيًا ومسرحيًا، وكان ناقدًا فنيًا ومؤلفًا ومترجمًا، وأخرج أفلامًا ومسلسلات في الخمسينيات والستينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D9%83%D8%A7%D9%85%D9%84_%D9%85%D8%B1%D8%B3%D9%8A"]},
{"id":"ibrahimlama","ar":"إبراهيم لاما","en":"Ibrahim Lama","y":"١٩٠٤ – ١٩٥٣","k":"dir+act","r":["dir","act"],"t":"من رواد السينما في الإسكندرية، وصل مع أخيه بدر لاما بأول أجهزة سينمائية إلى العالم العربي.","w":[],"bio":["إبراهيم لاما ممثل ومخرج فلسطيني، عاش بين ١٩٠٤ و١٤ مايو ١٩٥٣. وصل إلى الإسكندرية هو وأخوه بدر لاما، وكانت عائلتهما قد هاجرت إلى شيلي في أمريكا الجنوبية.","كانا في طريقهما إلى فلسطين ومعهما معدات وأجهزة سينمائية كانت الأولى من نوعها في العالم العربي، لكنهما قررا الإقامة في الإسكندرية بسبب مرض إبراهيم في الطريق.","أسس مع أخيه استوديو لاما وأنتج وأخرج أفلامًا، فكان من رواد السينما المصرية في الإسكندرية."],"sources":["https://ar.wikipedia.org/wiki/%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85_%D9%84%D8%A7%D9%85%D8%A7"]},
{"id":"elsayedbeder","ar":"السيد بدير","en":"El-Sayed Beder","y":"١٩١٥ – ١٩٨٦","k":"dir+act","r":["dir","act"],"t":"كاتب ومخرج ومسرحي مصري، بدأ سينمائيًا بفيلم «وحيدة» (١٩٤٤).","w":[],"birthPlace":"أبو الشقوق، كفر صقر، الشرقية","bio":["وُلد السيد بدير في ١١ يناير ١٩١٥ بأبو الشقوق في مركز كفر صقر بمحافظة الشرقية، وتوفي في ٣٠ أغسطس ١٩٨٦.","كانت أولى أعماله في السينما فيلم «وحيدة» عام ١٩٤٤، ثم «السوق السوداء» في العام التالي، ثم «الماضي المجهول» و«النائب العام».","كتب وأخرج للمسرح والسينما، إلا أن شهرته الحقيقية تحققت أيضًا كممثل، إذ أدى أدوارًا بقيت في ذاكرة الجمهور."],"sources":["https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D8%B3%D9%8A%D8%AF_%D8%A8%D8%AF%D9%8A%D8%B1"]},
{"id":"badrlama","ar":"بدر لاما","en":"Badr Lama","y":"١٩٠٧ – ١٩٤٧","k":"dir+act","r":["dir","act"],"t":"ممثل ومخرج فلسطيني، من رواد السينما في الإسكندرية مع أخيه إبراهيم.","w":[],"realName":"بدر عبد الله إبراهيم الأعمى (لاما)","bio":["وُلد بدر عبد الله إبراهيم الأعمى (لاما) في ٢٣ أبريل ١٩٠٧، وتوفي في ١ أكتوبر ١٩٤٧. هاجر في بداية حياته إلى شيلي في أمريكا الجنوبية.","جاء مع أخيه إبراهيم لاما إلى مصر للعمل في السينما المصرية، وكانا أول من أحضر أجهزة ومعدات سينمائية إلى العالم العربي، متوجهين إلى حيفا.","استقرّا في الإسكندرية وأسسا استوديو لاما، فأخرج ومثّل في أفلام من إنتاج الاستوديو في الثلاثينيات والأربعينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%A8%D8%AF%D8%B1_%D9%84%D8%A7%D9%85%D8%A7","https://en.wikipedia.org/wiki/Badr_Lama"]},
{"id":"gamalmadkour","ar":"جمال مدكور","en":"Gamal Madkour","y":"١٩٠٨ – ١٩٨٢","k":"dir","r":["dir"],"t":"مخرج ومونتير وكاتب مصري بدأ بالأفلام التسجيلية ثم المونتاج في «مصر للتمثيل والسينما».","w":[],"birthPlace":"القاهرة","bio":["وُلد جمال مدكور في ٥ نوفمبر ١٩٠٨ بمدينة القاهرة، وتوفي في ٤ مارس ١٩٨٢. درس الإخراج السينمائي بالمراسلة في الكلية السينمائية العالمية بباريس عام ١٩٣٣.","بدأ حياته الفنية مخرجًا للأفلام التسجيلية، ثم عمل مونتيرًا بشركة «مصر للتمثيل والسينما» لعدد كبير من الأفلام المصرية.","جمع بعد ذلك بين الإخراج والتأليف، وأخرج أفلامًا في الأربعينيات والخمسينيات."],"sources":["https://ar.wikipedia.org/wiki/%D8%AC%D9%85%D8%A7%D9%84_%D9%85%D8%AF%D9%83%D9%88%D8%B1"]},
{"id":"hossameldinmostafa","ar":"حسام الدين مصطفى","en":"Houssam El-Din Mustafa","y":"١٩٢٦ – ٢٠٠٠","k":"dir","r":["dir"],"t":"مخرج مصري برع في أفلام الأكشن، أخرج فيلم «مدرسة المشاغبين» (١٩٧٣).","w":[],"birthPlace":"السيدة زينب، القاهرة","bio":["وُلد حسام الدين محمد مصطفى في ٥ مايو ١٩٢٦ بحي السيدة زينب في القاهرة، وتوفي في ٢٢ فبراير ٢٠٠٠. تخرج في المعهد العالي للسينما عام ١٩٥٠.","سافر إلى الولايات المتحدة لدراسة الإخراج على يد أكبر مخرجي هوليود في ذلك الوقت، ثم عاد إلى القاهرة عام ١٩٥٦.","برع في أفلام الأكشن، وأخرج فيلم «مدرسة المشاغبين» عام ١٩٧٣، وهو العمل السينمائي المستقل عن مسرحية علي سالم التي حملت العنوان نفسه."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D8%A7%D9%85_%D8%A7%D9%84%D8%AF%D9%8A%D9%86_%D9%85%D8%B5%D8%B7%D9%81%D9%89","https://en.wikipedia.org/wiki/Houssam_El-Din_Mustafa"]},
{"id":"husseinfawzi","ar":"حسين فوزي","en":"Hussein Fawzi","y":"١٩٠٤ – ١٩٦٢","k":"dir","r":["dir"],"t":"مخرج ومنتج وكاتب سيناريو مصري، من أشهر أفلامه «تمر حنة».","w":[],"birthPlace":"المنصورة","bio":["وُلد حسين فوزي في ٤ سبتمبر ١٩٠٤ بمدينة المنصورة، وتوفي في ٩ أغسطس ١٩٦٢.","كان الشقيق الأوسط بين المخرج أحمد جلال والمخرج عباس كامل، وحرص كل منهم على أن تكون له شخصيته الفنية المستقلة.","عمل مخرجًا ومنتجًا وكاتب سيناريو، ومن أشهر الأفلام التي أخرجها «تمر حنة»."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%8A%D9%86_%D9%81%D9%88%D8%B2%D9%8A_%28%D9%85%D8%AE%D8%B1%D8%AC%29"]},
{"id":"husseinkamal","ar":"حسين كمال","en":"Hussein Kamal","y":"١٩٣٤ – ٢٠٠٣","k":"dir","r":["dir"],"t":"مخرج مصري له نحو ٣٠ فيلمًا، أخرج «أبي فوق الشجرة» (١٩٦٩).","w":[],"birthPlace":"القاهرة","bio":["وُلد حسين كمال في ١٧ أغسطس ١٩٣٤ في القاهرة لأب مصري وأم يونانية، وتوفي في ٢٣ مارس ٢٠٠٣.","درس في معهد باريس للسينما، ثم درس الإخراج المسرحي والدراما في روما.","على مدى ثلاثين عامًا قدّم أعمالًا للتلفزيون والمسرح والسينما، وله نحو ٣٠ فيلمًا تُعد من علامات السينما المصرية، منها «أبي فوق الشجرة» (١٩٦٩)."],"sources":["https://ar.wikipedia.org/wiki/%D8%AD%D8%B3%D9%8A%D9%86_%D9%83%D9%85%D8%A7%D9%84","https://en.wikipedia.org/wiki/Hussein_Kamal"]},
{"id":"saadardash","ar":"سعد أردش","en":"Saad Ardash","y":"١٩٢٤ – ٢٠٠٨","k":"act+dir","r":["act","dir"],"t":"ممثل ومخرج مسرحي مصري، بدأ من عروض الهواة في مخازن السكة الحديد.","w":[],"bio":["وُلد سعد أردش في ١٦ يونيو ١٩٢٤، وتوفي في ١٣ يونيو ٢٠٠٨. بدأ حياته موظفًا بالسكك الحديدية، واستخدم مخازنها في تقديم عروض مسرحية للهواة.","انتقل بعد ذلك إلى القاهرة ليلتحق بمعهد التمثيل ويحصل على دبلومه عام ١٩٥٠.","ذهب مع مجموعة من زملائه خريجي المعهد إلى زكي طليمات، الذي كان عميدًا للمعهد، فعملوا في المسرح الحديث، وأصبح أردش من ممثلي المسرح ومخرجيه المعروفين."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D8%B9%D8%AF_%D8%A3%D8%B1%D8%AF%D8%B4"]},
{"id":"saadarafa","ar":"سعد عرفة","en":"Saad Arafa","y":"١٩٢٣ – ١٩٩٨","k":"dir","r":["dir"],"t":"مخرج ومؤلف ومنتج مصري جمع بين التأليف والإنتاج والإخراج.","w":[],"bio":["وُلد سعد عرفة في ١ أبريل ١٩٢٣، وتوفي في ١ يوليو ١٩٩٨. بدأ حياته الفنية كاتبًا للقصة منذ عام ١٩٤٠.","عمل مساعد مخرج لعدد من المخرجين منذ عام ١٩٤٥، منهم عاطف سالم.","جمع بين التأليف والإنتاج والإخراج، وألف وأخرج «مع الذكريات» الذي عُرض بعد عام من إطلاقه في لندن وحاز دور الأحدب فيه استحسانًا واسعًا."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D8%B9%D8%AF_%D8%B9%D8%B1%D9%81%D8%A9"]},
{"id":"atefsalem","ar":"عاطف سالم","en":"Atef Salem","y":"١٩٢١ – ٢٠٠٢","k":"dir","r":["dir"],"t":"مخرج مصري أثرى السينما بأفلام بارزة، منها «أم العروسة» و«الحفيد».","w":[],"bio":["وُلد عاطف سالم في ٢٣ يوليو ١٩٢١، وتوفي في ٣٠ يوليو ٢٠٠٢. بدأ حياته الفنية ممثلًا في فيلم «ماجدة».","عمل مساعد مخرج لعدد من المخرجين ثم صار مخرجًا، وكان أول فيلم أخرجه «الحرمان».","أثرى السينما المصرية بأفلام بارزة، وأخرج أفلام الأسرة ومن بينها «أم العروسة» وجزؤه الثاني «الحفيد»."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A7%D8%B7%D9%81_%D8%B3%D8%A7%D9%84%D9%85","https://en.wikipedia.org/wiki/Atef_Salem"]},
{"id":"alibadrakhan","ar":"علي بدرخان","en":"Ali Badrakhan","y":"مواليد ١٩٤٦","k":"dir","r":["dir"],"t":"مخرج مصري ابن المخرج أحمد بدرخان، أخرج «الكرنك» (١٩٧٥).","w":[],"birthPlace":"القاهرة","bio":["وُلد علي بدرخان في ٢٥ أبريل ١٩٤٦ في القاهرة، وهو ابن المخرج أحمد بدرخان، ومن أصول كردية.","جدّه خورشيد طاهر باشا كان أحد القيادات العسكرية الأرناؤوطية الألبانية للجيش العثماني في مصر.","عمل مخرجًا في السينما المصرية، وأخرج «الكرنك» (١٩٧٥)، وكان زوجًا للفنانة سعاد حسني لفترة."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D9%84%D9%8A_%D8%A8%D8%AF%D8%B1%D8%AE%D8%A7%D9%86","https://en.wikipedia.org/wiki/Ali_Badrakhan"]},
{"id":"kamelsheikh","ar":"كمال الشيخ","en":"Kamal El Sheikh","y":"١٩١٩ – ٢٠٠٤","k":"dir","r":["dir"],"t":"مخرج مصري لُقّب بـ«هيتشكوك مصر» لاهتمامه بأفلام الجريمة والتشويق.","w":[],"bio":["وُلد كمال الشيخ في ٥ فبراير ١٩١٩، وتوفي في ٢ يناير ٢٠٠٤. عُرف في الخمسينيات وأوائل الستينيات بأنه «هيتشكوك مصر» لتأثره بسينما ألفريد هيتشكوك.","اهتم بالأفلام البوليسية التي تعتمد على الحبكة الدرامية، ولم يحصل سوى على الثانوية العامة.","بدأ حياته الفنية في غرفة المونتاج عام ١٩٤٣، ثم انتقل إلى الإخراج وأصبح من أبرز مخرجي أفلام التشويق في السينما المصرية."],"sources":["https://ar.wikipedia.org/wiki/%D9%83%D9%85%D8%A7%D9%84_%D8%A7%D9%84%D8%B4%D9%8A%D8%AE","https://en.wikipedia.org/wiki/Kamal_El_Sheikh"]},
{"id":"nagdyhafez","ar":"نجدي حافظ","en":"Nagdy Hafez","y":"١٩٢٩ – ٢٠٠٧","k":"dir","r":["dir"],"t":"مخرج ومنتج سينمائي مصري بدأ مساعد مخرج عام ١٩٥١، وعمل في سوريا في السبعينيات.","w":[],"bio":["وُلد نجدي حافظ في ٢١ أغسطس ١٩٢٩، وتوفي في ١٦ أبريل ٢٠٠٧. حصل على دبلوم التجارة عام ١٩٥٠.","بدأ حياته الفنية مساعد مخرج مع عدد من المخرجين منذ عام ١٩٥١، منهم أحمد كامل مرسي وعز الدين ذو الفقار ومحمود ذو الفقار.","سافر إلى سوريا للعمل عام ١٩٧٠، وأخرج هناك «جسر الأشرار» (١٩٧١) و«امرأة تسكن وحدها»، ثم عمل منتجًا سينمائيًا."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%AC%D8%AF%D9%8A_%D8%AD%D8%A7%D9%81%D8%B8"]},
{"id":"nouraldemerdash","ar":"نور الدمرداش","en":"Nour El-Demerdash","y":"١٩٢٥ – ١٩٩٤","k":"dir+act","r":["dir","act"],"t":"مخرج وممثل مصري، زوج الفنانة كريمة مختار ووالد الإعلامي معتز الدمرداش.","w":[],"birthPlace":"طنطا","bio":["وُلد نور الدمرداش في ١٢ نوفمبر ١٩٢٥ بطنطا، وتوفي في ٧ فبراير ١٩٩٤. كان زوجًا للفنانة كريمة مختار، وهو والد الإعلامي معتز الدمرداش.","بدأ في المسرح ثم في السينما، حيث أدى شخصية الشاب المستهتر في عدد من الأفلام.","حصل على بكالوريوس التجارة عام ١٩٥٥ ثم بكالوريوس المعهد العالي للفنون المسرحية عام ١٩٥٦، وعمل بعد ذلك مخرجًا للتلفزيون والمسرح."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D9%88%D8%B1_%D8%A7%D9%84%D8%AF%D9%85%D8%B1%D8%AF%D8%A7%D8%B4"]},
{"id":"yousseffrances","ar":"يوسف فرنسيس","en":"Youssef Francis","y":"١٩٣٤ – ٢٠٠١","k":"dir","r":["dir"],"t":"مخرج ومؤلف وفنان تشكيلي مصري، خرج من كلية الفنون الجميلة إلى السينما.","w":[],"birthPlace":"القاهرة","bio":["وُلد يوسف فرنسيس في ٦ يونيو ١٩٣٤ بالقاهرة، وتوفي في ١٤ أبريل ٢٠٠١. حصل على بكالوريوس الفنون الجميلة قسم التصوير من كلية الفنون الجميلة بجامعة حلوان عام ١٩٥٧.","أكمل دراسات عليا لمدة سنتين بمراسم الأقصر، ثم حصل على دبلوم المعهد العالي للسينما والدراسات العليا قسم الإخراج عام ١٩٧٠.","جمع بين الإخراج السينمائي والتأليف والفن التشكيلي، وله مؤلفات وكتابات في السينما والنقد."],"sources":["https://ar.wikipedia.org/wiki/%D9%8A%D9%88%D8%B3%D9%81_%D9%81%D8%B1%D9%86%D8%B3%D9%8A%D8%B3","https://en.wikipedia.org/wiki/Youssef_Francis"]}
];

const baseP=[
{id:"madrasa-play",ar:"مدرسة المشاغبين",en:"Madrasat El-Moshaghbeen",y:1971,d:"جلال الشرقاوي",au:"علي سالم",music:"سيد مكاوي",c:"عادل إمام،سعيد صالح،يونس شلبي،أحمد زكي،حسن مصطفى،سهير البابلي،هادي الجيار،عبد الله فرغلي،نظيم شعراوي،سمير ولي الدين",summary:"مسرحية كوميدية عرضت في ٢٠ أكتوبر ١٩٧١، من تأليف علي سالم وإخراج جلال الشرقاوي، وأدّتها فرقة الفنانين المتحدين. يدور العمل حول خمسة طلبة مشاغبين يجمعهم فصل واحد، ويعجز ناظر المدرسة عن السيطرة عليهم، فتُرسل معلمة لتأديبهم فتنجح في النهاية. موسيقى المسرحية من تأليف سيد مكاوي.",sources:["https://ar.wikipedia.org/wiki/%D9%85%D8%AF%D8%B1%D8%B3%D8%A9_%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%BA%D8%A8%D9%8A%D9%86_(%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9)"],notes:"قائمة الطاقم والأدوار من مقالة ويكيبيديا العربية للمسرحية."},
{id:"el-eyal-kebret",ar:"العيال كبرت",en:"El-Eyal Kebret",y:1979,d:"سمير العصفوري",au:"سمير خفاجي وبهجت قمر",c:"سعيد صالح،أحمد زكي،يونس شلبي،نادية شكري،حسن مصطفى،كريمة مختار",summary:"مسرحية كوميدية عرضت عام ١٩٧٩، من تأليف سمير خفاجي وبهجت قمر وإخراج سمير العصفوري. يكتشف كمال رسالة في حقيبة والده رمضان السكري تفيد بنيّته الزواج من امرأة أخرى والطلاق من الأم، فيتفق هو وأخوته على إبعاد والده عن الفكرة دون مواجهته، وتنتهي الأزمة بعودة الأب إلى أسرته.",sources:["https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D8%B9%D9%8A%D8%A7%D9%84_%D9%83%D8%A8%D8%B1%D8%AA_(%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9)"],notes:""},
{id:"motazawgeon",ar:"المتزوجون",en:"El-Motazawgeon",y:1976,d:"حسن عبد السلام",au:"فيصل ندا",c:"سمير غانم،شيرين،جورج سيدهم،راوية سعيد،نجاح الموجي،سمير ولي الدين",summary:"مسرحية كوميدية عرضت عام ١٩٧٦، من تأليف فيصل ندا وإخراج حسن عبد السلام. يتزوج مسعود، الشاب الفقير، من لينا الأرستقراطية رغم رفض أهلها، فتنتقل إلى بيته المتواضع، ويحاول والدها الضغط عليهما ليعودا إلى فيلته، بينما يتشبث الزوجان بحياتهما البسيطة.",sources:["https://www.esoa.eg/works/title.aspx?id=8041"]},
{id:"shahid",ar:"شاهد ما شفش حاجة",en:"Shahid Ma Shafsh Haga",y:1976,d:"هاني مطاوع",c:"عادل إمام،عمر الحريري،ناهد جبر،سمير ولي الدين،نظيم شعراوي،سعيد طرابيك،سامي جوهر",summary:"مسرحية كوميدية عرضت عام ١٩٧٦، من إخراج هاني مطاوع وبطولة عادل إمام. يدور العمل حول سرحان عبد البصير، الممثل الساذج في برنامج أطفال، الذي يصدف أنه آخر من رأى القتيلة حية في جريمة قتل داخل بناية سكنه، فيُستدعى للشهادة أمام المحكمة وتتوالى المواقف الساخرة.",sources:["https://ar.wikipedia.org/wiki/%D8%B4%D8%A7%D9%87%D8%AF_%D9%85%D8%A7_%D8%B4%D8%A7%D9%81%D8%B4_%D8%AD%D8%A7%D8%AC%D8%A9_(%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9)"],notes:"العنوان يُكتب أيضًا «شاهد ما شافش حاجة» في مقالة ويكيبيديا."}
];
export const P=baseP.map(p=>({ ...p, no:0, verified:true, notes:p.notes||"" }));

export const F=[...baseF,...addedFilms].map(f=>({ ...f, no:filmOverrides[f.id]?.no||0, sources:[],verified:false,notes:"", ...(filmOverrides[f.id]||{})}));
const auditArtists=[{"id":"widahamdi","ar":"وداد حمدي","en":"Widad Hamdi","y":"١٩٢٤ – ١٩٩٤","k":"act","r":["act"],"t":"ممثلة مصرية عُرفت بأدوار الخادمة والفتاة خفيفة الظل التي تنقل الرسائل بين الحبيبين.","birthPlace":"كفر الشيخ","deathPlace":"الإسكندرية","bio":["وُلدت وداد حمدي عام ١٩٢٤ في كفر الشيخ، ونشأت مع أسرتها في المحلة الكبرى بحكم عمل والدها في شركة الغزل والنسيج. بدأت حياتها الفنية مغنّية في الكورس، ثم درست سنتين في معهد التمثيل.","قدّمها هنري بركات في فيلم «هذا جناه أبي»، وعملت بدلًا من عقيلة راتب في مسرحية «شهرزاد» بالفرقة القومية المصرية، ثم توالت مسرحياتها مثل «عزيزة ويونس» و«أم رتيبة» و«عشرة على باب الوزير» و«لعبة اسمها الحب»، ومن مسلسلاتها «عودة الروح» و«غوايش».","توفيت في ٢٦ مارس ١٩٩٤ في الإسكندرية. تختلف المصادر في يوم ميلادها: مقالة ويكيبيديا العربية تذكر ٣ يوليو ١٩٢٤، وويكي بيانات تسجل ٧ مارس ١٩٢٤، ولهذا اقتصرت البطاقة على السنة."],"notes":"تعارض في يوم الميلاد بين ويكيبيديا العربية (٣ يوليو ١٩٢٤) وويكي بيانات (٧ مارس ١٩٢٤)؛ المثبت هنا السنة فقط.","sources":["https://ar.wikipedia.org/wiki/%D9%88%D8%AF%D8%A7%D8%AF_%D8%AD%D9%85%D8%AF%D9%8A","https://en.wikipedia.org/wiki/Widad_Hamdi"],"w":[]},{"id":"sayedzayan","ar":"سيد زيان","en":"Sayed Zayan","y":"١٩٤٣ – ٢٠١٦","k":"act","r":["act"],"t":"ممثل مصري بدأ من المسرح العسكري واشتهر نجمًا لمسرحياته في الثمانينيات والتسعينيات.","birthPlace":"الزيتون، القاهرة","bio":["وُلد سيد زيان في حي الزيتون بالقاهرة عام ١٩٤٣، وتخرّج في مدرسة الميكانيكا المتخصصة في صيانة طائرات سلاح الطيران، ثم بدأ مشواره الفني من فرقة المسرح العسكري بمسرحيات مثل «سيدتي الجميلة» و«بمبه كشر».","كان في الثمانينيات والتسعينيات البطل الأول ونجم الشباك في مسرحياته، ومنها «القشاش»، بينما قبل في السينما والتلفزيون أدوارًا مساعدة، ومن مسلسلاته «المال والبنون» و«الراية البيضا» و«رحلة أبو الوفا» و«العائلة».","أقعده المرض في أواخر حياته فابتعد عن التمثيل فترة طويلة قبل وفاته في ١٣ أبريل ٢٠١٦. تسجل ويكي بيانات سنة ميلاد أخرى (١٩٥٦) تخالف ما في مقالته العربية، والمثبت هنا ١٩٤٣."],"notes":"تعارض في سنة الميلاد: ويكيبيديا العربية ١٩٤٣، ويكي بيانات ١٩٥٦.","sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%8A%D8%AF_%D8%B2%D9%8A%D8%A7%D9%86","https://en.wikipedia.org/wiki/Sayed_Zayan"],"w":[]},{"id":"omarhariri","ar":"عمر الحريري","en":"Omar Al-Hariri","y":"١٩٢٦ – ٢٠١١","k":"act","r":["act"],"t":"ممثل مصري من جيل صلاح ذو الفقار ورشدي أباظة، جمع بين المسرح القومي وأكثر من مئة فيلم.","birthPlace":"القاهرة","bio":["وُلد عمر الحريري في ١٢ فبراير ١٩٢٦، وتخرّج في المعهد العالي للتمثيل العربي عام ١٩٤٧ في دفعة الممثل شكري سرحان. بدأ من المسرح القومي، وقدّمه يوسف وهبي للجمهور في مسرحياته.","كان أول لقاء له مع السينما في فيلم «الأفوكاتو مديحة» (١٩٥٠) أمام مديحة يسري ويوسف وهبي، ثم شارك في أكثر من مئة فيلم، من أبرزها «الوسادة الخالية» (١٩٥٧) و«سكر هانم» (١٩٦٠) و«نهر الحب» (١٩٦٠) و«الناصر صلاح الدين» (١٩٦٣) و«الخائنة» (١٩٦٥) و«المذنبون» (١٩٧٥).","توفي في أكتوبر ٢٠١١؛ تذكر مقالته العربية ١٦ أكتوبر وتسجل ويكي بيانات ١٧ أكتوبر، ولذلك اقتصرت البطاقة على الشهر والسنة في السيرة وأثبتت السنة فقط في خانة السنوات."],"notes":"تعارض في يوم الوفاة بين ويكيبيديا العربية (١٦ أكتوبر ٢٠١١) وويكي بيانات (١٧ أكتوبر ٢٠١١).","sources":["https://ar.wikipedia.org/wiki/%D8%B9%D9%85%D8%B1_%D8%A7%D9%84%D8%AD%D8%B1%D9%8A%D8%B1%D9%8A_%28%D9%85%D9%85%D8%AB%D9%84%29","https://en.wikipedia.org/wiki/Omar_Al-Hariri"],"w":[]},{"id":"samirasfouri","ar":"سمير العصفوري","en":"Samir El-Asfouri","y":"مواليد ١٩٣٧","k":"dir","r":["dir","act"],"t":"مخرج مسرحي مصري من رموز جيل الستينيات، أدار مسارح الطليعة والحديث والقومي.","birthPlace":"القاهرة","bio":["وُلد سمير العصفوري في ٢٧ فبراير ١٩٣٧، وتخرّج في قسم اللغة العربية بكلية الآداب جامعة عين شمس عام ١٩٦٠، ثم في المعهد العالي للفنون المسرحية عام ١٩٦٤.","بدأ ممثلًا بفرقة التلفزيون المسرحية، واتجه إلى الإخراج المسرحي عام ١٩٦٤، ثم تولّى إدارة مسارح الطليعة والحديث والقومي، وأخرج أعمالًا استلهم بعضها الأدب المصري والعالمي، من أشهرها «العيال كبرت» (١٩٧٩).","تميزت تجربته بالبحث عن أشكال مسرحية جديدة والتجريب في أساليب العرض."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D9%85%D9%8A%D8%B1_%D8%A7%D9%84%D8%B9%D8%B5%D9%81%D9%88%D8%B1%D9%8A"],"w":[]},{"id":"hanymotawa","ar":"هاني مطاوع","en":"Hany Motawa","y":"١٩٤٤ – ٢٠١٥","k":"dir","r":["dir"],"t":"مخرج ومؤلف مسرحي وأستاذ أكاديمي مصري، من أشهر أعماله «شاهد ما شفش حاجة».","birthPlace":"القاهرة","bio":["وُلد هاني عبد الرؤوف مطاوع في ٩ أغسطس ١٩٤٤، وتخرّج في المعهد العالي للفنون المسرحية عام ١٩٦٦ قسم التمثيل والإخراج، ثم حصل على الماجستير من جامعة أيوا عام ١٩٧٨ والدكتوراه من جامعة ولاية فلوريدا عام ١٩٨٥.","عمل أستاذًا للإخراج المسرحي في أكاديمية الفنون وتدرّج في هيئة التدريس حتى الأستاذية عام ١٩٩١، وأخرج مسرحية «شاهد ما شفش حاجة» عام ١٩٧٦ التي جمعت عادل إمام وعمر الحريري.","حصل على جائزة الدولة التقديرية في الفنون عام ٢٠٠٩، وتوفي في ٢٨ أغسطس ٢٠١٥."],"sources":["https://ar.wikipedia.org/wiki/%D9%87%D8%A7%D9%86%D9%8A_%D9%85%D8%B7%D8%A7%D9%88%D8%B9"],"w":[]},{"id":"fritzkramp","ar":"فريتز كرامب","en":"Fritz Kramp","y":"١٩٠٣ – ١٩٩٦","k":"dir","r":["dir"],"t":"مخرج وكاتب سيناريو ألماني-مصري عمل خبيرًا فنيًا في ستوديو مصر وأخرج أول أفلامه «وداد».","birthPlace":"ألمانيا","bio":["وُلد فريتز كرامب عام ١٩٠٣ في ألمانيا، وعمل في ستوديو مصر خبيرًا فنيًا، ثم أسند إليه الأستوديو إخراج أول أفلامه «وداد» (١٩٣٦) بطولة أم كلثوم وأحمد علام.","قدّم بعدها فيلمه الثاني والأخير في مصر «لاشين» (١٩٣٨)، وهو الفيلم الذي اعتبره بعضهم «نبوءة سينمائية» لثورة يوليو فمنعته الرقابة بحجة إساءته للأسرة العلوية وتحريضه على التمرد.","توفي في ١٠ ديسمبر ١٩٩٦. تذكر مصادر أجنبية أنه أخرج فيلمًا روائيًا طويلًا في هولندا قبل مجيئه إلى مصر عام ١٩٣٣."],"sources":["https://ar.wikipedia.org/wiki/%D9%81%D8%B1%D9%8A%D8%AA%D8%B2_%D9%83%D8%B1%D8%A7%D9%85%D8%A8"],"w":[]},{"id":"helmyrafla","ar":"حلمي رفلة","en":"Helmy Rafla","y":"١٩٠٩ – ١٩٧٨","k":"dir","r":["dir"],"t":"مخرج ومنتج مصري بدأ ماكييرًا في ستوديو مصر ودرس الإخراج في فرنسا.","birthPlace":"الجيزة","bio":["وُلد حلمي رفلة في ١٥ مايو ١٩٠٩ في محافظة الجيزة، وعمل في بداية حياته مساعد مخرج لعدد من المخرجين منذ ١٩٤٢، كما قام بعمل الماكياج لأم كلثوم في جميع أفلامها.","سافر إلى فرنسا في بعثة لدراسة فن المكياج، فدرس إلى جانبه التصوير والديكور والإخراج، وعاد ليعمل في الفرقة القومية المصرية ثم ماكييرًا في السينما بدءًا من فيلم «يحيا الحب» (١٩٣٨).","انتقل إلى الإخراج وكون شركة إنتاج مع أحمد بدرخان وعبده نصر، وكان أول أفلامه «العقل في أجازة»، ومن أعماله «ألمظ وعبده الحامولي» (١٩٦٢). توفي في أبريل ١٩٧٨؛ تذكر مقالته العربية ٢٢ أبريل وتسجل ويكي بيانات ١٤ أبريل ١٩٧٧."],"notes":"تعارض في سنة الوفاة: ويكيبيديا العربية ١٩٧٨، ويكي بيانات ١٩٧٧.","sources":["https://ar.wikipedia.org/wiki/%D8%AD%D9%84%D9%85%D9%8A_%D8%B1%D9%81%D9%84%D8%A9","https://en.wikipedia.org/wiki/Helmy_Rafla"],"w":[]},{"id":"adelmaamoun","ar":"عادل مأمون","en":"Adel Maamoun","y":"١٩٣٢ – ١٩٩٠","k":"sing+act","r":["sing","act"],"t":"مطرب وممثل وملحّن مصري شُبّه صوته بمحمد عبد الوهاب فغنى أغانيه القديمة.","birthPlace":"المنيا","bio":["وُلد محمد عادل محمد مأمون جمعة في ٢٣ نوفمبر ١٩٣٢ بمحافظة المنيا في عائلة فنية، فوالده كان عازف قانون، وتأثر بأداء وألحان محمد عبد الوهاب.","درس في كلية التجارة بجامعة عين شمس وكان المطرب الأول فيها، ثم غنّى في أوبريتات عدة. طلب منه محمد عبد الوهاب غناء أغانيه القديمة التي لم تكن لها تسجيلات بجودة مقبولة، وتمثيل دوره في مسلسل إذاعي عن حياته.","تزوج المطربة هدى زايد عام ١٩٥٩ وغنّى معها، ومثّل في فيلم «ألمظ وعبده الحامولي» (١٩٦٢). توفي في ٢٥ نوفمبر ١٩٩٠."],"sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A7%D8%AF%D9%84_%D9%85%D8%A3%D9%85%D9%88%D9%86"],"w":[]},{"id":"abdulghanikamar","ar":"عبد الغني قمر","en":"Abdel Ghani Kamar","y":"١٩٢١ – ١٩٨١","k":"act+dir","r":["act","dir"],"t":"ممثل ومخرج مصري عمل بالإذاعة والمسرح، وأخرج فيلم «بنت الصياد» ثم هاجر إلى العراق.","birthPlace":"الإسكندرية","deathPlace":"بغداد","bio":["وُلد عبد الغني محمد إبراهيم قمر في ديسمبر ١٩٢١ بالإسكندرية، ونال دبلوم المعهد العالي للسينما عام ١٩٥٠، وعمل موظفًا بمصلحة الجمارك ثم في فرقة إسماعيل ياسين والفرقة القومية.","أخرج فيلم «بنت الصياد» (١٩٥٧) ولم تتكرر تجربته في الإخراج، وغالبًا ما جسّد شخصية الرجل الوغد أو الدجال، ومن تمثيلياته التلفزيونية ثلاثية «الساقية» وتمثيلية «التجربة»، ومثّل في فيلم «أميرة العرب» (١٩٦٣).","عارض الرئيس أنور السادات على معاهدة كامب ديفيد فهاجر إلى العراق، وتوفي في بغداد في ٤ فبراير ١٩٨١. تذكر مقالته العربية يومي ميلاد مختلفين (١ و١٨ ديسمبر ١٩٢١)، ولذلك اقتصرت البطاقة على الشهر والسنة."],"notes":"تعارض داخلي في مقالة ويكيبيديا العربية على يوم الميلاد (١ ديسمبر و١٨ ديسمبر ١٩٢١).","sources":["https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%BA%D9%86%D9%8A_%D9%82%D9%85%D8%B1"],"w":[],"aliases":["عبدالغني قمر"]},{"id":"nahedgabr","ar":"ناهد جبر","en":"Nahed Gabr","y":"مواليد ١٩٤٥","k":"act","r":["act","dir"],"t":"ممثلة ومخرجة مصرية ركّزت نشاطها على التلفزيون والمسرح، وعُرفت بدورها في «شاهد ما شفش حاجة».","birthPlace":"القاهرة","bio":["وُلدت ناهد جبر في ١١ يوليو ١٩٤٥، وهي ابنة اللواء عبد الفتاح جبر وشقيقة الممثلة منى جبر. تخرّجت في المعهد العالي للسينما قسم إخراج، واكتشفها المخرج حلمي حليم في نهاية الستينيات.","عملت في أفلام قليلة وركّزت على التلفزيون والمسرح، فشاركت في مسرحيات «شاهد ما شفش حاجة» (١٩٧٦) و«من يضحك أخيرًا» (١٩٨٠) و«هالة حبيبتي» (١٩٨٥)، ومن مسلسلاتها «أبرياء في قفص الاتهام» و«عائلة الأستاذ شلش».","أخرجت للتلفزيون فيلمي «موسيقى رخيصة» و«رجل طيب»."],"sources":["https://ar.wikipedia.org/wiki/%D9%86%D8%A7%D9%87%D8%AF_%D8%AC%D8%A8%D8%B1"],"w":[]},{"id":"saidtarabik","ar":"سعيد طرابيك","en":"Said Tarabeek","y":"١٩٤١ – ٢٠١٥","k":"act","r":["act"],"t":"ممثل مصري بدأ في أواخر الستينيات، وارتبط اسمه بأعمال عادل إمام على المسرح والشاشة.","birthPlace":"القاهرة","bio":["وُلد سعيد طرابيك في ١٧ أبريل ١٩٤١، وبدأ مشواره الفني في أواخر ستينيات القرن العشرين بين المسرح والتلفزيون والسينما.","ارتبط بالفنان عادل إمام ومثّل معه في أعمال كثيرة، من أهمها مسرحية «شاهد ما شفش حاجة» (١٩٧٦)، وشارك بأدوار ثانوية في فيلم «جزيرة الشيطان» (١٩٩٠) وفيلم «وش إجرام» (٢٠٠٦) ومسلسل «الكبير أوي».","توفي في ١٥ نوفمبر ٢٠١٥ بأزمة قلبية بعد زواجه بشهرين، عن عمر ٧٤ عامًا."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D8%B9%D9%8A%D8%AF_%D8%B7%D8%B1%D8%A7%D8%A8%D9%8A%D9%83","https://en.wikipedia.org/wiki/Said_Tarabeek"],"w":[]},{"id":"samigohar","ar":"سامي جوهر","en":"Samy Gohar","y":"مواليد ١٩٥٠","k":"act","r":["act"],"t":"ممثل مصري عُرف بدور برعي الحاجب في «شاهد ما شفش حاجة»، ثم عمل طيارًا في الخارج.","birthPlace":"حدائق القبة، القاهرة","bio":["وُلد سامي جوهر عام ١٩٥٠ في حدائق القبة بالقاهرة، وهو السادس بين عشرة أشقاء لوالد كان ضابطًا بالجيش.","أدى دور برعي الحاجب في مسرحية «شاهد ما شفش حاجة» (١٩٧٦)، وظل الدور عالقًا بذاكرة المشاهد المصري والعربي رغم غيابه عن الساحة الفنية أكثر من أربعين عامًا، إذ هاجر إلى الولايات المتحدة ودرس الطيران وعمل طيارًا ثم رئيسًا لقسم الضيافة في الخطوط الجوية الكويتية.","عاد إلى مصر واستقر بين نويبع وطابا، وشارك بعدها في فيلم «حين ميسرة» (٢٠٠٧) ومسلسل «اختفاء سعيد مهران» (٢٠١٠)."],"sources":["https://ar.wikipedia.org/wiki/%D8%B3%D8%A7%D9%85%D9%8A_%D8%AC%D9%88%D9%87%D8%B1"],"w":[]}]
const artistMatches=(a,name,cast)=>[a.ar,...(a.aliases||[])].some(n=>n===name||(cast||"").split("،").includes(n));
export const A=[...baseA,...addedArtists,...auditArtists].map(a=>({
  ...a,
  w:[...new Set([
    ...a.w.filter(id=>id[0]==="p"?P.some(p=>`p:${p.id}`===id&&artistMatches(a,p.d,p.c)):id[0]!=="f"||F.some(f=>`f:${f.id}`===id&&artistMatches(a,f.d,f.c))),
    ...(addedSongWorks[a.id]||[]).map(id=>`s:${id}`),
    ...F.filter(f=>artistMatches(a,f.d,f.c)).map(f=>`f:${f.id}`),
    ...P.filter(p=>artistMatches(a,p.d,p.c)).map(p=>`p:${p.id}`)
  ])],
  no:a.no||({umm:1,halim:2,wahab:3,farid:4,asmahan:5,laila:6}[a.id]||0),
  verified:a.verified??false,
  wc:worksCounts[a.id]||0,
  notes:a.notes||"",
  ...(artistOverrides[a.id]||{}),
  sources:[...((artistOverrides[a.id]||{}).sources||a.sources||[]),...(filmographyUrls[a.id]?[filmographyUrls[a.id]]:[])],
  filmographyUrl:filmographyUrls[a.id]||""
}));
const songSummaries={
"rubaiyat":"تأمل غنائي في تقلّب الزمن وقِصر العمر، يدعو إلى اغتنام الحاضر والتواضع أمام أسرار الحياة والقدر.",
"alf":"حكاية عاطفية تتخذ من ألف ليلة وليلة وصورها الخيالية إطارًا للغزل والاحتفاء بالمحبوب.",
"qariat":"تدور حول قارئة فنجان تتنبأ لمستمعها بحب بعيد المنال، فتبدأ نبوءتها رحلة من الأمل والانتظار والخيبة.",
"ahwak":"إعلان صريح عن حب لا يهدأ؛ يصف فيه المحب شوقه وتمسكه بالحبيب رغم الغياب.",
"gana-el-hawa":"أغنية عن عودة الحب وتجدد الفرح بقرب الحبيب بعد طول انتظار.",
"ala-hasab-wedad":"تتأمل كيف تظهر المحبة في الأفعال والوفاء، وتوازن بين التعلق والعتاب.",
"ya-mesafer-wahdak":"وداع للمسافر يتبعه رجاء ألا يطول الغياب، مع شعور بالوحدة والحنين.",
"kol-dah-kan-leih":"عتاب بعد انكسار علاقة، يحاول فيه المحب فهم ما آل إليه الحب والذكريات.",
"la-mosh-ana-ely-abky":"مواجهة مع الفراق ورفض للاستسلام للدموع، بصوت محب يخبئ ألمه خلف الكبرياء.",
"emta-el-zaman":"انتظار للحظة اللقاء والصفاء، بعدما طال البعد وأثقل الشوق القلب.",
"ya-habaybi-ya-ghaybin":"نداء إلى الأحبة الغائبين يجمع بين الشوق والشكوى من طول الفراق.",
"wayak-wayak":"غزل يصف أثر الحبيب في القلب، ويربط الأمل في السعادة بالقرب منه.",
"hebbina-hebbina":"أغنية عاطفية تحتفي بالحب المتبادل وبالرغبة في عيشه بعيدًا عن اللوم والخصام.",
"kalby-we-moftaho":"غزل يصور القلب كأنه مفتاحه بيد الحبيب، بين التعلق والرجاء في الوفاء.",
"alayk-salat-allah":"ابتهال مدائحي يرسل الصلاة والسلام على النبي، ويعبّر عن شوق الحاج لزيارة مكة والمدينة.",
"ana-ahwa":"بوح بالهوى والإعجاب، يصف انجذاب المحب وتمسكه بمن يحب.",
"ya-habibi-taala-elhaani":"نداء إلى الحبيب كي يعود ويخفف الوحشة، فيتردد فيه الشوق والعتاب.",
"ya-touyour":"تخاطب الطيور لتبلغ رسالة المحب إلى الغائب وتصور حيرة الانتظار.",
"otlob-enaya":"غزل يطلب فيه المحب أن يلتفت الحبيب إلى عاطفته ويفهم ما يخفيه قلبه.",
"malich-amal":"وفاء للحبيب حتى مع اليأس من عودته؛ تختار المتكلمة أن تتمنى له السعادة رغم ألمها.",
"leh-khaletny-ahebak":"عتاب لمن أشعل الحب ثم ترك صاحبه للألم، مع سؤال عن سبب هذا التعلق.",
"yalli-shaghalti-elalb":"مناجاة للمحبوب الذي استولى على القلب، تجمع بين الشوق والرغبة في القرب.",
"saat-saat":"تصف تقلّب المشاعر بين حب الحياة والفرح أحيانًا والوحدة والحزن أحيانًا أخرى.",
"zi-el-asal":"غزل بوفاء حبيبين منذ الصغر، يصور المحبوب عزيزًا على القلب كالعسل.",
"yana-yana":"شكوى من حب خفي يثير السهر والغيرة، مع محاولة فهم إشارات المحبوب المتردد.",
"ba-habbak":"حوار غزلي عن الاعتراف بالحب؛ تنتظر المتكلمة من حبيبها أن يثبت صدق كلامه بالفعل والصبر.",
"batwanes-beek":"تصور الأنس بالحبيب في حضوره وغيابه، إذ يرافق خياله المتكلمة ويخفف عنها الوحدة.",
"haremt-ahebak":"قرار بالابتعاد بعد الخذلان، ترفض فيه المتكلمة محاولات استعادة علاقة فقدت الثقة.",
"ya-leil-warda":"تستحضر الأغنية الليل بوصفه إطارًا للبوح العاطفي في أداء وردة؛ ولأن نصها الكامل غير متاح في الأرشيف، يظل الوصف عامًا ولا ينسب إليها تفاصيل غير موثقة.",
"nar-el-ghera":"تجربة للغيرة بعد أن يذوق المحبوب أثرها، بين العتاب والمواجهة والاعتراف بالحب.",
"wehyat-eineik":"غزل مرح تؤكد فيه المتكلمة شدة حبها، وتطلب من حبيبها ألا يبتعد عنها.",
"asmarani-el-loon":"حنين إلى الحبيب الأسمر الغائب، تصاحبه شكوى من الفراق والأسئلة عن سبب الرحيل.",
"in-rah-menak-ya-ain":"حديث مع النفس عن تجاوز حبيب راحل واستعادة القوة، رغم بقاء أثر الحب والذكريات.",
"ya-habibty-ya-masr":"أغنية وطنية تحتفي بمصر وأهلها ونيلها، وتعبّر عن الانتماء والتضحية من أجل الوطن."
};
const DEAD_AUDIO_HOSTS=["serv100.albumaty.com","serv2.albumaty.com","ls1.arabmelody.net","cdn1.esm3.com"];
const liveAudio=s=>{ if(localAudio[s.id]) return localAudio[s.id].u; const u=s.audioUrl||""; if(!u) return ""; try{ return DEAD_AUDIO_HOSTS.includes(new URL(u).host)? "":u; }catch{ return ""; } };
export const S=[...baseS,...addedSongs].map(s=>{
  const o=songOverrides[s.id]||{};
  const merged={ ...s, no:o.no||0, spotifyUrl:s.spotifyUrl||"", previewUrl:s.previewUrl||"", sources:s.sources||[], verified:s.verified??false, notes:s.notes||"", ...o, summary:o.summary||s.summary||songSummaries[s.id]||"" };
  return { ...merged, audioUrl:liveAudio(merged), audioSecs:localAudio[s.id]?.d||0 };
});
