// TR / EN dil değişimi. Sayfalardaki Türkçe metin asıldır; EN sözlüğü Türkçe metni anahtar alır.
// Yeni metin eklenince karşılığını aşağıya yaz (boşluklar tek boşluğa indirgenir).
(() => {
  const EN = {
    // ortak
    'İçeriğe geç': 'Skip to content',
    'Rebel Airsoft ana sayfa': 'Rebel Airsoft home',
    'Ana menü': 'Main menu',
    'EKİPMAN': 'LOADOUT',
    'LOADOUT': 'LOADOUT',
    'TÜZÜK': 'CHARTER',
    'KURALLAR': 'RULES',
    'BAŞVURU': 'APPLY',
    'Milsim': 'Milsim',
    'İzmir': 'Izmir',
    'Milsim · İzmir · Est. 2017': 'Milsim · Izmir · Est. 2017',
    '· İzmir · Est. 2017': '· Izmir · Est. 2017',
    'Rebel Airsoft’tan saha görüntüleri.': 'Field footage from Rebel Airsoft.',

    // ekipman
    'Operatör Kiti · Rebel Airsoft': 'Operator Kit · Rebel Airsoft',
    'Loadout · Rebel Airsoft': 'Loadout · Rebel Airsoft',
    'Rebel Airsoft operatör kiti: sahaya çıkmadan önce gereken ekipmanlar ve takım kamuflaj setleri.': 'Rebel Airsoft operator kit: the gear required on the field and the team camouflage sets.',
    'Dosya RB-KIT-01': 'File RB-KIT-01',
    'Saha yönergesi · Rev. 12/2026': 'Field directive · Rev. 12/2026',
    'OPERATÖR': 'OPERATOR',
    'KİTİ.': 'KIT.',
    'Ekipman standardı · Deneyimli operatörler için': 'Gear standard · For experienced operators',
    'İşaretler': 'Legend',
    'Zorunlu': 'Required',
    'Deneme oyununda aranır': 'Checked at the trial game',
    'Önerilen': 'Recommended',
    'Takım standardı': 'Team standard',
    'Güvenlik': 'Safety',
    'önce gelir': 'comes first',
    'Sürekli': 'Constant',
    'iletişim': 'comms',
    'Saha': 'Field',
    'disiplini': 'discipline',
    'Gece ve': 'Night and',
    'gündüz': 'day',
    'Kafa detayı': 'Head detail',
    'Dört tüplü gece görüş dürbünü takılı kaskın yakın çizimi': 'Close-up drawing of a helmet fitted with quad-tube night vision',
    'Ray’lı kask': 'Railed helmet',
    'NVG yuvası (gece)': 'NVG mount (night)',
    'Kapalı goggle': 'Sealed goggles',
    'Alt yüz maskesi': 'Lower face mask',
    'Telsiz kulaklığı': 'Radio headset',
    'Takım desenleri': 'Team patterns',
    'Ana desen': 'Primary pattern',
    'Yardımcı desen': 'Secondary pattern',
    'Alternatif set': 'Alternative set',
    'Gece görüş dürbünlü kask ve plate carrier ile tüfeğini tutan operatör, teknik çizim çizgileriyle': 'Operator with night vision helmet and plate carrier holding a rifle, with technical drawing lines',
    'Gece operasyonu · Tam teçhizat': 'Night operation · Full kit',
    'Koruma': 'Protection',
    'Kask': 'Helmet',
    'FAST tipi, yan ray’lı': 'FAST type, side rails',
    'Göz koruması': 'Eye protection',
    'Kapalı goggle veya balistik gözlük, EN166 / ANSI Z87.1': 'Sealed goggles or ballistic glasses, EN166 / ANSI Z87.1',
    'Alt yüz koruması': 'Lower face protection',
    'Mesh maske veya kalın shemagh': 'Mesh mask or thick shemagh',
    'Taşıma': 'Load carriage',
    'Plate carrier veya chest rig': 'Plate carrier or chest rig',
    'Siyah, coyote ya da desene uygun': 'Black, coyote or matching the pattern',
    'Şarjör cepleri': 'Magazine pouches',
    'En az 3 birincil şarjör': 'At least 3 primary magazines',
    'Bel kemeri ve tabanca kılıfı': 'Belt and pistol holster',
    'Battle belt, dump pouch': 'Battle belt, dump pouch',
    'Giyim': 'Clothing',
    'Kamuflaj üst ve pantolon': 'Camouflage top and trousers',
    'Takım desenlerinden biri': 'One of the team patterns',
    'Taktik eldiven': 'Tactical gloves',
    'Parmak eklemi korumalı': 'Knuckle protection',
    'Dizlik': 'Knee pads',
    'Harici veya pantolon içi': 'External or built into trousers',
    'Bot': 'Boots',
    'Bilek destekli, kaymaz taban': 'Ankle support, non-slip sole',
    'İletişim ve saha': 'Comms and field',
    'Telsiz ve PTT kulaklık': 'Radio and PTT headset',
    'PMR446, takım kanalı oyun öncesi verilir': 'PMR446, team channel given before the game',
    'Ölü bezi': 'Dead rag',
    'Kırmızı, cepte hazır': 'Red, ready in a pocket',
    'İlk yardım kiti': 'First aid kit',
    'Gerçek IFAK ve turnike': 'Real IFAK and tourniquet',
    'Gece ışığı': 'Night light',
    'Kırmızı ışıklı kafa lambası, IR strobe': 'Red-light headlamp, IR strobe',
    'Gece zorunlu': 'Required at night',
    'Saha protokolü': 'Field protocol',
    'Sahada göz koruması hiç çıkmaz.': 'Eye protection never comes off on the field.',
    'Oyundan önce telsiz kontrolü yapılır.': 'Radio check before every game.',
    'Vurulan oyuncu ölü bezini kaldırır.': 'A hit player raises the dead rag.',
    'Güvenli bölgede şarjör çıkar, namlu kapanır.': 'In the safe zone: mag out, barrel covered.',
    'Disiplin. Koordinasyon. Gerçekçilik.': 'Discipline. Coordination. Realism.',
    'Desen önizleme': 'Pattern preview',
    'Kapat': 'Close',

    // tüzük
    'Takım Tüzüğü · Rebel Airsoft': 'Team Charter · Rebel Airsoft',
    'Rebel Airsoft takım tüzüğü: üyelik şartları, katılım süreci, davranış ve saha kuralları.': 'Rebel Airsoft team charter: membership requirements, joining process, conduct and field rules.',
    'Dosya RB-TZK-01': 'File RB-TZK-01',
    'İç yönetmelik · Rev. 12/2026': 'Internal regulation · Rev. 12/2026',
    'TAKIM': 'TEAM',
    'TÜZÜĞÜ.': 'CHARTER.',
    'Başvurmadan önce okunur · Her üye için bağlayıcıdır': 'Read before applying · Binding for every member',
    'Kırmızı duman içinde siyah gaz maskesi': 'Black gas mask in red smoke',
    'Disiplin · Sadakat · Saha': 'Discipline · Loyalty · Field',
    'Tüzük bölümleri': 'Charter sections',
    'İçindekiler': 'Contents',
    'Üyelik şartları': 'Membership requirements',
    'Katılım süreci': 'Joining process',
    'Davranış kuralları': 'Code of conduct',
    'Saha kuralları': 'Field rules',
    'Kaptan ve tim liderleri': 'Captains and team leaders',
    'Devamsızlık ve yaptırımlar': 'Attendance and sanctions',
    'Başvuru formu': 'Application form',
    'Rebel yeni başlayan oyuncu almaz. Kapımız, hobiyi sahada öğrenmiş ve takım oyununu bilen oyunculara açıktır.': 'Rebel does not take beginners. Our door is open to players who learned the hobby on the field and know how to play as a team.',
    '18 yaşını doldurmuş olmak.': 'Be at least 18 years old.',
    'En az bir iki yıl düzenli airsoft oynamış olmak. Daha önce oynadığın takımlar ve oyunlar başvuruda sorulur.': 'Have played airsoft regularly for at least one or two years. Your previous teams and games are asked in the application.',
    'Operatör kitindeki': 'Own every required item in the operator kit',
    'zorunlu ekipmanı ve takım desenini eksiksiz bulundurmak.': 'and the team pattern.',
    'İzmir ve çevresinde yaşamak, haftalık oyunlara düzenli katılabilmek.': 'Live in or around Izmir and be able to join weekly games regularly.',
    'Güvenlik ve fair-play kurallarına koşulsuz uymak, takım disiplinine ve iletişimine açık olmak.': 'Follow safety and fair-play rules without exception, and be open to team discipline and communication.',
    'Takımda uzun vadeli olarak aktif kalma niyetinde olmak.': 'Intend to stay active in the team for the long term.',
    'Başvuru': 'Application',
    'Üyelik formu doldurulur. Uygun görülen adaylara e-postayla dönülür.': 'Fill in the application form. Suitable candidates are contacted by email.',
    'Tanışma': 'Introduction',
    'Kaptanlarla kısa bir sesli görüşme yapılır. Görüşmeden önce bu tüzük okunmuş olmalıdır.': 'A short voice call with the captains. Read this charter before the call.',
    'Deneme oyunları': 'Trial games',
    'Aday, takımla deneme oyunlarına katılır. Ekipman, saha disiplini ve takım uyumu bu oyunlarda değerlendirilir.': 'The candidate joins trial games with the team. Gear, field discipline and team fit are assessed there.',
    'Karar': 'Decision',
    'Kaptanların onayı ve takımın görüşüyle üyelik kesinleşir. Yeni üye Rebel patch’ini taşımaya hak kazanır.': 'Membership is confirmed with the captains’ approval and the team’s view. The new member earns the right to wear the Rebel patch.',
    'Deneme sürecindeki aday Rebel ile bağlantılıdır; aynı dönemde başka bir takımda aktif oynayamaz.': 'A candidate in the trial period is tied to Rebel and cannot play actively for another team at the same time.',
    'Sahada ve takım gruplarında küfür, hakaret ve kışkırtıcı dil yasaktır.': 'Swearing, insults and provocative language are banned on the field and in team groups.',
    'Rakip takımlar ve oyuncular hakkında arkadan konuşulmaz. Rebel’in adı sahada saygıyla anılır.': 'We do not talk behind the backs of rival teams and players. Rebel’s name is spoken with respect on the field.',
    'Takım içinde siyaset, din ve taraftarlık tartışmalarına yer yoktur.': 'There is no place for politics, religion or football rivalry arguments in the team.',
    'Vuruş dürüstçe kabul edilir. İtiraz sahada değil, oyun arasında ve sakin şekilde yapılır.': 'Hits are called honestly. Disputes are raised calmly between games, not on the field.',
    'Kararlar birlikte alınır. Alınan karara uyulur; itiraz yapıcı biçimde kaptanlara iletilir.': 'Decisions are made together and then followed; objections go constructively to the captains.',
    'Takım içi konuşmalar ve planlar takım dışına taşınmaz.': 'Internal conversations and plans stay inside the team.',
    'Sahada göz koruması hiçbir koşulda çıkarılmaz.': 'Eye protection never comes off on the field, under any circumstances.',
    'Güvenli bölgede şarjör çıkarılır, namlu kapatılır ve atış yapılmaz.': 'In the safe zone magazines come out, barrels are covered and no one fires.',
    'Türk Silahlı Kuvvetleri, jandarma ve polisin resmi üniforma, kamuflaj ve armaları kullanılmaz.': 'Official uniforms, camouflage and insignia of the Turkish Armed Forces, gendarmerie and police are never worn.',
    'Toplu taşıma ve kamusal alanlarda kamuflaj giyilmez; ekipman ve replikalar çantada taşınır.': 'No camouflage on public transport or in public places; gear and replicas travel in a bag.',
    'Arazinin FPS ve atış mesafesi kurallarına uyulur; kronografa her oyunda girilir.': 'Follow the site’s FPS and engagement distance rules; chrono at every game.',
    'Oyun günü belirlenen saatte sahada olunur. Geç kalan oyuncu briefing tamamlandıktan sonra oyuna alınır.': 'Be on site at the set time on game day. Late players join only after the briefing is over.',
    'Oyun öncesi briefing’i verir, timini ve misafir oyuncuları organize eder.': 'Gives the pre-game briefing and organises their team and guest players.',
    'Sahadaki gerginlikte sakin kalır, haklı olsa bile ortamı yatıştırır.': 'Stays calm in tense moments on the field and de-escalates, even when in the right.',
    'Timinin ekipman eksiklerini bilir, doğru ekipmana yönlendirir.': 'Knows their team’s gear gaps and points them to the right equipment.',
    'Oyunlara süreklilikle katılır ve timinin katılımını yüksek tutar.': 'Attends games consistently and keeps their team’s attendance high.',
    'Taktik geliştirir, sahada dener ve takımla paylaşır.': 'Develops tactics, tests them on the field and shares them with the team.',
    'Timini takımdan ayrı bir grup gibi yönetmez. Rebel’de tek bayrak, tek patch vardır.': 'Never runs their team as a separate group. Rebel has one flag and one patch.',
    'Görevini yerine getirmeyen kaptan veya tim lideri, takımın ortak kararıyla görevden alınır.': 'A captain or team leader who neglects their duties is removed by joint team decision.',
    'Oyun tarihleri takım grubunda duyurulur ve katılım yoklaması tutulur.': 'Game dates are announced in the team group and attendance is recorded.',
    'Haber vermeden üst üste üç oyuna katılmayan üyenin durumu kaptanlarca görüşülür.': 'A member who misses three games in a row without notice is reviewed by the captains.',
    'Kural ihlalinde yaptırım kademelidir.': 'Sanctions for breaking the rules are graduated.',
    'Yaptırım kademeleri': 'Sanction levels',
    'Sözlü uyarı': 'Verbal warning',
    'Yazılı uyarı': 'Written warning',
    'Geçici uzaklaştırma': 'Temporary suspension',
    'Takımdan çıkarma': 'Removal from the team',
    'Takımdan sorunlu ayrılan veya çıkarılan oyuncunun yeniden başvurusu kabul edilmez.': 'Players who left on bad terms or were removed cannot reapply.',

    // başvuru
    'Üyelik Başvurusu · Rebel Airsoft': 'Membership Application · Rebel Airsoft',
    'Rebel Airsoft takım başvuru formu.': 'Rebel Airsoft team application form.',
    'Dosya RB-BSV-01': 'File RB-BSV-01',
    'Takım başvuru formu · Gizli': 'Team application form · Confidential',
    'ÜYELİK': 'MEMBERSHIP',
    'BAŞVURUSU.': 'APPLICATION.',
    'Yalnız deneyimli oyuncular · Cevaplar yalnız kaptanlarla paylaşılır': 'Experienced players only · Answers are shared with the captains only',
    'Form bölümleri': 'Form sections',
    'Bölümler': 'Sections',
    'Onay ve gönderim': 'Consent and submit',
    'Başvurmadan önce': 'Before applying, read the',
    'takım tüzüğünü': 'team charter',
    've': 'and',
    'ekipman standardını': 'gear standard',
    'okuyun.': '',
    'Bu formdaki bilgilerimin Rebel Airsoft tarafından başvurumu değerlendirmek, takım uyumunu görmek ve benimle iletişime geçmek için kullanılmasını onaylıyorum.': 'I agree that Rebel Airsoft may use the information in this form to assess my application, judge team fit and contact me.',
    'Kan grubu bilgimin yalnız saha güvenliği ve acil durumlar için saklanmasına açık rıza veriyorum.': 'I give explicit consent for my blood type to be stored solely for field safety and emergencies.',
    'Başvuruyu gönder': 'Submit application',
    'Birden fazla seçilebilir': 'Select all that apply',
    'Seçin': 'Select',

    // form bölümleri ve soruları (questions.mjs ile aynı Türkçe metin)
    'Kimlik ve iletişim': 'Identity and contact',
    'Airsoft geçmişi': 'Airsoft background',
    'Takım uyumu': 'Team fit',
    'Kişisel profil': 'Personal profile',
    'Beklentiler ve hedefler': 'Expectations and goals',
    'Adınız soyadınız': 'Full name',
    'Doğum tarihiniz': 'Date of birth',
    'Telefon': 'Phone',
    'E-posta': 'Email',
    'Başvuru sonucunu bu adrese bildiririz.': 'We will send the result of your application here.',
    'Kan grubu': 'Blood type',
    'Hangi bölgede yaşıyorsunuz?': 'Where do you live?',
    'Daha önce takım oyunlarında bulundunuz mu? Kısaca anlatınız.': 'Have you played with a team before? Tell us briefly.',
    'Takımımızı nereden duydunuz?': 'How did you hear about us?',
    'Instagram': 'Instagram',
    'İnternet sitesi': 'Website',
    'Arkadaş': 'A friend',
    'Diğer': 'Other',
    'Airsoft oynamaya ne zaman başladınız?': 'When did you start playing airsoft?',
    '0–6 ay': '0–6 months',
    '6 ay – 1 yıl': '6 months – 1 year',
    '1–3 yıl': '1–3 years',
    '3+ yıl': '3+ years',
    'Ayda kaç hafta sonu airsoft oynuyorsunuz veya oynamayı planlıyorsunuz?': 'How many weekends a month do you play, or plan to play?',
    'Hangi rolleri daha çok tercih edersiniz?': 'Which roles do you prefer?',
    'Keskin nişancı (Sniper)': 'Sniper',
    'Destek ateşi (LMG)': 'Support gunner (LMG)',
    'İstihbarat / keşif (Recon)': 'Recon',
    'Saldırı / defans (Assault)': 'Assault / defence',
    'En çok hangi tür ekipmanları kullanıyorsunuz?': 'Which replica types do you use most?',
    'AEG (elektrik)': 'AEG (electric)',
    'GBB (gaz)': 'GBB (gas)',
    'Bolt action (kurmalı)': 'Bolt action',
    'CO2 / HPA (hava)': 'CO2 / HPA (air)',
    'Airsoft dışı askeri / taktiksel eğitim veya deneyiminiz var mı?': 'Any military or tactical training or experience outside airsoft?',
    'Paintball': 'Paintball',
    'Askerî hizmet': 'Military service',
    'Avcılık / atıcılık': 'Hunting / shooting',
    'Yok': 'None',
    'İlk yardım veya taktiksel eğitim sertifikanız var mı?': 'Do you hold a first aid or tactical training certificate?',
    'Evet': 'Yes',
    'Hayır': 'No',
    'Takım için kullanabileceğiniz özel becerileriniz': 'Special skills you can bring to the team',
    'Örn: harita okuma, drone kullanımı, ekipman tamiri': 'E.g. map reading, drone flying, gear repair',
    'Referans olarak ekibimizden tanıdığınız biri var mı?': 'Do you know anyone in our team who can vouch for you?',
    'Takım içi iletişim stiliniz nasıl?': 'What is your communication style in a team?',
    'Sessiz ve stratejik': 'Quiet and strategic',
    'Aktif konuşmacı': 'Active talker',
    'Liderlik odaklı': 'Leadership-focused',
    'Dinleyici ve uygulayıcı': 'Listener and executor',
    'Grup çalışmasında karşılaştığınız bir çatışmayı nasıl çözersiniz?': 'How do you resolve a conflict within a group?',
    'Takım arkadaşlarınızla ne sıklıkta sosyal etkinliklere katılabilirsiniz?': 'How often can you join social events with teammates?',
    'Örn: eğitimler, mangal buluşmaları': 'E.g. training sessions, barbecues',
    'Stresli durumlarda nasıl davranırsınız?': 'How do you act under stress?',
    'Sakin ve analitik': 'Calm and analytical',
    'Hızlı karar veren': 'Quick decision-maker',
    'Takım arkadaşlarına destekleyici': 'Supportive of teammates',
    'Takım içinde hangi role en uygun hissedersiniz?': 'Which team role suits you best?',
    'Taktik oyuncu': 'Tactical player',
    'Uygulayıcı': 'Executor',
    'İletişim köprüsü': 'Communication link',
    'Teknik destek': 'Technical support',
    'Takım etkinliklerine ne sıklıkta katılmayı planlıyorsunuz?': 'How often do you plan to attend team events?',
    'Her zaman': 'Always',
    'Sık sık': 'Often',
    'Ara sıra': 'Sometimes',
    'Nadiren': 'Rarely',
    'Eğitim durumunuz': 'Education',
    'Lise öncesi': 'Below high school',
    'Lise': 'High school',
    'Üniversite': 'University',
    'Yüksek lisans / doktora': 'Master’s / PhD',
    'İlgi alanlarınız neler?': 'What are your interests?',
    'En sevdiğiniz film / kitap türü': 'Favourite film / book genres',
    'Aksiyon / macera': 'Action / adventure',
    'Bilim kurgu': 'Science fiction',
    'Tarihî / dram': 'Historical / drama',
    'Komedi': 'Comedy',
    'Yabancı dil biliyor musunuz? Hangi dil(ler)?': 'Do you speak other languages? Which?',
    'Düzenli olarak hangi sporları yapıyorsunuz?': 'Which sports do you do regularly?',
    'Örn: fitness, koşu, yüzme': 'E.g. gym, running, swimming',
    'Fiziksel dayanıklılık düzeyinizi nasıl değerlendirirsiniz?': 'How would you rate your physical endurance?',
    'Düşük': 'Low',
    'Orta': 'Medium',
    'Yüksek': 'High',
    'Takıma katılma nedeniniz': 'Why do you want to join?',
    'Sosyal etkileşim': 'Social interaction',
    'Rekabet ortamı': 'Competition',
    'Beceri geliştirme': 'Skill development',
    'Gerçekçi askerî deneyim': 'Realistic military experience',
    'Takımdan beklentileriniz nelerdir?': 'What do you expect from the team?',
    'Takımın başarısına nasıl katkıda bulunabilirsiniz?': 'How can you contribute to the team’s success?',
    'Uzun vadeli hedefleriniz nelerdir?': 'What are your long-term goals?',
    'Hangi oyun türlerini tercih edersiniz?': 'Which game types do you prefer?',
    'Milsim (askerî simülasyon)': 'Milsim (military simulation)',
    'Speedsoft (hızlı ve dinamik)': 'Speedsoft (fast and dynamic)',
    'Taktiksel objektif': 'Tactical objective',
    'Roleplay / tematik': 'Roleplay / themed',
    'İdeal bir oyun senaryosu için önerileriniz': 'Your ideas for an ideal game scenario',

    // takım
    'TAKIM': 'TEAM',
    'Takım · Rebel Airsoft': 'Team · Rebel Airsoft',
    'Dosya RB-TKM-01': 'File RB-TKM-01',
    'Takım profili · Rev. 12/2026': 'Team profile · Rev. 12/2026',
    'MILSIM.': 'MILSIM.',
    'İzmir · 2017’den beri · Askerî simülasyon': 'Izmir · Since 2017 · Military simulation',
    'Takım bilgileri': 'Team facts',
    'Kuruluş': 'Founded',
    'Aktif oyuncu': 'Active players',
    'Haftalık': 'Weekly',
    'Oyun sıklığı': 'Games',
    've çevresi': 'and surroundings',
    'Tarihçe': 'History',
    'Rebel, 2017 yılında İzmir’de kuruldu. Kurulduğu günden bu yana airsoftu yalnızca bir oyun olarak değil; askerî simülasyon yaklaşımıyla ele alınan, disiplin ve takım koordinasyonu gerektiren bir hobi olarak benimsedi.': 'Rebel was founded in Izmir in 2017. From day one it has treated airsoft not just as a game but as a hobby approached as military simulation — one that demands discipline and team coordination.',
    'Şehir içi ve arazi oyunlarında, gece ve gündüz senaryolarıyla sahaya çıkan takım; güvenlik ve gerçekçilik dengesini koruyarak airsoftu doğru şekilde yaşatmayı amaçlıyor.': 'Playing urban and field games with day and night scenarios, the team aims to keep airsoft alive the right way, balancing safety and realism.',
    'Kaptanın mesajı': 'From the captain',
    'Takım olarak airsoftu bir askerî simülasyon disiplini olarak ele alırız. Kullanılan ekipman airsoft olsa da planlama, senaryo, takım yapısı ve saha disiplini gerçekçi bir anlayışla yürütülür.': 'As a team we treat airsoft as a military simulation discipline. The equipment may be airsoft, but planning, scenarios, team structure and field discipline are run with a realistic mindset.',
    'Bunun bir oyun olduğunun farkında olarak amacımız, askerî simülasyon yaklaşımını doğru ve güvenli şekilde sahaya yansıtmaktır.': 'Knowing that this is a game, our aim is to bring the military simulation approach to the field correctly and safely.',
    'Nasıl oynarız': 'How we play',
    'Planlama ve senaryo.': 'Planning and scenarios.',
    'Her oyun bir görev gibi planlanır; roller, timler ve iletişim önceden belirlenir.': 'Every game is planned like a mission; roles, teams and comms are set in advance.',
    'Şehir içi ve arazi.': 'Urban and field.',
    'Yapı içi yakın mesafe ile açık arazi manevrasını birlikte çalışırız.': 'We train close quarters inside buildings alongside open-field manoeuvre.',
    'Gece ve gündüz.': 'Day and night.',
    'Gece oyunları takımın karakteridir; ışık, ses ve hareket disiplini aranır.': 'Night games are the team’s signature; light, noise and movement discipline are expected.',
    'Güvenlik ve gerçekçilik.': 'Safety and realism.',
    'Gerçekçilik hiçbir zaman güvenliğin önüne geçmez.': 'Realism never comes before safety.',
    'Devamı': 'More',
    'Sahadan görüntüler': 'Field footage',
    'Operatör kiti': 'Operator kit',
    'Ekipman standardı': 'Gear standard',
    'Kurallarımız': 'Our rules',
    'Takım tüzüğü': 'Team charter',
    'Deneyimli oyuncular için': 'For experienced players',

    'İzmir · Est. 2017': 'Izmir · Est. 2017',
    'Rebel: 2017’den beri İzmir’de askerî simülasyon yaklaşımıyla oynayan airsoft takımı.': 'Rebel: an Izmir airsoft team playing with a military simulation approach since 2017.',
    'Rebel · Kaptan': 'Rebel · Captain',

    'Değerlerimiz': 'Our values',
    'Disiplin': 'Discipline',
    'Sahada verilen karar tartışılmaz, uygulanır. Işık, ses, hareket ve telsiz disiplini oyunun kendisidir.': 'A call made on the field is executed, not debated. Light, noise, movement and radio discipline are the game itself.',
    'Sadakat': 'Loyalty',
    'Tek bayrak, tek patch. Takım arkadaşı sahada da sahanın dışında da yalnız bırakılmaz.': 'One flag, one patch. No teammate is left alone, on the field or off it.',
    'Saygı sahada kazanılır: dürüst vuruş, güvenli oyun ve rakibe saygı.': 'Respect is earned on the field: honest hits, safe play and respect for the opponent.',
    'Bir oyun günü': 'A game day',
    'Toplanma': 'Assembly',
    'Sahada hazır olunur. Ekipman giyilir, bataryalar ve şarjörler kontrol edilir.': 'Be ready on site. Kit on, batteries and magazines checked.',
    'Kronograf ve kontrol': 'Chrono and checks',
    'Her replika kronografa girer. Göz koruması ve telsizler kontrol edilir.': 'Every replica is chronographed. Eye protection and radios are checked.',
    'Briefing': 'Briefing',
    'Görev, timler, frekanslar ve güvenli bölge anlatılır. Geç kalan briefing bitince oyuna alınır.': 'Mission, teams, frequencies and the safe zone are covered. Late arrivals join after the briefing.',
    'Oyun': 'Game',
    'Senaryo başlar. Vuruş dürüstçe kabul edilir, ölü bezi kaldırılır.': 'The scenario starts. Hits are called honestly and the dead rag goes up.',
    'Sonra': 'After',
    'Değerlendirme': 'Debrief',
    'Ne işe yaradı, ne yaramadı konuşulur. Saha temiz bırakılır.': 'What worked and what did not is discussed. The site is left clean.',
    'Takım yapısı': 'Team structure',
    'Kaptanlar': 'Captains',
    'Takımı temsil eder, oyunu planlar, briefing’i verir ve üyelik kararını alır.': 'Represent the team, plan the game, give the briefing and decide on membership.',
    'Tim liderleri': 'Team leaders',
    'Timini organize eder, ekipman eksiklerini takip eder, sahada komuta eder.': 'Organise their team, track gear gaps and lead on the field.',
    'Operatörler': 'Operators',
    'Görevi uygular, iletişim disiplinini korur, timine bağlı kalır.': 'Carry out the mission, keep comms discipline and stay with their team.',
    'Timler takımdan ayrı gruplar değildir. Rebel’de tek bayrak, tek patch vardır.': 'Teams are not separate groups. Rebel has one flag and one patch.',

    // ana sayfa
    'Dosya RB-OPS-01': 'File RB-OPS-01',
    'Saha kaydı · Gece operasyonu': 'Field record · Night operation',
    'Kayıt': 'Rec',
    'Disiplin.': 'Discipline.',
    'Koordinasyon.': 'Coordination.',
    'Gerçekçilik.': 'Realism.',
    'Hızlı geçiş': 'Quick links',
    'Takımı tanı': 'Meet the team',
    'Başvur': 'Apply',
    'İzmir': 'Izmir',
    'Est. 2017': 'Est. 2017',

    // başvuru (Telegram)
    'Rebel Airsoft takım başvurusu: şartlar, süreç ve Telegram’dan başvuru.': 'Rebel Airsoft team application: requirements, process and applying via Telegram.',
    'Takım başvurusu · Telegram': 'Team application · Telegram',
    'Yalnız deneyimli oyuncular · Başvuru Telegram’dan yapılır': 'Experienced players only · Apply via Telegram',
    'Başvuru bölümleri': 'Application sections',
    'Kimler başvurabilir': 'Who can apply',
    'Mesajında yaz': 'What to include',
    'Süreç': 'Process',
    'Telegram’dan başvur': 'Apply on Telegram',
    'Rebel yeni başlayan oyuncu almaz. Aşağıdaki şartların hepsini karşılıyorsan yaz; karşılamayan başvurulara dönüş yapılmaz.': 'Rebel does not take beginners. Write to us only if you meet every requirement below; applications that do not will not get a reply.',
    'En az bir iki yıl düzenli airsoft oynamış olmak.': 'Have played airsoft regularly for at least one or two years.',
    'İlk mesajında şu bilgileri kısaca yaz. Kaptanlar başvuruyu bu mesajla değerlendirir.': 'Include the following briefly in your first message. The captains assess your application from it.',
    'Adın veya takma adın ve yaşın.': 'Your name or callsign and your age.',
    'Kaç yıldır oynadığın, daha önce oynadığın takımlar ve katıldığın büyük oyunlar.': 'How long you have played, your previous teams and the major games you have attended.',
    'Tercih ettiğin roller ve kullandığın replikalar.': 'Your preferred roles and the replicas you use.',
    'Ekipman durumun: zorunlu listede eksiğin var mı?': 'Your gear status: are you missing anything on the required list?',
    'Ayda kaç hafta sonu oynayabildiğin.': 'How many weekends a month you can play.',
    'Takımı nereden duyduğun, varsa ekipten tanıdığın biri.': 'How you heard about us, and anyone in the team who knows you.',
    'Telefon numarası, kimlik, adres veya sağlık bilgisi gönderme. Gerekirse kabul aşamasında ayrıca istenir.': 'Do not send your phone number, ID, address or health details. If needed, they are asked for separately at the acceptance stage.',
    'Mesaj': 'Message',
    'Telegram’dan yukarıdaki bilgilerle yazarsın.': 'You message us on Telegram with the details above.',
    'Uygun görülen adaylarla kaptanlar kısa bir sesli görüşme yapar.': 'The captains hold a short voice call with suitable candidates.',
    'Ekipman, saha disiplini ve takım uyumu sahada değerlendirilir.': 'Gear, field discipline and team fit are assessed on the field.',
    'Kaptanların onayı ve takımın görüşüyle üyelik kesinleşir.': 'Membership is confirmed with the captains’ approval and the team’s view.',

    'Rebel Airsoft takım başvurusu: şartlar, süreç ve mesajla başvuru.': 'Rebel Airsoft team application: requirements, process and applying by message.',
    'Takım başvurusu · Mesajla': 'Team application · By message',
    'Yalnız deneyimli oyuncular · Başvuru mesajla yapılır': 'Experienced players only · Apply by message',
    'Instagram’dan başvur': 'Apply on Instagram',
    'Bize yukarıdaki bilgilerle yazarsın.': 'You message us with the details above.',

    'Güvenlik ve fair-play kurallarına koşulsuz uyulur.': 'Safety and fair-play rules are followed without exception.',
    'Şartlar ve başvuru': 'Requirements & applying',

    'Takım arkadaşlarına, kaptanlara, rakip oyunculara, arazi sahiplerine ve organizatörlere her zaman saygı gösterilir.': 'Teammates, captains, opposing players, field owners and organisers are always treated with respect.',
    'Küfür, hakaret, aşağılama ve kışkırtıcı dil yasaktır; sahada da, takım gruplarında ve sosyal medyada da.': 'Swearing, insults, belittling and provocative language are banned: on the field, in team groups and on social media.',
    'Takım içinde gruplaşma yapılmaz; hizip kurulmaz, üyeler birbirine karşı taraf toplanmaz.': 'No cliques within the team: no factions, and no rallying members against each other.',
    'Hakaret, gruplaşma ve takım düzenini bozan davranışlar (dedikodu, kışkırtma, kararları takım dışında baltalama) ağır ihlaldir; kademeli yaptırım beklenmeden uzaklaştırma veya çıkarma ile sonuçlanabilir.': 'Insults, cliques and behaviour that disrupts team order (gossip, stirring up conflict, undermining decisions outside the team) are serious violations and can lead to suspension or removal without going through the staged sanctions.',

    'Takımda komuta zinciri vardır. Görüş ve öneriler her zaman dinlenir; son kararı kaptanlar verir ve verilen karara herkes uyar. İtiraz sahada değil, oyundan sonra kaptana iletilir.': 'The team has a chain of command. Views and suggestions are always heard; the captains make the final call and everyone follows it. Objections are raised with a captain after the game, not on the field.',

    'Kaptanlar, tüzükte yazmayan durumlarda ve kuralların uygulanmasında her zaman inisiyatif kullanabilir.': 'Captains may use their discretion at any time, in situations this charter does not cover and in applying its rules.',
    'Kaptanlar, başvuruların değerlendirilmesinde ve şartların uygulanmasında inisiyatif kullanabilir.': 'The captains may use their discretion in assessing applications and applying the requirements.',

    'Görevini yerine getirmeyen tim lideri veya oyuncu, kaptanların kararıyla görevinden alınır.': 'A team leader or player who fails in their duties is removed from that role by the captains’ decision.',

    'Kask kabuğu': 'Helmet shell',
    'NVG montajı': 'NVG mount',
    'Yan ray': 'Side rail',
    'Gece görüşü': 'Night vision',

    'Ekipman · Rebel Airsoft': 'Loadout · Rebel Airsoft',
    'Takım Kuralları · Rebel Airsoft': 'Team Rules · Rebel Airsoft',
    'Rebel Airsoft takım kuralları: davranış, saha, kaptanlar ve yaptırımlar.': 'Rebel Airsoft team rules: conduct, field, captains and sanctions.',
    'KURALLARI.': 'RULES.',
    'Kural bölümleri': 'Rule sections',
    'Kaptanlar, bu kurallarda yazmayan durumlarda ve kuralların uygulanmasında her zaman inisiyatif kullanabilir.': 'Captains may use their discretion at any time, in situations these rules do not cover and in applying them.',
    'Takım kuralları': 'Team rules',
    'takım kurallarını': 'team rules',

    'Keskin nişancı seti': 'Sniper set',
    'Ghillie · Keskin nişancı seti': 'Ghillie · Sniper set',

    'Tracer ünitesi': 'Tracer unit',
    'Gece oyunları için, UV boncukla': 'For night games, with UV glow BBs',

    'Takım üniformaları': 'Team uniforms',
    'Takım üniformalarından biri': 'One of the team uniforms',
    'zorunlu ekipmanı ve takım üniformasını eksiksiz bulundurmak.': 'and the team uniform.',

    'Sahada geçen hafta': 'Weeks on the field',
    'Büyük etkinlikte başarı': 'Major event successes',

    // betiklerin ürettiği metinler
    'cevaplandı': 'answered',
    'alan eksik. İşaretli soruları tamamlayın.': 'answers missing. Complete the highlighted questions.',
    'Bu dosya tasarım önizlemesi. Başvuru göndermek için siteyi yerel sunucuda aç.': 'This file is a design preview. Run the local server to submit an application.',
    'Başvuru gönderiliyor…': 'Sending application…',
    'Başvurun kaydedildi. Değerlendirmede ilerleyen adaylara e-postayla dönüş yapılır.': 'Your application has been saved. Candidates who move forward will be contacted by email.',
    'Bazı cevapları kontrol edin.': 'Please check the highlighted answers.',
    'Başvuru gönderilemedi. Tekrar dene.': 'The application could not be sent. Please try again.',
    'Bağlantı kurulamadı. Bilgilerin formda duruyor. Tekrar göndermeyi dene.': 'Could not connect. Your answers are still in the form. Please try again.',
  };

  const STORE = 'rebel-lang';
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const params = new URLSearchParams(location.search);
  let stored = null;
  try { stored = localStorage.getItem(STORE); } catch { /* gizli mod */ }
  const fromUrl = ['tr', 'en'].includes(params.get('lang')) ? params.get('lang') : null;
  // varsayılan dil İngilizce; TR seçen ziyaretçinin tercihi hatırlanır
  let lang = fromUrl || stored || 'en';
  if (fromUrl) try { localStorage.setItem(STORE, fromUrl); } catch { /* yok say */ }

  const root = document.documentElement;
  root.lang = lang;
  // EN açılışta Türkçe metin bir an görünmesin
  if (lang === 'en') root.classList.add('i18n-pending');

  const t = (tr) => (lang === 'en' ? EN[norm(tr)] ?? tr : tr);
  const original = new WeakMap();
  const attrs = ['alt', 'aria-label', 'title', 'placeholder'];

  function translateNode(node) {
    if (!original.has(node)) original.set(node, node.nodeValue);
    const src = original.get(node);
    const key = norm(src);
    if (lang === 'en' && key && EN[key] !== undefined) {
      node.nodeValue = src.match(/^\s*/)[0] + EN[key] + src.match(/\s*$/)[0];
    } else node.nodeValue = src;
  }

  function apply() {
    root.lang = lang;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest('script, style, [data-no-i18n]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) translateNode(n);
    document.querySelectorAll(attrs.map((a) => `[${a}]`).join(',')).forEach((el) => {
      for (const a of attrs) {
        if (!el.hasAttribute(a)) continue;
        const keep = `data-tr-${a}`;
        if (!el.hasAttribute(keep)) el.setAttribute(keep, el.getAttribute(a));
        el.setAttribute(a, t(el.getAttribute(keep)));
      }
    });
    const meta = document.querySelector('meta[name="description"]');
    if (meta) { meta.dataset.tr ??= meta.content; meta.content = t(meta.dataset.tr); }
    document.documentElement.dataset.trTitle ??= document.title;
    document.title = t(document.documentElement.dataset.trTitle);
    document.querySelectorAll('.lang-switch [data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    root.classList.remove('i18n-pending');
    document.dispatchEvent(new CustomEvent('rebel:lang', { detail: { lang } }));
  }

  function set(next) {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(STORE, lang); } catch { /* yok say */ }
    if (params.has('lang')) { params.set('lang', lang); history.replaceState(null, '', `${location.pathname}?${params}${location.hash}`); }
    apply();
  }

  function addSwitch() {
    const nav = document.querySelector('#main-nav');
    if (!nav || nav.querySelector('.lang-switch')) return;
    const box = document.createElement('div');
    box.className = 'lang-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Dil / Language');
    box.dataset.noI18n = '';
    box.innerHTML = '<button type="button" data-lang="tr" lang="tr">TR</button><button type="button" data-lang="en" lang="en">EN</button>';
    box.addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b) set(b.dataset.lang); });
    nav.append(box);
  }

  window.rebelI18n = { t, get lang() { return lang; }, set, apply };
  const start = () => { addSwitch(); apply(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
