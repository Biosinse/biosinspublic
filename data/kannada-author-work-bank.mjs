// Bibliographic facts. Kannada notes and English study cues are original.
const g=(title,english,lines)=>({title,english,rows:lines.trim().split('\n').map(line=>line.split('|'))});
export const authorWorkBank={
 title:'ಕನ್ನಡ ಕವಿಗಳು ಮತ್ತು ಕೃತಿಗಳ ಹುಡುಕಾಟ ಸಂಗ್ರಹ',
 description:'ಕೃತಿಯ ಹೆಸರು, ಕವಿ, ಪ್ರಕಾರ ಮತ್ತು ಪರ್ಯಾಯ ಹೆಸರಿನ ಸುಳಿವಿನಿಂದ ಹುಡುಕಿ. ಒಂದೇ ಕೃತಿಯ ಎರಡು ಹೆಸರುಗಳನ್ನು ಒಂದೇ ದಾಖಲೆಯಲ್ಲಿ ನೀಡಲಾಗಿದೆ.',
 headers:['ಕೃತಿ','ಕರ್ತೃ','ಗುರುತಿಸುವ ಸುಳಿವು'],
 groups:[
 g('ಪ್ರಾಚೀನ ಕಾವ್ಯ, ಗದ್ಯ ಮತ್ತು ಶಾಸ್ತ್ರ','Early poetry, prose and scholarship',`
ಆದಿಪುರಾಣ|ಪಂಪ|ಮೊದಲ ತೀರ್ಥಂಕರನಾದ ಆದಿನಾಥನ ಜೀವನವನ್ನು ಆಧರಿಸಿದ ಜೈನ ಕಾವ್ಯ.|Jain epic about the first Tirthankara.
ವಿಕ್ರಮಾರ್ಜುನ ವಿಜಯ|ಪಂಪ|ಪಂಪಭಾರತ ಎಂದೂ ಕರೆಯುತ್ತಾರೆ.|Alternate title: Pampa Bharata.
ಶಾಂತಿಪುರಾಣ|ಪೊನ್ನ|ಶಾಂತಿನಾಥನನ್ನು ಕೇಂದ್ರವಾಗಿಟ್ಟ ಕಾವ್ಯ.|Poem centred on Shantinatha.
ಅಜಿತಪುರಾಣ|ರನ್ನ|ಎರಡನೆಯ ತೀರ್ಥಂಕರನಾದ ಅಜಿತನಾಥನ ಜೀವನವನ್ನು ಆಧರಿಸಿದ ಜೈನ ಕಾವ್ಯ.|Poem on Ajitanatha.
ಸಾಹಸಭೀಮವಿಜಯ|ರನ್ನ|ಗದಾಯುದ್ಧ ಎಂಬ ಪರ್ಯಾಯ ಹೆಸರು; ಭೀಮ ಮತ್ತು ದುರ್ಯೋಧನರ ಸಂಘರ್ಷ.|Alternate title: Gadāyuddha.
ವಡ್ಡಾರಾಧನೆ|ಶಿವಕೋಟ್ಯಾಚಾರ್ಯ|ಪ್ರಾಚೀನ ಕನ್ನಡ ಗದ್ಯಕೃತಿ; ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಶಿವಕೋಟ್ಯಾಚಾರ್ಯರಿಗೆ ಕರ್ತೃತ್ವವನ್ನು ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ.|Traditionally attributed to Shivakotyacharya.
ಛಂದೋಂಬುಧಿ|ಮೊದಲನೆಯ ನಾಗವರ್ಮ|ಛಂದಸ್ಸಿನ ಗ್ರಂಥ; ಎರಡನೆಯ ನಾಗವರ್ಮನ ವ್ಯಾಕರಣಗ್ರಂಥವಲ್ಲ.|A treatise on prosody by Nagavarma I.
ಕರ್ನಾಟಕ ಕಾದಂಬರಿ|ಮೊದಲನೆಯ ನಾಗವರ್ಮ|ಬಾಣಭಟ್ಟನ ಸಂಸ್ಕೃತ ಕಾದಂಬರಿಯನ್ನು ಆಧರಿಸಿದ ಚಂಪೂ ಕಾವ್ಯ; ಆಧುನಿಕ ಕಾದಂಬರಿ ಅಲ್ಲ.|A campū adaptation of Bāṇa’s Kādambarī.
ಕರ್ನಾಟಕ ಭಾಷಾಭೂಷಣ|ಎರಡನೆಯ ನಾಗವರ್ಮ|ಸಂಸ್ಕೃತದಲ್ಲಿ ರಚಿಸಲಾದ ಕನ್ನಡ ವ್ಯಾಕರಣಗ್ರಂಥ.|Grammar of Kannada by Nagavarma II.
ಕಾವ್ಯಾವಲೋಕನ|ಎರಡನೆಯ ನಾಗವರ್ಮ|ಕನ್ನಡ ಕಾವ್ಯಶಾಸ್ತ್ರ ಮತ್ತು ವ್ಯಾಕರಣದ ಅಧ್ಯಯನಕ್ಕೆ ಮುಖ್ಯ.|Work on Kannada poetics and grammar.
ಶಬ್ದಮಣಿದರ್ಪಣ|ಕೇಶಿರಾಜ|ಕನ್ನಡದ ಪ್ರಸಿದ್ಧ ವ್ಯಾಕರಣಗ್ರಂಥ.|A classical Kannada grammar.
ಪಂಚತಂತ್ರ|ದುರ್ಗಸಿಂಹ|ಸಂಸ್ಕೃತ ಪಂಚತಂತ್ರದ ಕನ್ನಡ ರೂಪಾಂತರ.|Durgasimha's Kannada adaptation.
ರಾಮಚಂದ್ರಚರಿತಪುರಾಣ|ನಾಗಚಂದ್ರ|ಪಂಪ ರಾಮಾಯಣ ಎಂದೂ ಕರೆಯುತ್ತಾರೆ; ಪಂಪಭಾರತವಲ್ಲ.|Also known as Pampa Ramayana; author is Nagachandra.
ಮಲ್ಲಿನಾಥಪುರಾಣ|ನಾಗಚಂದ್ರ|ಮಲ್ಲಿನಾಥ ತೀರ್ಥಂಕರನ ಜೈನ ಕಾವ್ಯ.|A Jain work on Mallinatha.
ಜಗನ್ನಾಥವಿಜಯ|ರುದ್ರಭಟ್ಟ|ಕೃಷ್ಣಕಥೆಯನ್ನು ಒಳಗೊಂಡ ಚಂಪೂ ಕಾವ್ಯ.|Campū poem on Krishna.
ಲೀಲಾವತಿ ಪ್ರಬಂಧ|ನೇಮಿಚಂದ್ರ|ಪ್ರೇಮಕಥೆಯನ್ನು ಆಧರಿಸಿದ ಚಂಪೂ ಕಾವ್ಯ; ಭಾಸ್ಕರಾಚಾರ್ಯರ ಗಣಿತ ಗ್ರಂಥವಲ್ಲ.|A romantic campū, not the mathematical treatise.
ನೇಮಿನಾಥಪುರಾಣ|ನೇಮಿಚಂದ್ರ|22ನೇ ತೀರ್ಥಂಕರ ನೇಮಿನಾಥನ ಕಥೆಯ ಜೊತೆಗೆ ಹರಿವಂಶ ಮತ್ತು ಕುರುವಂಶದ ಕಥೆಗಳನ್ನೂ ಒಳಗೊಂಡ ಅಪೂರ್ಣ ಕಾವ್ಯ; ಅರ್ಧನೇಮಿ ಪುರಾಣ ಎಂದೂ ಕರೆಯುತ್ತಾರೆ.|Unfinished Jain poem combining Neminatha’s story with the Harivamsha and Kuruvamsha narratives; also called Ardha Nemi Purana.
ಯಶೋಧರ ಚರಿತೆ|ಜನ್ನ|ಹಿಂಸೆ ಮತ್ತು ಅದರ ಪರಿಣಾಮಗಳನ್ನು ಪ್ರಶ್ನಿಸುವ ಕಾವ್ಯ.|Janna’s tale of Yashodhara and the consequences of violence.
ಅನಂತನಾಥಪುರಾಣ|ಜನ್ನ|ಅನಂತನಾಥನ ಜೀವನವನ್ನು ಆಧರಿಸಿದ ಜೈನ ಕಾವ್ಯ.|Janna’s Anantanatha narrative.
`),
 g('ವಚನ, ರಗಳೆ, ಷಟ್ಪದಿ ಮತ್ತು ಭಕ್ತಿಸಾಹಿತ್ಯ','Devotional and medieval traditions',`
ಬಸವಣ್ಣನ ವಚನಗಳು|ಬಸವಣ್ಣ|ಕೂಡಲಸಂಗಮದೇವ ಎಂಬ ಅಂಕಿತ.|Vachanas with the Kudalasangamadeva signature.
ಅಕ್ಕಮಹಾದೇವಿಯ ವಚನಗಳು|ಅಕ್ಕಮಹಾದೇವಿ|ಚೆನ್ನಮಲ್ಲಿಕಾರ್ಜುನ ಅಂಕಿತ.|Vachanas signed Chennamallikarjuna.
ಅಲ್ಲಮಪ್ರಭುವಿನ ವಚನಗಳು|ಅಲ್ಲಮಪ್ರಭು|ಗುಹೇಶ್ವರ ಅಂಕಿತ.|Vachanas signed Guheshvara.
ಹರಿಹರನ ರಗಳೆಗಳು|ಹರಿಹರ|ಶಿವಭಕ್ತರ ಜೀವನವನ್ನು ವರ್ಣಿಸುವ ರಗಳೆಗಳು.|Ragales about Shiva devotees.
ಗಿರಿಜಾ ಕಲ್ಯಾಣ|ಹರಿಹರ|ಚಂಪೂ; ರಗಳೆಗಳಿಗಿಂತ ಬೇರೆ ಸಾಹಿತ್ಯರೂಪ.|Campū about Shiva and Girija.
ಹರಿಶ್ಚಂದ್ರಕಾವ್ಯ|ರಾಘವಾಂಕ|ಮುಖ್ಯವಾಗಿ ವಾರ್ಧಕ ಷಟ್ಪದಿಯಲ್ಲಿರುವ ಕಾವ್ಯ; ಸತ್ಯ ಮತ್ತು ಸಂಕಟದ ಕಥೆ.|Harishchandra narrative primarily in Vardhaka Shatpadi.
ಕರ್ಣಾಟ ಭಾರತ ಕಥಾಮಂಜರಿ|ಕುಮಾರವ್ಯಾಸ|ಗದುಗಿನ ಭಾರತ ಅಥವಾ ಕುಮಾರವ್ಯಾಸ ಭಾರತ; ಭಾಮಿನೀ ಷಟ್ಪದಿ.|Also known as Gadugina Bharata.
ಜೈಮಿನಿ ಭಾರತ|ಲಕ್ಷ್ಮೀಶ|ಅಶ್ವಮೇಧದ ಪ್ರಸಂಗಗಳನ್ನು ಒಳಗೊಂಡ ವಾರ್ಧಕ ಷಟ್ಪದಿ ಕಾವ್ಯ; ಕುಮಾರವ್ಯಾಸನ ಭಾಮಿನೀ ಷಟ್ಪದಿಯ ಭಾರತದಿಂದ ಬೇರೆ.|Lakshmisha’s Vardhaka Shatpadi; distinct from Kumaravyasa’s Bhamini Shatpadi Bharata.
`),
 g('ಮಧ್ಯಕಾಲದ ಕಥನ ಮತ್ತು ಗೇಯ ಕೃತಿಗಳು','Medieval narratives and sung literature',`
ಪ್ರಭುಲಿಂಗಲೀಲೆ|ಚಾಮರಸ|ಅಲ್ಲಮಪ್ರಭುವನ್ನು ಕೇಂದ್ರವಾಗಿಟ್ಟ ಷಟ್ಪದಿ ಕಾವ್ಯ.|A ṣaṭpadi centred on Allama Prabhu.
ತೊರವೆ ರಾಮಾಯಣ|ಕುಮಾರ ವಾಲ್ಮೀಕಿ|ನರಹರಿಯೆಂಬ ಹೆಸರಿನೊಂದಿಗೆ ಗುರುತಿಸಲಾಗುತ್ತದೆ.|Kannada Ramayana linked to Narahari.
ಭರತೇಶ ವೈಭವ|ರತ್ನಾಕರವರ್ಣಿ|ಸಾಂಗತ್ಯ ಕಾವ್ಯ; ಭರತನು ಕೇಂದ್ರಪಾತ್ರ.|A sāngatya poem centred on Bharata.
ತ್ರಿಪದಿಗಳು|ಸರ್ವಜ್ಞ|ಮೂರು ಪಾದಗಳ ಪದ್ಯಗಳಲ್ಲಿ ನೀತಿ ಮತ್ತು ಜೀವನಾನುಭವದ ನಿರೂಪಣೆ.|Three-line verses of social observation and ethics.
ರಾಮಧಾನ್ಯಚರಿತೆ|ಕನಕದಾಸ|ಅಕ್ಕಿ ಮತ್ತು ರಾಗಿಯ ಸಂವಾದದ ಮೂಲಕ ಸಾಮಾಜಿಕ ಅಸಮಾನತೆಯನ್ನು ಚಿತ್ರಿಸುವ ಕೃತಿ.|Rice and ragi carry the social allegory.
ಮೋಹನತರಂಗಿಣಿ|ಕನಕದಾಸ|ಕೃಷ್ಣಕಥೆಗಳೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದ ಸಾಂಗತ್ಯ ಕಾವ್ಯ.|A sāngatya poem with Krishna narratives.
ನಳಚರಿತ್ರೆ|ಕನಕದಾಸ|ನಳ ಮತ್ತು ದಮಯಂತಿಯ ಕಥೆಯ ಕನ್ನಡ ನಿರೂಪಣೆ.|A Kannada telling of Nala and Damayanti.
ಹರಿಭಕ್ತಿಸಾರ|ಕನಕದಾಸ|ಹರಿಭಕ್ತಿಯನ್ನು ಕೇಂದ್ರವಾಗಿಟ್ಟ ಪದ್ಯಕೃತಿ.|Verse centred on devotion to Hari.
ಪುರಂದರದಾಸರ ಪದಗಳು|ಪುರಂದರದಾಸ|ಪುರಂದರವಿಠಲ ಅಂಕಿತದಿಂದ ಗುರುತಿಸುವ ಗೇಯ ಪರಂಪರೆ.|Devotional songs associated with the Purandara Vittala signature.
`),
 g('ಮಹಾಕಾವ್ಯ, ಕವನ ಮತ್ತು ತತ್ತ್ವಚಿಂತನೆ','Epics, poetry and philosophical verse',`
ಶ್ರೀರಾಮಾಯಣ ದರ್ಶನಂ|ಕುವೆಂಪು|ಕೆ. ವಿ. ಪುಟ್ಟಪ್ಪನವರ ಮಹಾಕಾವ್ಯ.|Kuvempu’s modern Kannada epic.
ಇಂಗ್ಲಿಷ್ ಗೀತೆಗಳು|ಬಿ. ಎಂ. ಶ್ರೀಕಂಠಯ್ಯ|ನವೋದಯದ ಹಿನ್ನೆಲೆಯಲ್ಲಿನ ಇಂಗ್ಲಿಷ್ ಕವನಗಳ ಕನ್ನಡ ರೂಪಾಂತರಗಳು.|Kannada renderings of English poetry.
ನಾಕುತಂತಿ|ದ. ರಾ. ಬೇಂದ್ರೆ|ಅಂಬಿಕಾತನಯದತ್ತ ಎಂಬ ಕಾವ್ಯನಾಮವನ್ನೂ ನೆನಪಿಡಿ.|Bendre’s poetry collection.
ಅರಳು ಮರಳು|ದ. ರಾ. ಬೇಂದ್ರೆ|ಕವನಸಂಕಲನ; ವಿ. ಸೀತಾರಾಮಯ್ಯನವರ ಅರಳು ಬರಳು ಬೇರೆ ಕೃತಿ.|Not V. Sitaramaiah’s Aralu Baralu.
ಅರಳು ಬರಳು|ವಿ. ಸೀತಾರಾಮಯ್ಯ|ಕವನಸಂಕಲನ; ಬೇಂದ್ರೆಯವರ ಅರಳು ಮರಳು ಬೇರೆ ಕೃತಿ.|Distinguish the similar title by Bendre.
ಮಂಕುತಿಮ್ಮನ ಕಗ್ಗ|ಡಿ. ವಿ. ಗುಂಡಪ್ಪ|ಚತುಷ್ಪದಿಗಳ ಮೂಲಕ ಜೀವನ ಮತ್ತು ಮೌಲ್ಯಗಳ ಚಿಂತನೆ.|Philosophical verse by D. V. Gundappa.
ಶ್ರೀಮದ್ಭಗವದ್ಗೀತಾ ತಾತ್ಪರ್ಯ ಅಥವಾ ಜೀವನಧರ್ಮಯೋಗ|ಡಿ. ವಿ. ಗುಂಡಪ್ಪ|ಗೀತೆಯ ತಾತ್ತ್ವಿಕ ವ್ಯಾಖ್ಯಾನ; ಕಗ್ಗವಲ್ಲ.|Philosophical exposition of the Bhagavad Gita.
ದ್ಯಾವಾ ಪೃಥ್ವಿ|ವಿ. ಕೃ. ಗೋಕಾಕ|ವಿನಾಯಕ ಎಂಬ ಕಾವ್ಯನಾಮದ ಗೋಕಾಕರ ಕಾವ್ಯ.|Poetry by V. K. Gokak, pen name Vinayaka.
ಭಾರತ ಸಿಂಧು ರಶ್ಮಿ|ವಿ. ಕೃ. ಗೋಕಾಕ|ವಿಸ್ತೃತ ಆಧುನಿಕ ಮಹಾಕಾವ್ಯ.|Gokak’s modern epic.
ಮೈಸೂರು ಮಲ್ಲಿಗೆ|ಕೆ. ಎಸ್. ನರಸಿಂಹಸ್ವಾಮಿ|ಪ್ರೀತಿ ಮತ್ತು ದಾಂಪತ್ಯದ ಭಾವಗೀತೆಗಳಿಗೆ ಪ್ರಸಿದ್ಧ.|Poems associated with love and married life.
ತೆರೆದ ಬಾಗಿಲು|ಕೆ. ಎಸ್. ನರಸಿಂಹಸ್ವಾಮಿ|1977ರ ಕೇಂದ್ರ ಸಾಹಿತ್ಯ ಅಕಾಡೆಮಿ ಪ್ರಶಸ್ತಿ ಪಡೆದ ಕವನಸಂಕಲನ.|Poetry collection that won the 1977 Sahitya Akademi Award.
ವರ್ಧಮಾನ|ಗೋಪಾಲಕೃಷ್ಣ ಅಡಿಗ|ನವ್ಯ ಕಾವ್ಯದ ಪ್ರಮುಖ ಕವನ ಸಂಕಲನ.|Navya poetry.
ಜೀವಧ್ವನಿ|ಚನ್ನವೀರ ಕಣವಿ|ಕಾವ್ಯ ಸಂಕಲನ.|A poetry collection by Chennaveera Kanavi.
ಹೊಲೆಮಾದಿಗರ ಹಾಡು|ಸಿದ್ಧಲಿಂಗಯ್ಯ|ದಲಿತ ಅನುಭವ ಮತ್ತು ಪ್ರತಿಭಟನೆಯ ಕಾವ್ಯ.|Poetry of Dalit life and protest.
ಕಪ್ಪು ಕಾಡಿನ ಹಾಡು|ಸಿದ್ಧಲಿಂಗಯ್ಯ|ಊರು ಕೇರಿಯಿಂದ ಬೇರೆ; ಇದು ಕವನ ಸಂಕಲನ.|Poetry, not his autobiography.
`),
 g('ಕಾದಂಬರಿ ಮತ್ತು ಕಥಾಸಂಕಲನ','Novels and story collections',`
ಕಾನೂರು ಹೆಗ್ಗಡಿತಿ (ಕಾನೂರು ಸುಬ್ಬಮ್ಮ ಹೆಗ್ಗಡಿತಿ)|ಕುವೆಂಪು|ಮಲೆನಾಡಿನ ಬದುಕು ಮತ್ತು ಕುಟುಂಬ ಸಂಬಂಧಗಳ ಕಾದಂಬರಿ.|A Malnad novel by Kuvempu; also cited as Kanooru Subbamma Heggadithi.
ಮಲೆಗಳಲ್ಲಿ ಮದುಮಗಳು|ಕುವೆಂಪು|ಮಲೆನಾಡಿನ ಹಲವು ಸಮುದಾಯಗಳ ಬದುಕನ್ನು ಹೆಣೆಯುವ ಕಾದಂಬರಿ.|A novel spanning many Malnad lives.
ಮರಳಿ ಮಣ್ಣಿಗೆ|ಕೆ. ಶಿವರಾಮ ಕಾರಂತ|ಮೂರು ತಲೆಮಾರುಗಳ ಬದುಕು ಮತ್ತು ನೆಲದೊಂದಿಗಿನ ಸಂಬಂಧವನ್ನು ಚಿತ್ರಿಸುವ ಕಾದಂಬರಿ.|A Karanth novel across generations.
ಚೋಮನ ದುಡಿ|ಕೆ. ಶಿವರಾಮ ಕಾರಂತ|ಸ್ವಂತ ನೆಲ ಪಡೆಯಬೇಕೆಂಬ ಚೋಮನ ಹಂಬಲ ಮತ್ತು ಸಾಮಾಜಿಕ ಅಸಮಾನತೆಯನ್ನು ಚಿತ್ರಿಸುವ ಕಾದಂಬರಿ.|Choma’s longing for land anchors this novel.
ಮೂಕಜ್ಜಿಯ ಕನಸುಗಳು|ಕೆ. ಶಿವರಾಮ ಕಾರಂತ|ಮೂಕಜ್ಜಿಯ ಮೂಲಕ ನಂಬಿಕೆ ಮತ್ತು ಬದುಕನ್ನು ಪ್ರಶ್ನಿಸುವ ಕಾದಂಬರಿ.|A novel centred on Mookajji.
ಬೆಟ್ಟದ ಜೀವ|ಕೆ. ಶಿವರಾಮ ಕಾರಂತ|ಮಲೆನಾಡಿನ ಬದುಕಿನ ಕಾದಂಬರಿ.|A novel depicting life in a hill region.
ಚಿಕ್ಕವೀರ ರಾಜೇಂದ್ರ|ಮಾಸ್ತಿ ವೆಂಕಟೇಶ ಅಯ್ಯಂಗಾರ್|ಕೊಡಗಿನ ಇತಿಹಾಸವನ್ನು ಹಿನ್ನೆಲೆಯಾಗಿಟ್ಟ ಕಾದಂಬರಿ.|A historical novel set in Kodagu.
ಸುಬ್ಬಣ್ಣ|ಮಾಸ್ತಿ ವೆಂಕಟೇಶ ಅಯ್ಯಂಗಾರ್|ಸಂಗೀತಗಾರನ ಜೀವನವನ್ನು ಚಿತ್ರಿಸುವ ಕಥನ.|Fiction centred on a musician.
ಸಣ್ಣಕಥೆಗಳು|ಮಾಸ್ತಿ ವೆಂಕಟೇಶ ಅಯ್ಯಂಗಾರ್|ಶ್ರೀನಿವಾಸ ಕಾವ್ಯನಾಮದ ಕಥೆಗಾರನ ಸಂಕಲನ ಸರಣಿ.|Story series by the writer also known as Srinivasa.
ಸಂಸ್ಕಾರ|ಯು. ಆರ್. ಅನಂತಮೂರ್ತಿ|ಮರಣಾನಂತರದ ಸಂಸ್ಕಾರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಸಂಘರ್ಷವನ್ನು ಆಧರಿಸಿದ ಕಾದಂಬರಿ.|A novel built around a conflict over death rites.
ಭಾರತೀಪುರ|ಯು. ಆರ್. ಅನಂತಮೂರ್ತಿ|ಸ್ಥಳ, ಜಾತಿ ಮತ್ತು ಸುಧಾರಣೆಯ ಸುತ್ತ ಹೆಣೆದ ಕಾದಂಬರಿ.|A novel of caste and the dilemmas of reform.
ಅವಸ್ಥೆ|ಯು. ಆರ್. ಅನಂತಮೂರ್ತಿ|ರಾಜಕೀಯ ಮತ್ತು ವ್ಯಕ್ತಿಯ ಬದುಕಿನ ಸಂಘರ್ಷದ ಕಥನ.|A novel linking politics with private life.
ಚಿದಂಬರ ರಹಸ್ಯ|ಕೆ. ಪಿ. ಪೂರ್ಣಚಂದ್ರ ತೇಜಸ್ವಿ|ವೈಜ್ಞಾನಿಕ ಅನ್ವೇಷಣೆ ಮತ್ತು ಗ್ರಾಮೀಣ ಬದುಕನ್ನು ಚಿತ್ರಿಸುವ ಕಾದಂಬರಿ.|A novel mixing inquiry and village life.
ಕರ್ವಾಲೊ|ಕೆ. ಪಿ. ಪೂರ್ಣಚಂದ್ರ ತೇಜಸ್ವಿ|ಪ್ರಕೃತಿ ಮತ್ತು ಅನ್ವೇಷಣೆಯನ್ನು ಬೆಸೆಯುವ ಕಾದಂಬರಿ.|A novel of natural history and exploration.
ಜುಗಾರಿ ಕ್ರಾಸ್|ಕೆ. ಪಿ. ಪೂರ್ಣಚಂದ್ರ ತೇಜಸ್ವಿ|ಮಲೆನಾಡಿನ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ನಡೆಯುವ ನಿಗೂಢ ಘಟನೆಗಳ ಕಾದಂಬರಿ.|A novel of intrigue set in Malnad.
ದಾಟು|ಎಸ್. ಎಲ್. ಭೈರಪ್ಪ|ಜಾತಿ ಮತ್ತು ಸಾಮಾಜಿಕ ಸಂಬಂಧಗಳ ಕಾದಂಬರಿ.|A novel about caste and social relations.
ಪರ್ವ|ಎಸ್. ಎಲ್. ಭೈರಪ್ಪ|ಮಹಾಭಾರತದ ಪಾತ್ರ ಮತ್ತು ಘಟನೆಗಳ ಆಧುನಿಕ ಮರುಕಥನ.|A modern reimagining of the Mahabharata.
ವಂಶವೃಕ್ಷ|ಎಸ್. ಎಲ್. ಭೈರಪ್ಪ|ಕುಟುಂಬ, ಪರಂಪರೆ ಮತ್ತು ವೈಯಕ್ತಿಕ ಆಯ್ಕೆಗಳ ಕಾದಂಬರಿ.|A novel of family and inherited obligations.
ಸಾಕ್ಷಿ|ಎಸ್. ಎಲ್. ಭೈರಪ್ಪ|ಸತ್ಯ ಮತ್ತು ಸಾಕ್ಷ್ಯದ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಕಾದಂಬರಿ.|A novel on truth and testimony.
ಕುಸುಮಬಾಲೆ|ದೇವನೂರ ಮಹಾದೇವ|ಜನಪದ ಭಾಷೆಯ ಮೂಲಕ ದಲಿತರ ಬದುಕನ್ನು ಚಿತ್ರಿಸುವ ಕಾದಂಬರಿ.|Fiction blending folk idiom and Dalit experience.
ಒಡಲಾಳ|ದೇವನೂರ ಮಹಾದೇವ|ಸಾಕವ್ವಳ ಕುಟುಂಬದ ಬದುಕನ್ನು ಕಟ್ಟಿಕೊಡುವ ಕಥನ.|Fiction centred on Sakavva’s family.
ದುರ್ಗಾಸ್ತಮಾನ|ತ. ರಾ. ಸುಬ್ಬರಾವ್|ತ. ರಾ. ಸು. ಅವರ ಚಿತ್ರದುರ್ಗ ಹಿನ್ನೆಲೆಯ ಐತಿಹಾಸಿಕ ಕಾದಂಬರಿ.|A historical novel set against Chitradurga’s history.
ಸ್ವಪ್ನ ಸಾರಸ್ವತ|ಗೋಪಾಲಕೃಷ್ಣ ಪೈ|ವಲಸೆ ಮತ್ತು ಸಮುದಾಯದ ನೆನಪುಗಳ ಕಾದಂಬರಿ.|A novel of migration and community memory.
ಸ್ವಾತಂತ್ರ್ಯದ ಓಟ|ಬೊಳುವಾರು ಮಹಮ್ಮದ್ ಕುಂಞಿ|ಸ್ವಾತಂತ್ರ್ಯದ ಕಾಲ ಮತ್ತು ಬದುಕನ್ನು ತೆರೆದಿಡುವ ಕಾದಂಬರಿ.|Historical fiction by Bolwar Mahamad Kunhi.
ಕ್ರೌಂಚ ಪಕ್ಷಿಗಳು|ವೈದೇಹಿ|ವೈದೇಹಿಯವರ ಕಥಾಸಂಕಲನ; ನಾಟಕವಲ್ಲ.|Short stories by Vaidehi.
`),
 g('ನಾಟಕ ಮತ್ತು ರಂಗಕೃತಿಗಳು','Plays and theatre',`
ಯಯಾತಿ|ಗಿರೀಶ್ ಕಾರ್ನಾಡ್|ಪುರಾಣದ ಪಾತ್ರಗಳ ಮೂಲಕ ಜವಾಬ್ದಾರಿ ಮತ್ತು ನಿರ್ಧಾರಗಳ ಪರಿಣಾಮಗಳನ್ನು ಚಿತ್ರಿಸುವ ನಾಟಕ.|Karnad’s play, distinct from the Marathi novel of the same name.
ತುಘಲಕ್|ಗಿರೀಶ್ ಕಾರ್ನಾಡ್|ಸುಲ್ತಾನ ಮಹಮ್ಮದ್ ಬಿನ್ ತುಘಲಕ್‌ನ ಆಡಳಿತವನ್ನು ಆಧರಿಸಿದ ನಾಟಕ.|Historical play about Tughlaq.
ಹಯವದನ|ಗಿರೀಶ್ ಕಾರ್ನಾಡ್|ತಲೆ ಮತ್ತು ದೇಹಗಳ ಅದಲುಬದಲಿನ ಮೂಲಕ ವ್ಯಕ್ತಿತ್ವ ಮತ್ತು ಅಸ್ತಿತ್ವದ ಪ್ರಶ್ನೆಗಳನ್ನು ಎತ್ತುವ ನಾಟಕ.|A play about identity, body and mind.
ನಾಗಮಂಡಲ|ಗಿರೀಶ್ ಕಾರ್ನಾಡ್|ಜನಪದ ಕಥೆಗಳ ಹಿನ್ನೆಲೆಯ ನಾಟಕ.|A play based on folk narratives.
ತಲೆದಂಡ|ಗಿರೀಶ್ ಕಾರ್ನಾಡ್|ಶರಣರ ಕಾಲದ ಸಾಮಾಜಿಕ ಸಂಘರ್ಷವನ್ನು ಮರುಕಲ್ಪಿಸುವ ನಾಟಕ.|Play set against the Sharana movement.
ಜೋಕುಮಾರಸ್ವಾಮಿ|ಚಂದ್ರಶೇಖರ ಕಂಬಾರ|ಜನಪದ ಅಂಶಗಳಿಂದ ರೂಪುಗೊಂಡ ರಂಗಕೃತಿ.|A play drawing on folklore.
ಸಿರಿಸಂಪಿಗೆ|ಚಂದ್ರಶೇಖರ ಕಂಬಾರ|ಸಿರಿಸಂಪಿಗ ಎಂಬ ರೂಪವೂ ಬಳಕೆಯಲ್ಲಿದೆ; ಕಂಬಾರರ ನಾಟಕ; ಕಾರ್ನಾಡರ ನಾಗಮಂಡಲದಿಂದ ಬೇರೆ.|A Kambar play, not Karnad’s Nagamandala.
ಸಂಗ್ಯಾಬಾಳ್ಯಾ ಅನಬೇಕೋ|ಚಂದ್ರಶೇಖರ ಕಂಬಾರ|ಶ್ರೀ ಪತ್ತಾರ ಕವಿಯ ಬಯಲಾಟದ ಆಧುನಿಕ ರಂಗರೂಪ; ಕಂಬಾರರು ರೂಪಾಂತರಕಾರರು.|Kambar adapted the traditional play for the modern stage.
ಹಂಸ ದಮಯಂತಿ ಮತ್ತು ಇತರ ರೂಪಕಗಳು|ಪು. ತಿ. ನರಸಿಂಹಾಚಾರ್|ಪು. ತಿ. ನ. ಅವರ ಸಂಗೀತ ರೂಪಕಗಳು.|Musical plays by P. T. Narasimhachar.
`),
 g('ಆತ್ಮಕಥೆ, ಪ್ರವಾಸ, ವಿಮರ್ಶೆ ಮತ್ತು ಸಂಶೋಧನೆ','Autobiography, travel, criticism and research',`
ಊರು ಕೇರಿ|ಸಿದ್ಧಲಿಂಗಯ್ಯ|ತಮ್ಮ ಬದುಕಿನ ಆತ್ಮಕಥನ.|Siddalingaiah’s autobiography.
ಗಾಂಧಿ ಕಥನ|ಡಿ. ಎಸ್. ನಾಗಭೂಷಣ|ಗಾಂಧಿಯವರ ಜೀವನಚರಿತ್ರೆ; ಗಾಂಧಿಯವರ ಆತ್ಮಕಥೆಯಲ್ಲ.|A biography of Gandhi, not Gandhi’s autobiography.
ಕುದಿ ಎಸರು|ವಿಜಯಾ|ವಿಜಯಾ ಅವರ ಆತ್ಮಕಥನ.|An autobiography by Vijaya.
ಹೊತ್ತು ಕಂತುವ ಮುನ್ನ|ಸಾರಾ ಅಬೂಬಕ್ಕರ್|ಸಾರಾ ಅಬೂಬಕ್ಕರ್ ಅವರ ಆತ್ಮಕಥೆ.|Sarah Aboobacker’s autobiography.
ಅಮೆರಿಕದಲ್ಲಿ ಗೋರೂರು|ಗೋರೂರು ರಾಮಸ್ವಾಮಿ ಅಯ್ಯಂಗಾರ್|ಪ್ರವಾಸಕಥನ; ಶೀರ್ಷಿಕೆಯಲ್ಲೇ ಲೇಖಕರ ಊರಿನ ಹೆಸರು ಇದೆ.|Travel writing by Gorur.
ಹಸುರು ಹೊನ್ನು|ಬಿ. ಜಿ. ಎಲ್. ಸ್ವಾಮಿ|ಪ್ರವಾಸಕಥನದ ಜೊತೆಗೆ ಸಸ್ಯಗಳು ಮತ್ತು ಪ್ರಕೃತಿಯ ಕುರಿತ ಅವಲೋಕನಗಳು.|Travel and observations of plants and nature.
ಚಿತ್ರಗಳು ಪತ್ರಗಳು|ಅ. ನ. ಮೂರ್ತಿರಾವ್|ಅ. ನ. ಮೂರ್ತಿರಾವ್ ಅವರ ನೆನಪುಗಳ ಸಂಕಲನ; ಅ. ನ. ಕೃಷ್ಣರಾಯರ ಕೃತಿಯಲ್ಲ.|Reminiscences by A. N. Murthy Rao.
ಕಾವ್ಯಾರ್ಥ ಚಿಂತನ|ಜಿ. ಎಸ್. ಶಿವರುದ್ರಪ್ಪ|ಕಾವ್ಯದ ಅರ್ಥವನ್ನು ಚರ್ಚಿಸುವ ವಿಮರ್ಶಾ ಕೃತಿ.|Literary criticism by G. S. Shivarudrappa.
ಕನ್ನಡ ಸಾಹಿತ್ಯ ಚರಿತ್ರೆ|ರಂ. ಶ್ರೀ. ಮುಗಳಿ|ಕನ್ನಡ ಸಾಹಿತ್ಯದ ಇತಿಹಾಸವನ್ನು ವಿವರಿಸುವ ಗ್ರಂಥ.|Literary history by R. S. Mugali.
ಕರ್ನಾಟಕ ಸಂಸ್ಕೃತಿಯ ಪೂರ್ವಪೀಠಿಕೆ|ಶಂ. ಬಾ. ಜೋಶಿ|ಕರ್ನಾಟಕದ ಸಂಸ್ಕೃತಿಯ ಹಿನ್ನೆಲೆಯನ್ನು ವಿವರಿಸುವ ಅಧ್ಯಯನಗ್ರಂಥ.|A cultural study by S. B. Joshi.
ಕರ್ನಾಟಕ ಸಂಸ್ಕೃತಿ ಸಮೀಕ್ಷೆ|ಹೆಚ್. ತಿಪ್ಪೇರುದ್ರಸ್ವಾಮಿ|ಕರ್ನಾಟಕದ ಸಂಸ್ಕೃತಿಯ ಅಧ್ಯಯನ.|Survey of Karnataka culture.
ಕಥನ ಭಾರತಿ|ಟಿ. ಪಿ. ಅಶೋಕ|ಸಾಹಿತ್ಯ ವಿಮರ್ಶೆ.|A work of literary criticism.
ಕತ್ತಿಯಂಚಿನ ದಾರಿ|ರಹಮತ್ ತರೀಕೆರೆ|ವಿಮರ್ಶಾ ಕೃತಿ.|Criticism by Rahamath Tarikere.
ನುಡಿಗಳ ಅಳಿವು|ಕೆ. ವಿ. ನಾರಾಯಣ|ಭಾಷೆಗಳ ಅಳಿವು ಮತ್ತು ಸಂರಕ್ಷಣೆಯನ್ನು ಚರ್ಚಿಸುವ ಕೃತಿ; ಅಕಾಡೆಮಿಯ 2024ರ ಪ್ರಶಸ್ತಿ ಪಟ್ಟಿಯಲ್ಲಿ ಸಾಹಿತ್ಯ ವಿಮರ್ಶೆ ಎಂದು ವರ್ಗೀಕರಿಸಲಾಗಿದೆ.|A study of language loss and preservation, classified as literary criticism in the 2024 Sahitya Akademi register.
ಮಹಾಭಾರತ ಅನುಸಂಧಾನದ ಭಾರತಯಾತ್ರೆ|ಲಕ್ಷ್ಮೀಶ ತೋಳ್ಪಾಡಿ|ಮಹಾಭಾರತವನ್ನು ಆಧರಿಸಿದ ಪ್ರಬಂಧಗಳು; ಜೈಮಿನಿ ಭಾರತವನ್ನು ರಚಿಸಿದ ಲಕ್ಷ್ಮೀಶ ಬೇರೆ.|Essays on the Mahabharata; not the medieval poet Lakshmisha.
`)
 ]
};
