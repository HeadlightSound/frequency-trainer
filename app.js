'use strict';
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)];
const configs={play:['PLAY','Explore the spectrum.','Move the EQ point up or down to hear a boost or cut, and learn the words engineers use to describe each region.'],harmonic:['HARMONIC LEARN','Identify the partial.','Use the locked fundamental as a reference, then identify the mystery frequency.'],graphic:['GRAPHIC LEARN','Match the sound.','Listen to the mystery sound, then recreate its frequency or EQ shape.'],learn:['LEARN','Memorize the frequency.','Recognize recurring frequency landmarks. Listen, answer, and build your vocabulary.'],practice:['PRACTICE EQ','Match the mystery boost.','Listen to the mystery EQ, audition the references below, then tap a frequency to answer.'],practiceTone:['PRACTICE TONE','Match the mystery tone.','Listen to the mystery tone, audition the references below, then tap a frequency to answer.'],boost:['EQ TEST','Test your EQ recognition.','Identify the boosted frequency against the clock.'],tone:['TONE TEST','Test your tone recognition.','Identify the fundamental frequency against the clock.']};
const devices={phone:{name:'Phone speakers',range:[250,8000]},large:{name:'Large speakers / monitors',range:[50,16000]},headphones:{name:'Headphones',range:[31.5,16000]}};
let device=null;
const difficultyByMode={practice:0,practiceTone:0,boost:1,tone:1,learn:0,graphic:0,harmonic:0,play:0},gainByMode={practice:12,practiceTone:9,boost:9,tone:9,learn:12,graphic:12,harmonic:12,play:12};
const MUSIC_LIBRARY=[{"title":"Ether Pills","url":"audio/ether-pills.mp3"},{"title":"BitCoin Pills","url":"audio/bitcoin-pills.mp3"},{"title":"Happy Pills","url":"audio/happy-pills.mp3"},{"title":"Melancholy Piano Melody","author":"SamRodeghier","source":"https://freesound.org/people/SamRodeghier/sounds/496113/","license":"CC0","url":"https://cdn.freesound.org/previews/496/496113_3402804-hq.mp3"},{"title":"2020-06-11","author":"Doctor_Dreamchip","source":"https://freesound.org/people/Doctor_Dreamchip/sounds/522945/","license":"CC0","url":"https://cdn.freesound.org/previews/522/522945_8462944-hq.mp3"},{"title":"Mystery Loop #1","author":"danlucaz","source":"https://freesound.org/people/danlucaz/sounds/499594/","license":"CC0","url":"https://cdn.freesound.org/previews/499/499594_9996727-hq.mp3"},{"title":"Electronic music loop M1","author":"frankum","source":"https://freesound.org/people/frankum/sounds/333795/","license":"CC0","url":"https://cdn.freesound.org/previews/333/333795_2305278-hq.mp3"},{"title":"Disco Loop","author":"sound.variant","source":"https://freesound.org/people/sound.variant/sounds/511370/","license":"CC0","url":"https://cdn.freesound.org/previews/511/511370_5455544-hq.mp3"},{"title":"s piano loop 2","author":"arseniiv","source":"https://freesound.org/people/arseniiv/sounds/259947/","license":"CC0","url":"https://cdn.freesound.org/previews/259/259947_1951924-hq.mp3"},{"title":"vox and bells . Electronic loop","author":"frankum","source":"https://freesound.org/people/frankum/sounds/277448/","license":"CC0","url":"https://cdn.freesound.org/previews/277/277448_2305278-hq.mp3"},{"title":"Drum & Bass Drums @173bpm","author":"Skailor978","source":"https://freesound.org/people/Skailor978/sounds/262487/","license":"CC0","url":"https://cdn.freesound.org/previews/262/262487_2970128-hq.mp3"},{"title":"10 Seconds Loop #3","author":"danlucaz","source":"https://freesound.org/people/danlucaz/sounds/500020/","license":"CC0","url":"https://cdn.freesound.org/previews/500/500020_9996727-hq.mp3"},{"title":"Loud Bass 01","author":"frankum","source":"https://freesound.org/people/frankum/sounds/371609/","license":"CC0","url":"https://cdn.freesound.org/previews/371/371609_2305278-hq.mp3"},{"title":"Short beat that loops nicely","author":"SomeOrdinaryDude","source":"https://freesound.org/people/SomeOrdinaryDude/sounds/584349/","license":"CC0","url":"https://cdn.freesound.org/previews/584/584349_12373286-hq.mp3"},{"title":"Upbeat loop","author":"mistermender","source":"https://freesound.org/people/mistermender/sounds/512340/","license":"CC0","url":"https://cdn.freesound.org/previews/512/512340_5332360-hq.mp3"},{"title":"Tenor Saxophone Noodling","author":"Hockinfinger","source":"https://freesound.org/people/Hockinfinger/sounds/388055/","license":"CC0","url":"https://cdn.freesound.org/previews/388/388055_5233408-hq.mp3"},{"title":"SlapBass_GrooveLo0p_C#m_3","author":"GRD-music-","source":"https://freesound.org/people/GRD-music-/sounds/413890/","license":"CC0","url":"https://cdn.freesound.org/previews/413/413890_8070456-hq.mp3"},{"title":"2019-11-29 2","author":"Doctor_Dreamchip","source":"https://freesound.org/people/Doctor_Dreamchip/sounds/495682/","license":"CC0","url":"https://cdn.freesound.org/previews/495/495682_8462944-hq.mp3"},{"title":"Saxophone 2 - Tenor (unprocessed)","author":"nowherestudios","source":"https://freesound.org/people/nowherestudios/sounds/447951/","license":"CC0","url":"https://cdn.freesound.org/previews/447/447951_4716066-hq.mp3"},{"title":"experimental electronic beat","author":"xpansive","source":"https://freesound.org/people/xpansive/sounds/244974/","license":"CC0","url":"https://cdn.freesound.org/previews/244/244974_3977889-hq.mp3"},{"title":"2020-03-30 XD250 Bass","author":"Doctor_Dreamchip","source":"https://freesound.org/people/Doctor_Dreamchip/sounds/512311/","license":"CC0","url":"https://cdn.freesound.org/previews/512/512311_8462944-hq.mp3"},{"title":"2020-01-04","author":"Doctor_Dreamchip","source":"https://freesound.org/people/Doctor_Dreamchip/sounds/501137/","license":"CC0","url":"https://cdn.freesound.org/previews/501/501137_8462944-hq.mp3"},{"title":"done soone","author":"ADnova","source":"https://freesound.org/people/ADnova/sounds/486701/","license":"CC0","url":"https://cdn.freesound.org/previews/486/486701_3283808-hq.mp3"},{"title":"Saxophone 1 - Tenor (unprocessed)","author":"nowherestudios","source":"https://freesound.org/people/nowherestudios/sounds/447842/","license":"CC0","url":"https://cdn.freesound.org/previews/447/447842_4716066-hq.mp3"},{"title":"Piano [timestretched and glitched] [F minor]","author":"deadrobotmusic","source":"https://freesound.org/people/deadrobotmusic/sounds/555463/","license":"CC0","url":"https://cdn.freesound.org/previews/555/555463_11532701-hq.mp3"},{"title":"Tropicorp Advertisement","author":"code_box","source":"https://freesound.org/people/code_box/sounds/561190/","license":"CC0","url":"https://cdn.freesound.org/previews/561/561190_10962806-hq.mp3"},{"title":"Bass sample from Fate [128bpm]","author":"deadrobotmusic","source":"https://freesound.org/people/deadrobotmusic/sounds/570845/","license":"CC0","url":"https://cdn.freesound.org/previews/570/570845_11532701-hq.mp3"},{"title":"EPIC Metal","author":"furbyguy","source":"https://freesound.org/people/furbyguy/sounds/331875/","license":"CC0","url":"https://cdn.freesound.org/previews/331/331875_5829171-hq.mp3"},{"title":"Reggae Whistle With Me","author":"jackslay","source":"https://freesound.org/people/jackslay/sounds/398020/","license":"CC0","url":"https://cdn.freesound.org/previews/398/398020_7045270-hq.mp3"},{"title":"Checking the files and looking for evidence while they don't come back!","author":"fmceretta","source":"https://freesound.org/people/fmceretta/sounds/426703/","license":"CC0","url":"https://cdn.freesound.org/previews/426/426703_6152820-hq.mp3"},{"title":"Crazy rhythm loop 120 BPM 004","author":"AudioPapkin","source":"https://freesound.org/people/AudioPapkin/sounds/432120/","license":"CC0","url":"https://cdn.freesound.org/previews/432/432120_8698658-hq.mp3"},{"title":"Sci-Fi Theme","author":"Infinita08","source":"https://freesound.org/people/Infinita08/sounds/458368/","license":"CC0","url":"https://cdn.freesound.org/previews/458/458368_7818039-hq.mp3"},{"title":"soundtracksong","author":"nuria1512","source":"https://freesound.org/people/nuria1512/sounds/492446/","license":"CC0","url":"https://cdn.freesound.org/previews/492/492446_7816008-hq.mp3"},{"title":"Synthwave","author":"Wax_vibe","source":"https://freesound.org/people/Wax_vibe/sounds/550337/","license":"CC0","url":"https://cdn.freesound.org/previews/550/550337_12197619-hq.mp3"},{"title":"Disco funk loops 001 remix 1 long loop with drums 120 bpm","author":"josefpres","source":"https://freesound.org/people/josefpres/sounds/567959/","license":"CC0","url":"https://cdn.freesound.org/previews/567/567959_5674468-hq.mp3"},{"title":"Free Commercial Song","author":"Seth_Makes_Sounds","source":"https://freesound.org/people/Seth_Makes_Sounds/sounds/660452/","license":"CC0","url":"https://cdn.freesound.org/previews/660/660452_13228046-hq.mp3"},{"title":"No Masters Loop","author":"StygalAlexander","source":"https://freesound.org/people/StygalAlexander/sounds/678005/","license":"CC0","url":"https://cdn.freesound.org/previews/678/678005_12531504-hq.mp3"},{"title":"FUNK IT","author":"MadGravityStudio","source":"https://freesound.org/people/MadGravityStudio/sounds/717168/","license":"CC0","url":"https://cdn.freesound.org/previews/717/717168_11042058-hq.mp3"},{"title":"jazzy music loop","author":"jjwoosh","source":"https://freesound.org/people/jjwoosh/sounds/748238/","license":"CC0","url":"https://cdn.freesound.org/previews/748/748238_15741152-hq.mp3"},{"title":"Moody synths with piano","author":"freezound5","source":"https://freesound.org/people/freezound5/sounds/754465/","license":"CC0","url":"https://cdn.freesound.org/previews/754/754465_2505277-hq.mp3"},{"title":"Funkalicious","author":"TeffyD1","source":"https://freesound.org/people/TeffyD1/sounds/759114/","license":"CC0","url":"https://cdn.freesound.org/previews/759/759114_14731481-hq.mp3"},{"title":"Calm Background Music","author":"MrCatfishing","source":"https://freesound.org/people/MrCatfishing/sounds/788347/","license":"CC0","url":"https://cdn.freesound.org/previews/788/788347_16890479-hq.mp3"},{"title":"2.19.2026 - 2 guitars, fingerstyle, smooth riff","author":"RhysTemple54","source":"https://freesound.org/people/RhysTemple54/sounds/845843/","license":"CC0","url":"https://cdn.freesound.org/previews/845/845843_18420517-hq.mp3"},{"title":"Give it LOOP BASS & DRUMS 90 BPM.wav","author":"johntrap","source":"https://freesound.org/people/johntrap/sounds/614195/","license":"CC0","url":"https://cdn.freesound.org/previews/614/614195_11653850-hq.mp3","fallback":"https://cdn.freesound.org/previews/614/614195_11653850-lq.mp3"},{"title":"Bgm Blues Guitar Loop","author":"Ncone","source":"https://freesound.org/people/Ncone/sounds/721148/","license":"CC0","url":"https://cdn.freesound.org/previews/721/721148_14716160-hq.mp3","fallback":"https://cdn.freesound.org/previews/721/721148_14716160-lq.mp3"},{"title":"Flute Beat by CVLTIV8R 93bpm 9.wav","author":"CVLTIV8R","source":"https://freesound.org/people/CVLTIV8R/sounds/788192/","license":"CC0","url":"https://cdn.freesound.org/previews/788/788192_2520418-hq.mp3","fallback":"https://cdn.freesound.org/previews/788/788192_2520418-lq.mp3"},{"title":"Ringy loop 01.wav","author":"Nate_the_late","source":"https://freesound.org/people/Nate_the_late/sounds/612957/","license":"CC0","url":"https://cdn.freesound.org/previews/612/612957_13587037-hq.mp3","fallback":"https://cdn.freesound.org/previews/612/612957_13587037-lq.mp3"},{"title":"Whiskey Thoughts | Trap Instrumental","author":"kontraamusic","source":"https://freesound.org/people/kontraamusic/sounds/790949/","license":"CC0","url":"https://cdn.freesound.org/previews/790/790949_15193016-hq.mp3","fallback":"https://cdn.freesound.org/previews/790/790949_15193016-lq.mp3"},{"title":"Music loop NA guitar jaguar flanger deesser 69 bpm","author":"josefpres","source":"https://freesound.org/people/josefpres/sounds/784188/","license":"CC0","url":"https://cdn.freesound.org/previews/784/784188_5674468-hq.mp3","fallback":"https://cdn.freesound.org/previews/784/784188_5674468-lq.mp3"},{"title":"FunkBass_GrooveLo0p_Gm_7","author":"GRD-music-","source":"https://freesound.org/people/GRD-music-/sounds/413899/","license":"CC0","url":"https://cdn.freesound.org/previews/413/413899_8070456-hq.mp3","fallback":"https://cdn.freesound.org/previews/413/413899_8070456-lq.mp3"},{"title":"Hip-Hop Loop {Moving On}","author":"PaynesBeats","source":"https://freesound.org/people/PaynesBeats/sounds/268766/","license":"CC0","url":"https://cdn.freesound.org/previews/268/268766_4485719-hq.mp3","fallback":"https://cdn.freesound.org/previews/268/268766_4485719-lq.mp3"},{"title":"8-bit Brisk Music Loop.wav","author":"EVRetro","source":"https://freesound.org/people/EVRetro/sounds/583613/","license":"CC0","url":"https://cdn.freesound.org/previews/583/583613_6299573-hq.mp3","fallback":"https://cdn.freesound.org/previews/583/583613_6299573-lq.mp3"},{"title":"Elastic Metallic Drum Groove Loop at 120bpm","author":"bassimat","source":"https://freesound.org/people/bassimat/sounds/853586/","license":"CC0","url":"https://cdn.freesound.org/previews/853/853586_15636277-hq.mp3","fallback":"https://cdn.freesound.org/previews/853/853586_15636277-lq.mp3"},{"title":"Epic Orchestral Intro Music","author":"dominictreis","source":"https://freesound.org/people/dominictreis/sounds/725162/","license":"CC0","url":"https://cdn.freesound.org/previews/725/725162_5058825-hq.mp3","fallback":"https://cdn.freesound.org/previews/725/725162_5058825-lq.mp3"},{"title":"Dusty rhodes neo soul loop 75bpm.aif","author":"modcam.music","source":"https://freesound.org/people/modcam.music/sounds/676586/","license":"CC0","url":"https://cdn.freesound.org/previews/676/676586_1601576-hq.mp3","fallback":"https://cdn.freesound.org/previews/676/676586_1601576-lq.mp3"},{"title":"Electronic Minute No 342 - Modular Freetime.wav","author":"gis_sweden","source":"https://freesound.org/people/gis_sweden/sounds/518095/","license":"CC0","url":"https://cdn.freesound.org/previews/518/518095_1391542-hq.mp3","fallback":"https://cdn.freesound.org/previews/518/518095_1391542-lq.mp3"},{"title":"Sequence - 8 bit music loop","author":"michorvath","source":"https://freesound.org/people/michorvath/sounds/412343/","license":"CC0","url":"https://cdn.freesound.org/previews/412/412343_3094998-hq.mp3","fallback":"https://cdn.freesound.org/previews/412/412343_3094998-lq.mp3"},{"title":"Trap-Beat-01.mp3","author":"Cloud-10","source":"https://freesound.org/people/Cloud-10/sounds/591687/","license":"CC0","url":"https://cdn.freesound.org/previews/591/591687_10403690-hq.mp3","fallback":"https://cdn.freesound.org/previews/591/591687_10403690-lq.mp3"},{"title":"Quiet Night.wav","author":"GaryRea","source":"https://freesound.org/people/GaryRea/sounds/730752/","license":"CC0","url":"https://cdn.freesound.org/previews/730/730752_15861949-hq.mp3","fallback":"https://cdn.freesound.org/previews/730/730752_15861949-lq.mp3"},{"title":"Easy Hip-Hop Beat + Bass","author":"Teacoma","source":"https://freesound.org/people/Teacoma/sounds/435872/","license":"CC0","url":"https://cdn.freesound.org/previews/435/435872_3356610-hq.mp3","fallback":"https://cdn.freesound.org/previews/435/435872_3356610-lq.mp3"},{"title":"Acoustic Drum Beat.mp3","author":"bastardwrio","source":"https://freesound.org/people/bastardwrio/sounds/365213/","license":"CC0","url":"https://cdn.freesound.org/previews/365/365213_5209870-hq.mp3","fallback":"https://cdn.freesound.org/previews/365/365213_5209870-lq.mp3"},{"title":"String Orchestra Loop / Cinematic Movie Soundtrack","author":"DanJFilms","source":"https://freesound.org/people/DanJFilms/sounds/777663/","license":"CC0","url":"https://cdn.freesound.org/previews/777/777663_11030713-hq.mp3","fallback":"https://cdn.freesound.org/previews/777/777663_11030713-lq.mp3"},{"title":"Scat-05 (fast happy)","author":"unfa","source":"https://freesound.org/people/unfa/sounds/184280/","license":"CC0","url":"https://cdn.freesound.org/previews/184/184280_1038806-hq.mp3","fallback":"https://cdn.freesound.org/previews/184/184280_1038806-lq.mp3"},{"title":"bright.wav","author":"CyberMad","source":"https://freesound.org/people/CyberMad/sounds/584100/","license":"CC0","url":"https://cdn.freesound.org/previews/584/584100_5917854-hq.mp3","fallback":"https://cdn.freesound.org/previews/584/584100_5917854-lq.mp3"},{"title":"cosmic trip - 100 bpm","author":"solarpsychedelic","source":"https://freesound.org/people/solarpsychedelic/sounds/854513/","license":"CC0","url":"https://cdn.freesound.org/previews/854/854513_8645255-hq.mp3","fallback":"https://cdn.freesound.org/previews/854/854513_8645255-lq.mp3"},{"title":"SMOOTH VIBE MUSIC LOOP ALTERNATE.wav","author":"saintsamael","source":"https://freesound.org/people/saintsamael/sounds/540663/","license":"CC0","url":"https://cdn.freesound.org/previews/540/540663_6813481-hq.mp3","fallback":"https://cdn.freesound.org/previews/540/540663_6813481-lq.mp3"},{"title":"2023-12-26 - 368 - 144 bpm - groove-y rock-y funk-y","author":"hardcore scm","source":"https://freesound.org/people/hardcore%20scm/sounds/729987/","license":"CC0","url":"https://cdn.freesound.org/previews/729/729987_1882330-hq.mp3","fallback":"https://cdn.freesound.org/previews/729/729987_1882330-lq.mp3"},{"title":"Lofi Organ Loop 88 BPM.wav","author":"holizna","source":"https://freesound.org/people/holizna/sounds/629165/","license":"CC0","url":"https://cdn.freesound.org/previews/629/629165_12574855-hq.mp3","fallback":"https://cdn.freesound.org/previews/629/629165_12574855-lq.mp3"},{"title":"hip hop beat 9.wav","author":"arnasarnas","source":"https://freesound.org/people/arnasarnas/sounds/467521/","license":"CC0","url":"https://cdn.freesound.org/previews/467/467521_4818682-hq.mp3","fallback":"https://cdn.freesound.org/previews/467/467521_4818682-lq.mp3"},{"title":"Uptempo Rock Drum Groove Upbeat 160 BpM","author":"lennartgreen","source":"https://freesound.org/people/lennartgreen/sounds/860527/","license":"CC0","url":"https://cdn.freesound.org/previews/860/860527_3661618-hq.mp3","fallback":"https://cdn.freesound.org/previews/860/860527_3661618-lq.mp3"},{"title":"Orchestal music game","author":"gattoangus","source":"https://freesound.org/people/gattoangus/sounds/255768/","license":"CC0","url":"https://cdn.freesound.org/previews/255/255768_3368369-hq.mp3","fallback":"https://cdn.freesound.org/previews/255/255768_3368369-lq.mp3"},{"title":"Progressive House Track Music.mp3","author":"Vannipat","source":"https://freesound.org/people/Vannipat/sounds/705619/","license":"CC0","url":"https://cdn.freesound.org/previews/705/705619_5232403-hq.mp3","fallback":"https://cdn.freesound.org/previews/705/705619_5232403-lq.mp3"},{"title":"Funk guitar sounds","author":"Destructo20","source":"https://freesound.org/people/Destructo20/sounds/669643/","license":"CC0","url":"https://cdn.freesound.org/previews/669/669643_13444791-hq.mp3","fallback":"https://cdn.freesound.org/previews/669/669643_13444791-lq.mp3"},{"title":"95-BeatMachine.wav","author":"AKUSTIKA","source":"https://freesound.org/people/AKUSTIKA/sounds/514014/","license":"CC0","url":"https://cdn.freesound.org/previews/514/514014_919187-hq.mp3","fallback":"https://cdn.freesound.org/previews/514/514014_919187-lq.mp3"},{"title":"Royal Morning","author":"Alayan","source":"https://freesound.org/people/Alayan/sounds/733686/","license":"CC0","url":"https://cdn.freesound.org/previews/733/733686_7316796-hq.mp3","fallback":"https://cdn.freesound.org/previews/733/733686_7316796-lq.mp3"},{"title":"Selection MENU","author":"neko_4444","source":"https://freesound.org/people/neko_4444/sounds/744187/","license":"CC0","url":"https://cdn.freesound.org/previews/744/744187_16072460-hq.mp3","fallback":"https://cdn.freesound.org/previews/744/744187_16072460-lq.mp3"},{"title":"Quiet Night","author":"ZhuFengQue","source":"https://freesound.org/people/ZhuFengQue/sounds/795418/","license":"CC0","url":"https://cdn.freesound.org/previews/795/795418_16858419-hq.mp3","fallback":"https://cdn.freesound.org/previews/795/795418_16858419-lq.mp3"},{"title":"jBass E funky groove.wav","author":"itinerantmonk108","source":"https://freesound.org/people/itinerantmonk108/sounds/553044/","license":"CC0","url":"https://cdn.freesound.org/previews/553/553044_2397507-hq.mp3","fallback":"https://cdn.freesound.org/previews/553/553044_2397507-lq.mp3"},{"title":"waves","author":"dearydanmusic","source":"https://freesound.org/people/dearydanmusic/sounds/679115/","license":"CC0","url":"https://cdn.freesound.org/previews/679/679115_13537647-hq.mp3","fallback":"https://cdn.freesound.org/previews/679/679115_13537647-lq.mp3"},{"title":"PEEK A BOO_LOOP GROOVE.wav","author":"HUMANOISEMAKER","source":"https://freesound.org/people/HUMANOISEMAKER/sounds/551455/","license":"CC0","url":"https://cdn.freesound.org/previews/551/551455_2259717-hq.mp3","fallback":"https://cdn.freesound.org/previews/551/551455_2259717-lq.mp3"},{"title":"STACC CHOIR IN C.wav","author":"GOLDTHIS","source":"https://freesound.org/people/GOLDTHIS/sounds/685297/","license":"CC0","url":"https://cdn.freesound.org/previews/685/685297_10022851-hq.mp3","fallback":"https://cdn.freesound.org/previews/685/685297_10022851-lq.mp3"},{"title":"Shimmer.aif","author":"OSFX","source":"https://freesound.org/people/OSFX/sounds/527724/","license":"CC0","url":"https://cdn.freesound.org/previews/527/527724_7583126-hq.mp3","fallback":"https://cdn.freesound.org/previews/527/527724_7583126-lq.mp3"},{"title":"Hip Hop Drum loop 91 bpm","author":"blainksaint","source":"https://freesound.org/people/blainksaint/sounds/738074/","license":"CC0","url":"https://cdn.freesound.org/previews/738/738074_4582995-hq.mp3","fallback":"https://cdn.freesound.org/previews/738/738074_4582995-lq.mp3"},{"title":"Techno Drum Loop 1.wav","author":"Solar01","source":"https://freesound.org/people/Solar01/sounds/664312/","license":"CC0","url":"https://cdn.freesound.org/previews/664/664312_14490715-hq.mp3","fallback":"https://cdn.freesound.org/previews/664/664312_14490715-lq.mp3"},{"title":"808 drums.mp3","author":"D0tDashDialUp","source":"https://freesound.org/people/D0tDashDialUp/sounds/627764/","license":"CC0","url":"https://cdn.freesound.org/previews/627/627764_13140709-hq.mp3","fallback":"https://cdn.freesound.org/previews/627/627764_13140709-lq.mp3"},{"title":"drumloop7.wav","author":"schafferdavid","source":"https://freesound.org/people/schafferdavid/sounds/211477/","license":"CC0","url":"https://cdn.freesound.org/previews/211/211477_98337-hq.mp3","fallback":"https://cdn.freesound.org/previews/211/211477_98337-lq.mp3"},{"title":"Farewell | Hip-Hop [BPM-142]","author":"AudioWay","source":"https://freesound.org/people/AudioWay/sounds/838789/","license":"CC0","url":"https://cdn.freesound.org/previews/838/838789_9565159-hq.mp3","fallback":"https://cdn.freesound.org/previews/838/838789_9565159-lq.mp3"},{"title":"discobeat 81bpm","author":"MieliTietty","source":"https://freesound.org/people/MieliTietty/sounds/731651/","license":"CC0","url":"https://cdn.freesound.org/previews/731/731651_10486071-hq.mp3","fallback":"https://cdn.freesound.org/previews/731/731651_10486071-lq.mp3"},{"title":"Loop drums Hip Hop  dark  extended underground","author":"S0LKER","source":"https://freesound.org/people/S0LKER/sounds/870124/","license":"CC0","url":"https://cdn.freesound.org/previews/870/870124_15796935-hq.mp3","fallback":"https://cdn.freesound.org/previews/870/870124_15796935-lq.mp3"},{"title":"flammes drum groove & fill_master processed_48_24.wav","author":"Fedor_Ogon","source":"https://freesound.org/people/Fedor_Ogon/sounds/663322/","license":"CC0","url":"https://cdn.freesound.org/previews/663/663322_8111269-hq.mp3","fallback":"https://cdn.freesound.org/previews/663/663322_8111269-lq.mp3"},{"title":"Normal Melody 2","author":"MirMaximus","source":"https://freesound.org/people/MirMaximus/sounds/865576/","license":"CC0","url":"https://cdn.freesound.org/previews/865/865576_19091374-hq.mp3","fallback":"https://cdn.freesound.org/previews/865/865576_19091374-lq.mp3"},{"title":"Funny Loop","author":"mvrasseli","source":"https://freesound.org/people/mvrasseli/sounds/522157/","license":"CC0","url":"https://cdn.freesound.org/previews/522/522157_527080-hq.mp3","fallback":"https://cdn.freesound.org/previews/522/522157_527080-lq.mp3"},{"title":"Rock_BassLine_Fm","author":"GRD-music-","source":"https://freesound.org/people/GRD-music-/sounds/413363/","license":"CC0","url":"https://cdn.freesound.org/previews/413/413363_8070456-hq.mp3","fallback":"https://cdn.freesound.org/previews/413/413363_8070456-lq.mp3"},{"title":"little jazz bird - 120 bpm","author":"solarpsychedelic","source":"https://freesound.org/people/solarpsychedelic/sounds/840979/","license":"CC0","url":"https://cdn.freesound.org/previews/840/840979_8645255-hq.mp3","fallback":"https://cdn.freesound.org/previews/840/840979_8645255-lq.mp3"},{"title":"72bpm subby bass beat loop with hand drums.wav","author":"CVLTIV8R","source":"https://freesound.org/people/CVLTIV8R/sounds/800881/","license":"CC0","url":"https://cdn.freesound.org/previews/800/800881_2520418-hq.mp3","fallback":"https://cdn.freesound.org/previews/800/800881_2520418-lq.mp3"},{"title":"forest theme orchestral loop","author":"Ehved","source":"https://freesound.org/people/Ehved/sounds/727920/","license":"CC0","url":"https://cdn.freesound.org/previews/727/727920_12708796-hq.mp3","fallback":"https://cdn.freesound.org/previews/727/727920_12708796-lq.mp3"},{"title":"Something Pure","author":"Seth_Makes_Sounds","source":"https://freesound.org/people/Seth_Makes_Sounds/sounds/653487/","license":"CC0","url":"https://cdn.freesound.org/previews/653/653487_13228046-hq.mp3","fallback":"https://cdn.freesound.org/previews/653/653487_13228046-lq.mp3"},{"title":"Scary SX loop 260720 T90.wav","author":"johntrap","source":"https://freesound.org/people/johntrap/sounds/528899/","license":"CC0","url":"https://cdn.freesound.org/previews/528/528899_11653850-hq.mp3","fallback":"https://cdn.freesound.org/previews/528/528899_11653850-lq.mp3"},{"title":"Orchestra Loop","author":"Ncone","source":"https://freesound.org/people/Ncone/sounds/755107/","license":"CC0","url":"https://cdn.freesound.org/previews/755/755107_14716160-hq.mp3","fallback":"https://cdn.freesound.org/previews/755/755107_14716160-lq.mp3"},{"title":"Modular Synth Drone - Two Sides","author":"gis_sweden","source":"https://freesound.org/people/gis_sweden/sounds/816929/","license":"CC0","url":"https://cdn.freesound.org/previews/816/816929_1391542-hq.mp3","fallback":"https://cdn.freesound.org/previews/816/816929_1391542-lq.mp3"},{"title":"Delay Soft Piano","author":"NecoKen1","source":"https://freesound.org/people/NecoKen1/sounds/626315/","license":"CC0","url":"https://cdn.freesound.org/previews/626/626315_13846448-hq.mp3","fallback":"https://cdn.freesound.org/previews/626/626315_13846448-lq.mp3"}];const libraryCache=new Map(),libraryPending=new Map(),libraryRaw=new Map(),libraryRawPending=new Map();let libraryWarmUrls=[],libraryWarmKey='',libraryWarmEpoch=0,libraryOpeningQueue=null,libraryOfflineContext=null,libraryDiskPromise=null,libraryDiskFillRunning=false,libraryMusicUsed=false,pendingPlay='';const LIBRARY_LOOKAHEAD=24,LIBRARY_DECODED_AHEAD=16,LIBRARY_DISK_NAME='frequency-trainer-audio-cache-v1';const libraryDiskKnown=new Set();const libraryDecks=Object.fromEntries(['play','training','learn'].map(key=>[key,{current:-1,remaining:[]}]));
let usedHints=new Set(),anchorUsed=false,learnKind='noise',learnNoise='pink',learnBag=[],learningProfiles={},learnProfile=null;
try{learningProfiles=JSON.parse(localStorage.getItem('frequency-trainer-learning-v1')||'{}')||{}}catch{}
let playShape={f:1000,g:0,q:.65},playSource='noise',playNoise='pink',playGeom=null;
let harmonicMidi=69,harmonicKind='tone',harmonicNoise='pink',harmonicBag=[],harmonicPrevious=[],harmonicPool=[],harmonicRefFreq=440,harmonicKey='',harmonicReady=true,harmonicSwipe=null,suppressWaveClick=false;
try{const saved=Number(localStorage.getItem('frequency-trainer-harmonic-root'));if(saved>=24&&saved<=96)harmonicMidi=saved}catch{}
let graphicMode='frequency',graphicAuditioned=false,graphicKind='eq',graphicBag=[],graphicHidden={f:1000,g:12,q:1.4},graphicGuess={f:1000,g:6,q:1.4},graphicGeometry=null;
let auditionFreq=null,toneType="sine";
const toneTypes=["sine","sawtooth","square"];
let mode='practice',round=0,target=1000,done=false,lastOptions=[],targetBins=[],rangeKey='',bounds=[31.5,16000],ctx,filter,out,sourceNode,resonator,resonanceGain,filteredGain,playing='',noise={},personalMusic=null,personalName='',personalLoad=0,audioToken=0,history=[],streak=0;
function isTestMode(){return mode==='tone'||mode==='boost'}
function isPracticeMode(){return mode==='practice'||mode==='practiceTone'||mode==='learn'}
function hasAuditionChoices(){return isPracticeMode()||mode==='harmonic'}
function isToneMode(){return mode==='tone'||mode==='practiceTone'||(mode==='learn'&&learnKind==='tone')||(mode==='graphic'&&graphicKind==='tone')||(mode==='harmonic'&&harmonicKind==='tone')}
try{history=JSON.parse(localStorage.getItem('frequency-trainer-results-v1')||'[]');if(!Array.isArray(history))history=[]}catch{history=[]}
for(let i=history.length-1;i>=0&&history[i].correct;i--)streak++;
const fmt=f=>f>=1000?(+(f/1000).toFixed(2))+'k':String(+f.toFixed(1));
const full=f=>f>=1000?(+(f/1000).toFixed(2))+' kHz':(+f.toFixed(1))+' Hz';
for(let i=0;i<90;i++){let el=document.createElement('i');el.style.setProperty('--h',(12+Math.abs(Math.sin(i*1.87)*Math.cos(i*.19))*75)+'%');el.style.setProperty('--d',(-i*.073)+'s');$('wave').append(el)}
function deviceRanges(){const [lo,hi]=devices[device||'headphones'].range;return {full:[lo,hi],low:[lo,Math.min(hi,Math.max(250,lo*2))],mid:[Math.max(lo,250),Math.min(hi,4000)],high:[Math.max(lo,2000),hi]}}
function refreshRanges(){const ranges=deviceRanges();for(const [key,range] of Object.entries(ranges)){const label={full:'Full device range',low:'Low',mid:'Mid',high:'High'}[key];$('range').querySelector('option[value="'+key+'"]').textContent=label+' · '+full(range[0])+'–'+full(range[1])}}
function selectedRange(){const ranges=deviceRanges();if($('range').value!=='custom')return ranges[$('range').value];let a=Math.max(20,Math.min(16000,Number($('min').value)||100)),b=Math.max(20,Math.min(20000,Number($('max').value)||8000));if(b<=a)b=Math.min(20000,a*1.5);return[a,b]}
function shuffle(values){const options=[...values];for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]]}return options}
// Random logarithmic coverage: every zone is visited in a shuffled order,
// but the exact frequency is newly drawn within each zone.
function roundFrequency(hz,lo,hi){
  const step=Math.min(hz>=1000?10:hz>=100?1:.1,10**Math.floor(Math.log10((hi-lo)/100)));
  const rounded=Math.round(hz/step)*step;
  return rounded>=lo&&rounded<=hi?+rounded.toPrecision(12):Math.min(hi,Math.max(lo,+hz.toPrecision(12)));
}
function chooseTarget(lo,hi){
 if(targeted&&mode===targeted.mode){const centers=targeted.centers.filter(f=>f>=lo&&f<=hi);if(centers.length){targeted.bag=targeted.bag.filter(f=>centers.includes(f));if(!targeted.bag.length)targeted.bag=shuffle(centers);const center=targeted.bag.shift(),a=Math.max(lo,center/Math.SQRT2),b=Math.min(hi,center*Math.SQRT2);return roundFrequency(a*(b/a)**Math.random(),lo,hi)}}
  const key=lo+':'+hi;
  if(key!==rangeKey||!targetBins.length){rangeKey=key;targetBins=shuffle(Array.from({length:8},(_,i)=>i))}
  const zone=targetBins.shift(),a=Math.log2(lo),b=Math.log2(hi),previous=target;
  let f;
  for(let i=0;i<12;i++){f=roundFrequency(2**(a+(b-a)*(zone+Math.random())/8),lo,hi);if(f!==previous)break}
  return f;
}
// ERB-rate adapted from Glasberg & Moore (1990).
// Widen the high-frequency intervals progressively between 2–8 kHz,
// informed by Moore & Ernst (2012). The extra weighting and difficulty
// multipliers are trainer design choices, not clinical thresholds.
function erbRate(f){return 21.4*Math.log10(1+.00437*f)}
const erb2k=erbRate(2000),erb8k=erbRate(8000),erbHighSpan=erb8k-erb2k;
function perceptual(f){
  const r=erbRate(f);
  if(r<=erb2k)return r;
  if(r<erb8k){const d=r-erb2k;return erb2k+d-.225*d*d/erbHighSpan}
  return erb2k+.775*erbHighSpan+.55*(r-erb8k)
}
function fromPerceptual(x){
  let r;
  if(x<=erb2k)r=x;
  else if(x<erb2k+.775*erbHighSpan){
    const d=x-erb2k;r=erb2k+(2*d)/(1+Math.sqrt(1-.9*d/erbHighSpan));
  }else r=erb8k+(x-erb2k-.775*erbHighSpan)/.55;
  return (10**(r/21.4)-1)/.00437
}
function fiveOptions(lo,hi,level){
  target=chooseTarget(lo,hi);
  const scale=perceptual,unscale=fromPerceptual;
  const a=scale(lo),b=scale(hi),t=scale(target);
  // Difficulty narrows the logarithmic window and the minimum interval,
  // rather than choosing from a fixed set of octave-related pitches.
  const width=Math.min(b-a,(isPracticeMode()?[22,13,7.5]:[17,10,5.5])[level]);
  const left=Math.max(a,Math.min(b-width,t-Math.random()*width)),right=left+width;
  const desired=(isPracticeMode()?[3.2,2,1.05]:[2.65,1.55,.72])[level];
  let options;
  for(let attempt=0;attempt<6;attempt++){
    const spacing=Math.min(desired,width/5)*Math.pow(.73,attempt);
    options=[target];
    for(let i=0;i<500&&options.length<5;i++){
      const f=roundFrequency(Math.min(hi,Math.max(lo,unscale(left+Math.random()*width))),lo,hi);
      if(options.every(g=>fmt(f)!==fmt(g)&&Math.abs(scale(f)-scale(g))>=spacing))options.push(f);
    }
    if(options.length===5)break;
  }
  // Very narrow custom ranges may require additional digits.
  if(options.length<5){
    options=[target];
    while(options.length<5){
      const f=Math.min(hi,Math.max(lo,unscale(left+Math.random()*width)));
      if(!options.includes(f))options.push(f)
    }
  }
  options.sort((x,y)=>x-y);
  lastOptions=options;
  return options;
}
const landmarkCatalog=[35,50,72,100,140,185,250,300,380,475,600,750,920,1150,1450,1800,2250,2800,3500,4200,5000,6200,7600,9200,11000,13000,15000,16000];
function buildVocabulary(lo,hi){
 let catalog=landmarkCatalog.filter(f=>f>=lo&&f<=hi);
 if(catalog.length<3)catalog=[lo,lo*(hi/lo)**.5,hi].map(f=>roundFrequency(f,lo,hi));
 const active=[],remaining=[...catalog];
 for(const position of [.15,.5,.85]){
   if(!remaining.length)break;
   const desired=lo*(hi/lo)**position;
   const nearest=remaining.reduce((a,b)=>Math.abs(Math.log(a/desired))<Math.abs(Math.log(b/desired))?a:b);
   active.push(nearest);remaining.splice(remaining.indexOf(nearest),1);
 }
 // Introduce landmarks that fill the widest gap in the existing vocabulary.
 while(remaining.length){
   const score=f=>Math.min(...active.map(g=>Math.abs(perceptual(f)-perceptual(g))));
   const next=remaining.reduce((a,b)=>score(a)>score(b)?a:b);active.push(next);remaining.splice(remaining.indexOf(next),1);
 }
 return active;
}
function saveLearning(){try{localStorage.setItem('frequency-trainer-learning-v1',JSON.stringify(learningProfiles))}catch{}}
function getLearningProfile(lo,hi){
 const key=(mode==='graphic'?'graphic:'+graphicMode+':':'')+(device||'headphones')+':'+lo+':'+hi;
 if(!learningProfiles[key]){const vocab=buildVocabulary(lo,hi);learningProfiles[key]={vocab,activeCount:Math.min(3,vocab.length),trial:0,items:{},last:null}}
 return learningProfiles[key];
}
function memoryItem(p,f){return p.items[f]??=( {stage:0,due:0,dueTime:0,attempts:0,correct:0} )}
function musicEnabled(){return $('musicToggle').checked&&($('learnMusicChoice').value==='personal'?!!personalMusic:MUSIC_LIBRARY.length>0)}
function drawLearnKind(){
 const available=musicEnabled()?['noise','tone','music']:['noise','tone'];
 if(!learnBag.length||learnBag.some(k=>!available.includes(k)))learnBag=shuffle(available);
 learnKind=learnBag.shift();learnNoise=shuffle(['pink','white'])[0];if(learnKind==='music'&&$('learnMusicChoice').value==='library')advanceLibrary('learn');
}
function learningOptions(lo,hi){
 const p=learnProfile=getLearningProfile(lo,hi),active=p.vocab.slice(0,p.activeCount);p.trial++;
 const eligible=active.filter(f=>f!==p.last),now=Date.now();
 const dueScore=f=>{const it=memoryItem(p,f);return (it.due<=p.trial||it.dueTime&&it.dueTime<=now?1000:0)+(3-Math.min(3,it.stage))*20-(it.due-p.trial)+Math.random()};
 target=(eligible.length?eligible:active).reduce((a,b)=>dueScore(a)>dueScore(b)?a:b);
 p.last=target;
 const others=shuffle(active.filter(f=>f!==target));
 const options=[target,...others.slice(0,4)].sort((a,b)=>a-b);
 if(mode==='learn')drawLearnKind();saveLearning();return options
}
function updateLearningProgress(){
 const box=$('learnProgress'),learning=mode==='learn'||mode==='graphic';box.hidden=!learning;$('learnMemorySection').hidden=!learning;if(!learning||!learnProfile)return;
 const p=learnProfile,mastered=p.vocab.slice(0,p.activeCount).filter(f=>memoryItem(p,f).stage>=3).length;
 box.textContent=mastered+' mastered · '+p.activeCount+' of '+p.vocab.length+' landmarks';
 const list=$('learnMemoryList');list.replaceChildren();for(const f of p.vocab.slice(0,p.activeCount).sort((a,b)=>a-b)){const it=memoryItem(p,f),row=document.createElement('div');row.className='memory-row';const label=document.createElement('span');label.textContent=full(f);const progress=document.createElement('progress');progress.max=3;progress.value=Math.min(3,it.stage);progress.setAttribute('aria-label','Memory strength for '+full(f));const status=document.createElement('span');status.textContent=it.stage>=3?'Mastered':it.stage+'/3';row.append(label,progress,status);list.append(row)}
}
function learnResult(correct,revealed){
 if((mode!=='learn'&&mode!=='graphic')||!learnProfile)return;
 const p=learnProfile,it=memoryItem(p,target),assisted=usedHints.size>0||anchorUsed||(mode==='graphic'&&graphicMode==='frequency'&&graphicAuditioned);
 it.attempts++;if(correct)it.correct++;
 if(correct&&!assisted&&!revealed){it.stage=Math.min(6,it.stage+1);it.due=p.trial+[0,2,5,10,20,40,80][it.stage];it.dueTime=Date.now()+[0,0,0,86400000,172800000,345600000,604800000][it.stage]}
 else if(correct&&!revealed){it.due=p.trial+2;it.dueTime=0}
 else{it.stage=Math.max(0,it.stage-1);it.due=p.trial+2;it.dueTime=0}
 if(p.activeCount<p.vocab.length&&p.vocab.slice(0,p.activeCount).every(f=>memoryItem(p,f).stage>=3))p.activeCount++;
 saveLearning();updateLearningProgress();
}
function activeSource(){if(mode==='play')return playSource==='music'?'music':playNoise;if(mode==='harmonic')return harmonicNoise;if(mode==='learn')return learnKind==='music'?'music':learnNoise;return $('source').value==='library'?'music':$('source').value}
// Separate shuffled decks prevent repeats within each catalog cycle.
// The first draw of a session has a 75% combined chance of selecting the three supplied recordings.
function openingLibraryQueue(){
 if(libraryOpeningQueue)return libraryOpeningQueue;
 const count=MUSIC_LIBRARY.length,queue=shuffle(Array.from({length:count},(_,i)=>i));
 if(count>3){
   const first=Math.random()<.75?Math.floor(Math.random()*3):3+Math.floor(Math.random()*(count-3));
   queue.splice(queue.indexOf(first),1);queue.unshift(first);
 }
 libraryOpeningQueue=queue.slice(0,LIBRARY_LOOKAHEAD);return libraryOpeningQueue;
}
function prepareLibraryDeck(section){
 const deck=libraryDecks[section],count=MUSIC_LIBRARY.length;if(!count)return deck;
 if(!deck.remaining.length){
   if(deck.current===-1){
     // All modes share the opening prewarmed choices. The rest of each
     // mode's deck is independently shuffled.
     const opening=openingLibraryQueue();deck.remaining=[...opening,...shuffle(Array.from({length:count},(_,i)=>i).filter(i=>!opening.includes(i)))];
   }else{
     deck.remaining=shuffle(Array.from({length:count},(_,i)=>i));
     if(count>1&&deck.remaining[0]===deck.current){const other=1+Math.floor(Math.random()*(count-1));[deck.remaining[0],deck.remaining[other]]=[deck.remaining[other],deck.remaining[0]]}
   }
 }
 return deck;
}
function advanceLibrary(section){
 const deck=prepareLibraryDeck(section);if(!deck.remaining.length)return null;
 // On later draws, prefer a ready passage from the already shuffled look-ahead.
 // The original weighted first draw is always retained.
 let i=0;if(deck.current>=0&&!libraryCache.has(MUSIC_LIBRARY[deck.remaining[0]].url)){const ready=deck.remaining.findIndex(id=>libraryCache.has(MUSIC_LIBRARY[id].url));if(ready>=0)i=ready;else{const raw=deck.remaining.findIndex(id=>libraryRaw.has(MUSIC_LIBRARY[id].url));if(raw>=0)i=raw;}}
 deck.current=deck.remaining.splice(i,1)[0];return MUSIC_LIBRARY[deck.current];
}
function librarySection(){
 if(isToneMode()||activeSource()!=='music')return null;
 if(mode==='play')return $('playMusicChoice').value==='library'?'play':null;
 if(mode==='learn')return $('learnMusicChoice').value==='library'?'learn':null;
 return $('source').value==='library'?'training':null;
}
function activeLibraryEntry(){const section=librarySection();if(!section)return null;const deck=libraryDecks[section];return deck.current<0?advanceLibrary(section):MUSIC_LIBRARY[deck.current]}
function activeMusic(){const entry=activeLibraryEntry();if(entry)return libraryCache.get(entry.url)||null;return personalMusic}
function seamlessLoop(input,audio=ctx,maxSeconds=Infinity){
 // Short excerpts of longer library passages keep a much larger decoded queue
 // ready on phones. Personal files and the supplied originals stay full-length.
 const count=Math.min(input.length,Math.floor(input.sampleRate*maxSeconds));
 const offset=input.length>count?Math.min(input.length-count,Math.floor(input.length*.12)):0;
 const fade=Math.min(Math.round(input.sampleRate*.030),Math.floor(count/4));if(fade<2)return input;
 const length=count-fade,result=audio.createBuffer(input.numberOfChannels,length,input.sampleRate);
 for(let channel=0;channel<input.numberOfChannels;channel++){const src=input.getChannelData(channel),dst=result.getChannelData(channel);dst.set(src.subarray(offset+fade,offset+count-fade),0);const start=length-fade;for(let i=0;i<fade;i++){const t=i/(fade-1),w=t*t*(3-2*t);dst[start+i]=src[offset+count-fade+i]*(1-w)+src[offset+i]*w}}
 return result;
}
// Keep a small decoded working set plus compressed data for any longer passages
// that do not fit in the decoded cache. Prefer the current and next queued files.
function trimLibraryCache(cache,sizeOf,maxBytes,maxEntries){
 const priority=url=>{const i=libraryWarmUrls.indexOf(url);return i<0?Infinity:i};
 let bytes=Array.from(cache.values()).reduce((sum,value)=>sum+sizeOf(value),0);
 while(cache.size>1&&(cache.size>maxEntries||bytes>maxBytes)){
   let victim;for(const url of cache.keys())if(victim===undefined||priority(url)>priority(victim))victim=url;
   bytes-=sizeOf(cache.get(victim));cache.delete(victim);
 }
}
function libraryDiskCache(){
 if(libraryDiskPromise)return libraryDiskPromise;
 libraryDiskPromise=(async()=>{try{if(!window.caches)return null;const cache=await window.caches.open(LIBRARY_DISK_NAME);for(const req of await cache.keys())libraryDiskKnown.add(req.url);return cache}catch{return null}})();return libraryDiskPromise;
}
function libraryAbsoluteUrl(entry){return new URL(entry.url,document.baseURI).href}
async function fetchLibraryBytes(entry,priority='high'){
 if(libraryRaw.has(entry.url)){const bytes=libraryRaw.get(entry.url);libraryRaw.delete(entry.url);libraryRaw.set(entry.url,bytes);return bytes}
 if(libraryRawPending.has(entry.url))return libraryRawPending.get(entry.url);
 const pending=(async()=>{
   const cache=await libraryDiskCache(),url=libraryAbsoluteUrl(entry);let bytes;
   if(cache){try{const cached=await cache.match(url);if(cached){bytes=await cached.arrayBuffer();libraryDiskKnown.add(url)}}catch{}}
   if(!bytes){
     let res;try{res=await fetch(entry.url,{priority});if(!res.ok)throw Error('Preview unavailable')}catch(error){if(!entry.fallback)throw error;res=await fetch(entry.fallback,{priority});if(!res.ok)throw Error('Unable to load the musical passage')}
     // Persist the original compressed preview only; personal uploads never enter this cache.
     let clone=null;if(cache){try{clone=res.clone()}catch{}}
     bytes=await res.arrayBuffer();
     if(clone)cache.put(url,clone).then(()=>libraryDiskKnown.add(url)).catch(()=>{});
   }
   libraryRaw.set(entry.url,bytes);trimLibraryCache(libraryRaw,b=>b.byteLength,64*1024*1024,32);return bytes
 })();
 libraryRawPending.set(entry.url,pending);try{return await pending}finally{libraryRawPending.delete(entry.url)}
}
async function loadLibraryEntry(entry,audio=ensureAudio()){
 if(libraryCache.has(entry.url)){const value=libraryCache.get(entry.url);libraryCache.delete(entry.url);libraryCache.set(entry.url,value);return value}
 if(libraryPending.has(entry.url)){try{return await libraryPending.get(entry.url)}catch(error){if(audio!==ctx)throw error;}}
 const pending=(async()=>{const bytes=await fetchLibraryBytes(entry);const decoded=seamlessLoop(await audio.decodeAudioData(bytes.slice(0)),audio,entry.license==='CC0'?24:Infinity);libraryCache.set(entry.url,decoded);trimLibraryCache(libraryCache,b=>b.length*b.numberOfChannels*4,160*1024*1024,20);return decoded})();
 libraryPending.set(entry.url,pending);try{return await pending}finally{libraryPending.delete(entry.url)}
}
function preloadMusicSection(){
 const current=librarySection();if(current)return current;
 if(mode==='learn'&&musicEnabled()&&$('learnMusicChoice').value==='library')return 'learn';
 if(mode==='graphic'&&$('source').value==='library'&&$('graphicType').value!=='tone')return 'training';
 return null;
}
function backgroundDecoder(){
 if(ctx)return ctx;
 if(libraryOfflineContext)return libraryOfflineContext;
 // Offline audio decoding does not require starting playback or unlocking a
 // live AudioContext. If unavailable, the compressed bytes still preload.
 const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
 if(Offline){try{libraryOfflineContext=new Offline(1,1,44100)}catch{}}
 return libraryOfflineContext;
}
async function warmLibraryEntry(entry,priority='low'){
 if(libraryCache.has(entry.url))return;
 await fetchLibraryBytes(entry,priority);
 const audio=backgroundDecoder();if(audio)await loadLibraryEntry(entry,audio);
}
async function fillLibraryDisk(){
 // Once music is actually selected, finish persisting the current approved
 // catalog at low priority. Respect data-saver and slow mobile connections.
 if(libraryDiskFillRunning||!libraryMusicUsed||document.hidden)return;
 const connection=navigator.connection;if(connection?.saveData||/^(slow-)?2g$/.test(connection?.effectiveType||''))return;
 const cache=await libraryDiskCache();if(!cache||libraryDiskFillRunning||document.hidden)return;
 libraryDiskFillRunning=true;
 try{for(const entry of MUSIC_LIBRARY){if(document.hidden)break;const url=libraryAbsoluteUrl(entry);if(libraryDiskKnown.has(url))continue;try{await fetchLibraryBytes(entry,'low')}catch{}}
 }finally{libraryDiskFillRunning=false}
}
function scheduleLibraryPreload(){
 const section=preloadMusicSection(),active=librarySection()===section&&!!section;if(section)libraryMusicUsed=true;
 if(document.hidden){libraryWarmKey='';libraryWarmUrls=[];libraryWarmEpoch++;return}
 if(!section&&libraryWarmKey)return;
 const deck=section?prepareLibraryDeck(section):null;
 const indices=deck?(active&&deck.current>=0?[deck.current,...deck.remaining.slice(0,LIBRARY_LOOKAHEAD-1)]:deck.remaining.slice(0,LIBRARY_LOOKAHEAD)):openingLibraryQueue();
 const entries=indices.map(i=>MUSIC_LIBRARY[i]).filter(Boolean),key=(section||'opening')+':'+indices.join(',');
 if(key===libraryWarmKey)return;
 libraryWarmKey=key;libraryWarmUrls=entries.map(entry=>entry.url);const epoch=++libraryWarmEpoch;
 // Start the first track immediately. Parallel low-priority downloads
 // keep the queue full; decode in order to avoid simultaneous large PCM buffers.
 const alive=()=>epoch===libraryWarmEpoch&&!document.hidden;
 const first=entries[0]?warmLibraryEntry(entries[0],'high').catch(()=>{}):Promise.resolve();
 let next=1;
 const worker=async()=>{while(alive()&&next<entries.length){const entry=entries[next++];try{await fetchLibraryBytes(entry,'low')}catch{}}};
 const decode=async()=>{await first;for(const entry of entries.slice(1,LIBRARY_DECODED_AHEAD)){if(!alive())return;try{await warmLibraryEntry(entry)}catch{}}};
 Promise.all([decode(),worker(),worker(),worker(),worker(),worker()]).then(()=>{if(alive()&&section)fillLibraryDisk()}).catch(()=>{});
}

function openDevices(){stopAudio();$('deviceDialog').showModal()}
function selectDevice(value){device=value;$('deviceBtn').textContent=value==='phone'?'Phone':value==='large'?'Speakers':'Headphones';$('deviceSettings').textContent=devices[value].name;$('range').value='full';$('custom').hidden=true;refreshRanges();$('deviceDialog').close();newRound()}
function updateDifficulty(){
 const labels=mode==='harmonic'?['Easy · wide partials','Medium · more intervals','Hard · closer partials']:mode==='graphic'?['Easy · broad EQ','Medium · varied EQ','Hard · subtle, narrow EQ']:isPracticeMode()?['Easy · broad reference points','Medium · closer references','Hard · fine matching']:['Easy · wider spacing','Medium · closer spacing','Hard · fine spacing'];
 [...$('difficulty').options].forEach((o,i)=>o.textContent=labels[i]);
 $('difficulty').value=String(difficultyByMode[mode]);
}
function hintLimit(){return Number($('hintLimit').value)}
function mayAudition(f){return mode==='harmonic'||done||usedHints.has(f)||usedHints.size<hintLimit()}
function chooseCandidate(f){
 if(!mayAudition(f))return;
 if(!done&&mode!=='harmonic')usedHints.add(f);
 const same=(playing==='candidate'||pendingPlay==='candidate')&&auditionFreq===f;
 auditionFreq=f;
 if(same)stopAudio();
 else if(playing==='candidate'&&sourceNode){setFilter('candidate');updatePlayback('candidate')}
 else{if(pendingPlay==='candidate')stopAudio();play('candidate')}
 updateCandidateStyles();
}
function updateCandidateStyles(){
 all('#auditionChoices button').forEach(b=>{
  const active=hasAuditionChoices()&&playing==='candidate'&&auditionFreq===Number(b.dataset.freq);
  b.classList.toggle('auditioning',active);b.setAttribute('aria-pressed',String(active));b.disabled=!mayAudition(Number(b.dataset.freq));b.classList.toggle('hint-used',usedHints.has(Number(b.dataset.freq)));
 });
 const remaining=Math.max(0,hintLimit()-usedHints.size);$('hintCount').textContent=mode==='harmonic'?'Listen freely':done?'Review all references':remaining===1?'1 hint left':remaining+' hints left';
}
function newRound(continued=false){
 if(continued!==true&&isTestMode()){if(testActive())cancelTest();else{testRun=null;testNotice=''}}
 stopAudio();round++;done=false;usedHints.clear();anchorUsed=false;graphicAuditioned=false;auditionFreq=null;bounds=selectedRange();
 const options=mode==='play'?(playShape.f=Math.max(bounds[0],Math.min(bounds[1],playShape.f)),[]):mode==='harmonic'?harmonicOptions(...bounds,+$('difficulty').value):mode==='graphic'?(newGraphicRound(),[]):mode==='learn'?learningOptions(bounds[0],bounds[1]):fiveOptions(bounds[0],bounds[1],+$('difficulty').value);
 if(librarySection()==='training'&&!(isTestMode()&&continued===true))advanceLibrary('training');
 $('round').textContent=String(round).padStart(2,'0');$('choices').replaceChildren();$('auditionChoices').replaceChildren();$('choices').classList.add('five');$('choices').style.gridTemplateColumns='repeat('+options.length+',minmax(0,1fr))';$('auditionChoices').style.gridTemplateColumns='repeat('+options.length+',minmax(0,1fr))';
 const labels=options.map(fmt),precise=new Set(labels).size!==labels.length;
 for(let f of options){
  const b=document.createElement('button'),label=precise?Number(f.toPrecision(8)).toString():fmt(f),name=precise?label+' Hz':full(f);
  b.dataset.freq=f;b.textContent=label;
  const partial=mode==='harmonic'?harmonicPool.find(item=>item.f===f):null;
  if(partial){const badge=document.createElement('span');badge.className='partial-label';badge.textContent=harmonicPartialLabel(partial);b.classList.add('partial-choice');b.append(badge);}
  b.setAttribute('aria-label',name+(partial?', '+harmonicRatioLabel(partial):''));b.onclick=()=>answer(f);$('choices').append(b);
  if(hasAuditionChoices()){
   const listen=document.createElement('button');listen.dataset.freq=f;listen.innerHTML='<span aria-hidden="true">▶</span><span class="audition-text">Listen</span>';
   listen.setAttribute('aria-label','Audition '+name);listen.setAttribute('aria-pressed','false');listen.onclick=()=>chooseCandidate(f);$('auditionChoices').append(listen);
  }
 }
 $('feedback').className='feedback';$('feedback').textContent=hasAuditionChoices()?'Audition references, then choose your answer above.':'Listen to the audio to begin.';$('reveal').disabled=false;$('audioError').textContent='';refreshMode();updateCandidateStyles();updateScores();updateLearningProgress();if(mode==='graphic')refreshGraphic();if(mode==='harmonic')refreshHarmonic();if(mode==='play')refreshPlay();
}
function refreshMode(){
 const free=mode==='play',harmonic=mode==='harmonic',graphic=mode==='graphic',c=configs[mode];$('playSourcePanel').hidden=!free;$('playPanel').hidden=!free;$('nextrow').hidden=free;$('feedback').hidden=free;$('scorePanel').hidden=free;$('round').parentElement.hidden=free;$('harmonicRootPanel').hidden=!harmonic;$('harmonicSeriesPanel').hidden=!harmonic;$('waveform').classList.toggle('harmonic-wave',harmonic);$('target').disabled=harmonic&&!harmonicReady;$('graphicPanel').hidden=!graphic;$('graphicSettings').hidden=!graphic;$('answerHeader').hidden=graphic||free;$('choices').hidden=graphic||free;$('gainField').hidden=graphic||free;$('qField').hidden=graphic||free;$('modeLabel').textContent=c[0];$('prompt').textContent=c[1];$('desc').textContent=graphic?(graphicMode==='frequency'?'Find the frequency on the graph. Only frequency counts toward your score; match without preview to build mastery.':'Match the frequency, gain and bandwidth of the mystery sound.'):c[2];
 $('ref').hidden=isToneMode();$('ref').innerHTML='<span class="playicon">▶</span> '+(free?'Original':'Original');$('target').innerHTML='<span class="playicon">▶</span> '+(isToneMode()?((isPracticeMode()||graphic||harmonic)?'Mystery tone':'Play tone'):(isPracticeMode()||graphic||harmonic)?'Mystery boost':free?'EQ on':'Processed');$('transport').style.gridTemplateColumns=isToneMode()?'minmax(0,1fr) 44px':'';
 $('auditionSection').hidden=!hasAuditionChoices();$('hintSettings').hidden=!isPracticeMode();$('answerLabel').textContent='SELECT FREQUENCY';$('answerHint').textContent=harmonic?'Hz · partial':'in Hz';
 $('difficultyField').hidden=mode==='learn'||free;$('learnMusicSettings').hidden=mode!=='learn';$('sourceField').hidden=mode==='learn'||harmonic||free;$('eqSettings').hidden=(isToneMode()&&!graphic)||free;$('sourceLabel').textContent=isToneMode()?toneType.toUpperCase()+' WAVE':activeSource()==='music'?'MUSICAL PASSAGE':activeSource().toUpperCase()+' NOISE';
 $('randomPassage').hidden=!librarySection();$('musicLicenseNote').hidden=!librarySection();$('waveform').disabled=false;$('noiseHint').hidden=false;$('noiseHint').textContent=activeSource()==='music'&&!isToneMode()?(activeLibraryEntry()?'':personalName||'Personal recording'):harmonic?'Swipe: tone / EQ · Tap: '+(isToneMode()?'waveform':'noise type'):isToneMode()?'Tap to change waveform':'Tap to change noise type';$('noiseHint').hidden=!$('noiseHint').textContent;$('waveform').setAttribute('aria-label',$('sourceLabel').textContent+($('noiseHint').textContent?'. '+$('noiseHint').textContent:''));$('wave').classList.toggle('tone-display',isToneMode());$('toneWave').hidden=!isToneMode();if(isToneMode())drawTone();
 all('[data-mode]').forEach(b=>{b.classList.toggle('active',b.dataset.mode===mode);b.setAttribute('aria-pressed',b.dataset.mode===mode)});scheduleLibraryPreload();renderTest()
}
function ensureAudio(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw new Error('Web Audio is not supported by this browser.');ctx=new AC();out=ctx.createGain();out.gain.value=0;const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-3;limiter.knee.value=0;limiter.ratio.value=20;limiter.attack.value=.003;limiter.release.value=.08;out.connect(limiter);limiter.connect(ctx.destination)}return ctx}
function noiseBuffer(kind){if(noise[kind])return noise[kind];const n=ctx.sampleRate*8,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,brown=0;for(let i=0;i<n;i++){let w=Math.random()*2-1;if(kind==='white')d[i]=w*.24;else if(kind==='brown'){brown=(brown+.02*w)/1.02;d[i]=brown*1.5}else{b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;d[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.12;b6=w*.115926}}noise[kind]=b;return b}
function volume(which=playing){return (Number($('volume').value)/100)**1.5*.45*(!isAnchor(which)&&isToneMode()&&toneType==='square'?.707:1)}
function qValue(){return +(.5*Math.pow(80,Number($('q').value)/1000)).toFixed(1)}
// A digital peaking EQ is stable at all Q values. Model a resonant
// analog circuit approaching oscillation with a controlled sine component.
function resonanceMix(q){const x=Math.max(0,Math.min(1,Math.log(q/8)/Math.log(5)));return x*x*(3-2*x)}
function setFilter(which){
 if(!filter||!ctx||isAnchor(which))return;
 if(isToneMode()){if(sourceNode?.frequency)sourceNode.frequency.setTargetAtTime(Math.min(soundFrequency(which),ctx.sampleRate*.47),ctx.currentTime,.025);return;}
 const shape=mode==='play'?playShape:mode==='graphic'?(which==='graphicGuess'?graphicGuess:graphicHidden):null,g=which==='ref'?0:shape?shape.g:Number($('gain').value),f=mode==='play'?playShape.f:soundFrequency(which),q=shape?shape.q:qValue(),hz=Math.min(f,ctx.sampleRate*.47),now=ctx.currentTime;
 filter.frequency.setTargetAtTime(hz,now,.025);filter.Q.setTargetAtTime(q,now,.025);filter.gain.setTargetAtTime(g,now,.025);
 if(resonator&&resonanceGain&&filteredGain){
   const mix=which==='ref'?0:resonanceMix(q);
   resonator.frequency.setTargetAtTime(hz,now,.025);
   // Compensate for the diminishing broadband energy at high Q.
   const toneLevel=Math.min(.90,.36*Math.pow(10,g/40));
   filteredGain.gain.setTargetAtTime(1-mix,now,.035);
   resonanceGain.gain.setTargetAtTime(mix*toneLevel,now,.035);
 }
}
function updatePlayback(which){playing=which;$('wave').classList.toggle('playing',!!which);$('playStatus').textContent=which==='a440'?'A440 · 440 Hz':which==='harmonicRef'?'REFERENCE '+fmt(harmonicRefFreq):which==='ref'?'ORIGINAL':which==='graphicGuess'?'MY GUESS':which==='candidate'?'AUDITION '+fmt(auditionFreq):which==='target'&&isPracticeMode()?(isToneMode()?'MYSTERY TONE':'MYSTERY BOOST'):which?'PLAYING':'READY';for(const [id,kind] of [['ref','ref'],['target','target'],['a440','a440'],['graphicListen','graphicGuess'],['harmonicRootPlay','harmonicRef']])$(id).classList.toggle('playing',kind===which);$('a440').setAttribute('aria-pressed',String(which==='a440'));updateCandidateStyles()}
function stopAudio(){
 audioToken++;pendingPlay='';
 if(ctx&&sourceNode){
   const node=sourceNode,oldFilter=filter,oldResonator=resonator,oldResonanceGain=resonanceGain,oldFilteredGain=filteredGain;
   out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setTargetAtTime(0,ctx.currentTime,.008);
   try{node.stop(ctx.currentTime+.045)}catch{}
   try{oldResonator?.stop(ctx.currentTime+.045)}catch{}
   setTimeout(()=>{for(const n of [node,oldFilter,oldResonator,oldResonanceGain,oldFilteredGain])try{n?.disconnect()}catch{}},80);
   sourceNode=null;filter=null;resonator=null;resonanceGain=null;filteredGain=null;
 }
 updatePlayback('')
}
async function play(which){
 if(playing===which||pendingPlay===which){stopAudio();return}
 if(isAnchor(playing)||isAnchor(which))stopAudio();
 const token=++audioToken;pendingPlay=which;
 try{
   ensureAudio();await ctx.resume();if(token!==audioToken)return;
   let loadedMusic=null;if(!isAnchor(which)&&!isToneMode()&&activeSource()==='music'){loadedMusic=activeMusic();if(!loadedMusic){const entry=activeLibraryEntry();if(!entry){$('audioError').textContent='Choose your audio file before playing.';pendingPlay='';return}$('audioError').textContent='Loading musical passage…';loadedMusic=await loadLibraryEntry(entry);if(token!==audioToken)return;}}
   $('audioError').textContent='';pendingPlay='';
   if(sourceNode){setFilter(which);updatePlayback(which);return}
   filter=ctx.createBiquadFilter();filter.type='peaking';
   if(isToneMode()||isAnchor(which)){
     filter.connect(out);const osc=ctx.createOscillator();osc.type=isAnchor(which)?'sine':toneType;const hz=which==='a440'?440:which==='harmonicRef'?harmonicRefFreq:soundFrequency(which);osc.frequency.value=Math.min(hz,ctx.sampleRate*.47);sourceNode=osc;osc.connect(filter);filter.gain.value=0;
   }else{
     const src=ctx.createBufferSource();src.buffer=activeSource()==='music'?loadedMusic:noiseBuffer(activeSource());src.loop=true;sourceNode=src;src.connect(filter);
     filteredGain=ctx.createGain();filteredGain.gain.value=1;filter.connect(filteredGain);filteredGain.connect(out);
     resonator=ctx.createOscillator();resonator.type='sine';resonator.frequency.value=Math.min(soundFrequency(which),ctx.sampleRate*.47);
     resonanceGain=ctx.createGain();resonanceGain.gain.value=0;resonator.connect(resonanceGain);resonanceGain.connect(out);
     setFilter(which);resonator.start()
   }
   out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setValueAtTime(0,ctx.currentTime);out.gain.setTargetAtTime(volume(which),ctx.currentTime,.03);sourceNode.start();updatePlayback(which)
 }catch(e){if(token!==audioToken)return;$('audioError').textContent='Audio could not start: '+e.message;stopAudio()}
}
function record(f,correct,revealed,score,rating){history.push({mode,target,guess:f,correct,revealed,score,rating,submode:mode==='graphic'?graphicMode:undefined});streak=correct?streak+1:0;try{localStorage.setItem('frequency-trainer-results-v1',JSON.stringify(history))}catch{}updateScores()}
function answer(f,revealed=false){if(isTestMode()){if(!revealed)testAnswer(f);return}if(done||(mode==='harmonic'&&!harmonicReady))return;done=true;const correct=!revealed&&f===target;record(f,correct,revealed);learnResult(correct,revealed);all('#choices button').forEach(b=>{let v=Number(b.dataset.freq);b.disabled=true;if(v===target)b.classList.add('correct');else if(v===f&&!revealed)b.classList.add('wrong')});$('reveal').disabled=true;updateCandidateStyles();$('feedback').className='feedback '+(correct?'good':'bad');$('feedback').textContent=revealed?'Answer: '+full(target)+'.':correct?'Correct — '+full(target)+'.':'Not quite — '+full(target)+'.'+(mode==='learn'?' You guessed '+Math.round(Math.abs(f-target)/target*100)+'% '+(f>target?'too high.':'too low.'):'');if(mode==='harmonic'){$('feedback').textContent+=' · '+harmonicRatioLabel(harmonicPool.find(item=>item.f===target));}}
function updateScores(){const records=history.filter(r=>r.mode===mode&&(mode!=='graphic'||(r.submode||'curve')===graphicMode)),count=records.length,correct=records.filter(r=>r.correct).length;let currentStreak=0;for(let i=records.length-1;i>=0&&records[i].correct;i--)currentStreak++;$('accuracyLabel').textContent=mode==='graphic'?'TYPICAL MATCH':'ACCURACY';if(mode==='graphic'){const ranks=records.filter(r=>!r.revealed).map(graphicRecordRank).sort((a,b)=>a-b);$('accuracy').textContent=ranks.length?graphicRatingNames[ranks[Math.floor((ranks.length-1)/2)]]:'—'}else $('accuracy').textContent=count?Math.round(correct/count*100)+'%':'—';$('streak').textContent=currentStreak;$('answered').textContent=count}
function frequencyBand(f){const limits=[20,63,125,250,500,1000,2000,4000,8000,16000,20001];let i=limits.findIndex((v,n)=>n<limits.length-1&&f>=v&&f<limits[n+1]);if(i<0)return full(f);return full(limits[i])+'–'+full(limits[i+1]===20001?20000:limits[i+1])}
function showStats(){let el=$('statRows');el.replaceChildren();if(!history.length){el.textContent='No answers yet. Start a round to build your listening profile.'}else{const groups={};for(let h of history){let key=(h.mode==='graphic'?'GRAPHIC '+((h.submode||'curve')==='frequency'?'FREQUENCY':'CURVE'):configs[h.mode]?.[0]||({cut:'EQ CUT (past)',match:'EQ MATCH (past)'})[h.mode]||h.mode)+' · '+frequencyBand(h.target);let g=groups[key]??={n:0,c:0};g.n++;if(h.correct)g.c++}for(let [key,g] of Object.entries(groups).sort((a,b)=>a[1].c/a[1].n-b[1].c/b[1].n)){let row=document.createElement('div');row.className='statline';let name=document.createElement('span');name.textContent=key;let track=document.createElement('div');track.className='track';let bar=document.createElement('i');bar.style.width=g.c/g.n*100+'%';track.append(bar);let result=document.createElement('span');result.textContent=g.c+'/'+g.n;row.append(name,track,result);el.append(row)}}$('stats').showModal()}
all('[data-mode]').forEach(b=>b.onclick=()=>{
 if(mode===b.dataset.mode){if(isTestMode()&&!testActive())openTestSetup();return;}
 difficultyByMode[mode]=+$('difficulty').value;gainByMode[mode]=+$('gain').value;
 if(testActive())cancelTest();testRun=null;testNotice='';targeted=null;unlockTimedTransport();mode=b.dataset.mode;updateDifficulty();$('gain').value=gainByMode[mode];$('gainValue').textContent=$('gain').value+' dB';newRound();if(isTestMode())openTestSetup();
});
$('hintLimit').oninput=()=>{$('hintLimitValue').textContent=$('hintLimit').value;updateCandidateStyles()};
$('a440').onclick=()=>{if((mode==='learn'||mode==='graphic')&&!done)anchorUsed=true;play('a440')};$('ref').onclick=()=>play('ref');$('target').onclick=()=>play('target');$('stop').onclick=stopAudio;$('next').onclick=newRound;$('reveal').onclick=()=>mode==='graphic'?finishGraphic(true):answer(target,true);
for(let id of ['difficulty','range','min','max'])$(id).onchange=()=>{$('custom').hidden=$('range').value!=='custom';difficultyByMode[mode]=+$('difficulty').value;newRound()};
for(let [id,suffix] of [['gain',' dB'],['q',''],['volume','%']])$(id).oninput=()=>{$(id+'Value').textContent=id==='q'?qValue().toFixed(1):$(id).value+suffix;if(id==='volume'&&ctx&&sourceNode)out.gain.setTargetAtTime(volume(),ctx.currentTime,.025);else if(playing&&!isToneMode())setFilter(playing)};
function drawTone(){
 const canvas=$('toneWave'),c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;if(!c)return;
 c.clearRect(0,0,w,h);
 c.beginPath();c.strokeStyle='#c9ef4e';c.lineWidth=3;c.lineJoin='round';
 const count=800;
 for(let i=0;i<=count;i++){
  const phase=(i/count*3)%1;
  const y=toneType==='sine'?Math.sin(phase*2*Math.PI):toneType==='sawtooth'?2*phase-1:phase<.5?1:-1;
  const x=12+i/count*(w-24),py=h/2-y*h*.32;
  if(i===0)c.moveTo(x,py);else c.lineTo(x,py)
 }
 c.stroke();
}
function cycleTone(){
 toneType=toneTypes[(toneTypes.indexOf(toneType)+1)%toneTypes.length];
 if(ctx&&sourceNode&&playing&&!isAnchor(playing)){sourceNode.type=toneType;out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setTargetAtTime(volume(),ctx.currentTime,.02)}
 refreshMode();
}
function cycleNoise(){
  if(isToneMode()||(mode==='play'&&playSource==='music'))return;
  const learning=mode==='learn',types=learning&&musicEnabled()?['pink','white','brown','music']:['pink','white','brown'],current=activeSource();
  const next=types[(types.indexOf(current)+1)%types.length];
  if(learning){learnKind=next==='music'?'music':'noise';if(next!=='music')learnNoise=next}
  else if(mode==='harmonic'){harmonicNoise=next}
  else if(mode==='play'){playNoise=next}
  else{$('source').value=next;$('file').hidden=true;$('fileStatus').textContent=''}
  if(ctx&&sourceNode&&playing&&!isAnchor(playing)&&next==='music'&&!activeMusic()){const previousKind=playing;stopAudio();refreshMode();play(previousKind);return}
  if(ctx&&sourceNode&&playing&&!isAnchor(playing)){
    const previous=sourceNode,now=ctx.currentTime;
    const replacement=ctx.createBufferSource();replacement.buffer=next==='music'?activeMusic():noiseBuffer(next);replacement.loop=true;replacement.connect(filter);
    out.gain.cancelScheduledValues(now);out.gain.setTargetAtTime(0,now,.003);
    try{previous.stop(now+.02)}catch{}
    replacement.start(now+.02);sourceNode=replacement;
    out.gain.setTargetAtTime(volume(),now+.02,.02);
    setTimeout(()=>{try{previous.disconnect()}catch{}},70);
  }
  refreshMode();
}
$('waveform').onclick=()=>{if(mode==='play'&&playSource==='music')return;if(suppressWaveClick){suppressWaveClick=false;return}isToneMode()?cycleTone():cycleNoise()};
function updatePersonalControls(){
 const status=personalMusic?personalName+' loaded · available in every music-capable mode.':'Choose an audio file (MP3, WAV, or another supported format).';
 $('file').hidden=$('source').value!=='music';$('fileStatus').textContent=$('source').value==='music'?status:'';
 $('playFileStatus').textContent=personalMusic?status:'Load your own recording or use a random passage.';
 $('learnFileStatus').textContent=personalMusic?status:'Music rounds are mixed equally with noise and tone examples. Personal files stay on this device.';
}
async function loadPersonal(inputId,statusId,section){
 const input=$(inputId),file=input.files[0];if(!file)return;const request=++personalLoad;stopAudio();$(statusId).textContent='Loading '+file.name+'…';
 try{ensureAudio();const buffer=seamlessLoop(await ctx.decodeAudioData(await file.arrayBuffer()));if(request!==personalLoad)return;stopAudio();personalMusic=buffer;personalName=file.name;
 if(section==='play')$('playMusicChoice').value='personal';else if(section==='learn'){$('learnMusicChoice').value='personal';learnBag=[]}else $('source').value='music';
 updatePersonalControls();if(mode==='learn'){learnBag=[];newRound()}else refreshMode();
 }catch(e){if(request===personalLoad)$(statusId).textContent='Could not decode this file. Try WAV or MP3.'}finally{input.value=''}
}
$('source').onchange=()=>{stopAudio();updatePersonalControls();refreshMode()};
$('file').onchange=()=>loadPersonal('file','fileStatus','training');
$('musicToggle').onchange=()=>{$('learnMusicUpload').hidden=!$('musicToggle').checked;learnBag=[];if(mode==='learn')newRound()};
$('learnFile').onchange=()=>loadPersonal('learnFile','learnFileStatus','learn');
$('learnMusicChoice').onchange=()=>{stopAudio();learnBag=[];updatePersonalControls();if(mode==='learn')newRound()};
$('statsBtn').onclick=()=>{stopAudio();showStats()};$('closeStats').onclick=()=>$('stats').close();$('reset').onclick=()=>{if(confirm('Clear all saved training statistics?')){history=[];streak=0;try{localStorage.removeItem('frequency-trainer-results-v1');localStorage.removeItem('frequency-trainer-tests-v1');testHistory=[];testRun=null;renderTest()}catch{}updateScores();$('stats').close()}};
// Graphic matching: logarithmic frequency, actual peaking-EQ response, and explicit touch-friendly steps.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function soundFrequency(which){return mode==='play'?playShape.f:which==='graphicGuess'?graphicGuess.f:which==='candidate'?auditionFreq:target}
function newGraphicRound(){
 const choice=$('graphicType').value,level=Number($('difficulty').value);
 if(choice==='mixed'){if(!graphicBag.length)graphicBag=shuffle(['eq','tone']);graphicKind=graphicBag.shift()}else graphicKind=choice;
 learningOptions(...bounds);
 const [glo,ghi,qlo,qhi]=[[12,18,.6,1.4],[8,16,.8,2.8],[4,12,1.3,5.5]][level];
 graphicHidden={f:target,g:Math.round((glo+Math.random()*(ghi-glo))*2)/2,q:Math.round((qlo+Math.random()*(qhi-qlo))*10)/10};
 graphicGuess={f:roundFrequency(Math.sqrt(bounds[0]*bounds[1]),...bounds),g:level===0?15:level===1?12:8,q:1.2};
}
function hzAt(t){return bounds[0]*(bounds[1]/bounds[0])**clamp(t,0,1)}
function posAt(f){return Math.log(f/bounds[0])/Math.log(bounds[1]/bounds[0])}
function curveDb(f,shape,rate=ctx?.sampleRate||48000){
 const w=2*Math.PI*Math.min(f,rate*.47)/rate,w0=2*Math.PI*Math.min(shape.f,rate*.47)/rate,A=10**(shape.g/40),alpha=Math.sin(w0)/(2*shape.q),c=Math.cos(w0);
 const mag=(b0,b1,b2)=>Math.hypot(b0+b1*Math.cos(w)+b2*Math.cos(2*w),b1*Math.sin(w)+b2*Math.sin(2*w));
 return 20*Math.log10(mag(1+alpha*A,-2*c,1-alpha*A)/mag(1+alpha/A,-2*c,1-alpha/A));
}
const graphicRatingNames=['Way off','Off','Decent','Close','Very close','Right on','EXACTLY'];
function frequencyRating(guess,answer){const st=Math.abs(12*Math.log2(guess/answer));return st<=1.5?4:st<=3?3:st<=6?2:st<=12?1:0}
function curveRating(score){return score>=90?4:score>=75?3:score>=50?2:score>=30?1:0}
function graphicMatchRating(a,b,frequencyOnly,score){const exact=a.f===b.f&&(frequencyOnly||(a.g===b.g&&a.q===b.q));return exact?6:score>=92?5:frequencyOnly?frequencyRating(a.f,b.f):curveRating(score)}
function graphicRecordRank(r){if(r.rating===6||r.submode==='frequency'&&r.guess===r.target&&r.guess>0)return 6;if(r.score>=92)return 5;return Number.isInteger(r.rating)?r.rating:r.submode==='frequency'&&r.guess>0&&r.target>0?frequencyRating(r.guess,r.target):curveRating(r.score??0)}
function graphicScore(a,b,tone,level){
 if(tone){const distance=Math.abs(perceptual(a.f)-perceptual(b.f));return Math.round(100*2**(-distance/[2.4,1.5,.9][level]))}
 let diff=0,total=0;
 for(let i=0;i<450;i++){const f=20*1000**(i/449),x=Math.max(0,curveDb(f,a)),y=Math.max(0,curveDb(f,b));diff+=Math.abs(x-y);total+=Math.max(x,y)}
 return Math.round(100*clamp(1-diff/Math.max(total,1e-9),0,1));
}
function drawGraphic(){
 if(mode!=='graphic')return;const canvas=$('eqGraph'),w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const dpr=window.devicePixelRatio||1;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 const c=canvas.getContext('2d');if(!c)return;c.scale(dpr,dpr);
 const x0=12,x1=w-38,y0=25,y1=h-28,tone=graphicKind==='tone';
 graphicGeometry={x0,x1,y0,y1};const X=f=>x0+posAt(f)*(x1-x0),Y=g=>y1-g/24*(y1-y0);
 c.fillStyle='#121719';c.fillRect(0,0,w,h);c.lineWidth=1;c.font='10px ui-monospace, monospace';c.fillStyle='#9aa4a6';
 if(!tone)for(let g=0;g<=24;g+=6){const y=Y(g);c.strokeStyle=g===0?'#596363':'#2c3538';c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.fillText('+'+g,y===y1?x1+4:x1+4,y+3)}
 const ticks=[bounds[0],...([31.5,50,100,200,500,1000,2000,5000,10000,16000].filter(f=>f>bounds[0]&&f<bounds[1])),bounds[1]];
 let prev=-100;
 for(const f of ticks){const x=X(f);if(x-prev<35||f!==bounds[1]&&x1-x<32)continue;prev=x;c.strokeStyle='#2c3538';c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1);c.stroke();c.textAlign='center';c.fillStyle='#9aa4a6';c.fillText(fmt(f),clamp(x,17,w-20),h-9)}
 // The available landmarks are shown as neutral guides, never identifying the target.
 if(learnProfile){
  const active=learnProfile.vocab.slice(0,learnProfile.activeCount).sort((a,b)=>a-b);
  c.font='10px ui-monospace, monospace';c.textAlign='center';let last=-100;
  for(const f of active){const x=X(f);c.strokeStyle='#56615b';c.setLineDash([2,5]);c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1);c.stroke();c.setLineDash([]);
   if(x-last>=34){c.fillStyle='#adbab2';c.fillText(fmt(f),clamp(x,17,w-22),16);last=x}}
 }
 function trace(shape,color,reveal){
  const x=X(shape.f),y=tone?(y0+y1)/2:Y(shape.g);c.save();c.beginPath();c.rect(x0,y0,x1-x0,y1-y0);c.clip();c.strokeStyle=color;c.lineWidth=2.5;if(reveal)c.setLineDash([5,4]);
  c.beginPath();if(tone){c.moveTo(x,y0);c.lineTo(x,y1)}else{for(let j=0;j<=Math.ceil(x1-x0);j++){const f=hzAt(j/(x1-x0)),px=x0+j,py=Y(curveDb(f,shape));if(j===0)c.moveTo(px,py);else c.lineTo(px,py)}}c.stroke();c.restore();
  c.beginPath();c.arc(x,y,reveal?5:9,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='#121719';c.lineWidth=2;c.stroke()
 }
 trace(graphicGuess,'#c9ef4e',false);if(done)trace(graphicHidden,'#70cdeb',true);
}
function refreshGraphic(){
 if(mode!=='graphic')return;$('graphicEQControls').hidden=graphicKind==='tone'||graphicMode==='frequency';
 for(const b of all('[data-graphic-mode]')){b.classList.toggle('active',b.dataset.graphicMode===graphicMode);b.setAttribute('aria-pressed',String(b.dataset.graphicMode===graphicMode))}
 $('graphicFrequency').value=Math.round(posAt(graphicGuess.f)*1000);$('graphicFrequencyValue').textContent=full(graphicGuess.f);
 $('graphicGain').value=graphicGuess.g;$('graphicGainValue').textContent=graphicGuess.g.toFixed(1)+' dB';
 $('graphicQ').value=graphicGuess.q;$('graphicQValue').textContent=graphicGuess.q.toFixed(1);
 $('graphicLegend').textContent=done?'Green: yours · Blue: answer':'Tap or drag · fine-tune below';
 $('graphicCheck').disabled=done;for(const el of all('#graphicPanel input,#graphicPanel [data-adjust]'))el.disabled=done;
 drawGraphic();
}
function changeGraphic(key,value){
 if(done||mode!=='graphic')return;
 if(key==='frequency')graphicGuess.f=clamp(roundFrequency(value,...bounds),...bounds);
 if(key==='gain')graphicGuess.g=clamp(Math.round(value*2)/2,0,24);
 if(key==='q')graphicGuess.q=clamp(Math.round(value*10)/10,.5,6);
 if(playing==='graphicGuess')setFilter(playing);refreshGraphic();
}
function finishGraphic(revealed=false){
 if(done||mode!=='graphic')return;done=true;
 const score=revealed?0:graphicScore(graphicGuess,graphicHidden,graphicKind==='tone'||graphicMode==='frequency',Number($('difficulty').value));
 const frequencyOnly=graphicKind==='tone'||graphicMode==='frequency',rating=graphicMatchRating(graphicGuess,graphicHidden,frequencyOnly,score);
 record(graphicGuess.f,!revealed&&score>=80,revealed,score,revealed?undefined:rating);learnResult(!revealed&&score>=80,revealed);
 $('reveal').disabled=true;$('feedback').className='feedback '+(!revealed&&rating>=3?'good':!revealed&&rating<=1?'bad':'');
 const info=graphicKind==='tone'||graphicMode==='frequency'?full(target):full(target)+' · +'+graphicHidden.g+' dB · Q '+graphicHidden.q.toFixed(1);
 $('feedback').textContent=(revealed?'Answer: ':graphicRatingNames[rating]+' · Answer: ')+info+'. Your guess: '+full(graphicGuess.f)+(graphicKind==='eq'&&graphicMode==='curve'?' · +'+graphicGuess.g+' dB · Q '+graphicGuess.q.toFixed(1):'')+'.'+(!revealed&&score>=80&&graphicMode==='frequency'&&(graphicAuditioned||anchorUsed)?' Assisted match — try without preview to build mastery.':'');refreshGraphic();
}
$('graphicType').onchange=()=>{graphicBag=[];newRound()};
$('graphicCheck').onclick=()=>finishGraphic();
$('graphicListen').onclick=()=>{if(!done)graphicAuditioned=true;play('graphicGuess')};
for(const b of all('[data-graphic-mode]'))b.onclick=()=>{if(graphicMode===b.dataset.graphicMode)return;graphicMode=b.dataset.graphicMode;graphicBag=[];newRound()};
$('graphicFrequency').oninput=()=>changeGraphic('frequency',hzAt(Number($('graphicFrequency').value)/1000));
$('graphicGain').oninput=()=>changeGraphic('gain',Number($('graphicGain').value));
$('graphicQ').oninput=()=>changeGraphic('q',Number($('graphicQ').value));
for(const el of all('[data-adjust]'))el.onclick=()=>{const dir=Number(el.dataset.dir),key=el.dataset.adjust;changeGraphic(key,key==='frequency'?graphicGuess.f*2**(dir/24):key==='gain'?graphicGuess.g+dir*.5:graphicGuess.q+dir*.1)};
function graphicPointer(e){if(done||mode!=='graphic'||!graphicGeometry)return;const r=$('eqGraph').getBoundingClientRect(),{x0,x1,y0,y1}=graphicGeometry;graphicGuess.f=roundFrequency(hzAt((e.clientX-r.left-x0)/(x1-x0)),...bounds);if(graphicKind==='eq'&&graphicMode==='curve')graphicGuess.g=clamp(Math.round((y1-(e.clientY-r.top))*24/(y1-y0)*2)/2,0,24);if(playing==='graphicGuess')setFilter(playing);refreshGraphic()}
$('eqGraph').onpointerdown=e=>{if(done)return;$('eqGraph').setPointerCapture(e.pointerId);graphicPointer(e)};
$('eqGraph').onpointermove=e=>{if($('eqGraph').hasPointerCapture(e.pointerId))graphicPointer(e)};
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>drawGraphic()).observe($('eqGraph'));else window.addEventListener('resize',drawGraphic);
function stepQ(dir){const q=qValue(),step=q>=10?1:q>=3?.5:.1;const value=clamp(q+dir*step,.5,40);$('q').value=Math.round(1000*Math.log(value/.5)/Math.log(80));$('q').oninput()}
$('qDown').onclick=()=>stepQ(-1);$('qUp').onclick=()=>stepQ(1);
$('masterReset').onclick=()=>{
 if(mode!=='learn'&&mode!=='graphic')return;
 const name=mode==='graphic'?'Graphic Learn (both frequency and full curve)':'Learn';
 if(!confirm('Restart '+name+' for all listening devices and frequency ranges? Its learning progress and scores will be cleared.'))return;
 for(const key of Object.keys(learningProfiles))if(mode==='graphic'?key.startsWith('graphic:'):!key.startsWith('graphic:'))delete learningProfiles[key];
 history=history.filter(r=>r.mode!==mode);saveLearning();
 try{localStorage.setItem('frequency-trainer-results-v1',JSON.stringify(history))}catch{}
 if(mode==='graphic')graphicBag=[];else learnBag=[];
 learnProfile=null;round=0;newRound();
};

// Harmonic learning uses one manually locked equal-tempered fundamental.
function isAnchor(which){return which==='a440'||which==='harmonicRef'}
function rootHz(midi=harmonicMidi){return 440*2**((midi-69)/12)}
function rootName(midi=harmonicMidi){return ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'][midi%12]+(Math.floor(midi/12)-1)}
function harmonicRatioLabel(item){return !item?'':item.n===1?'Fundamental (×1)':item.n>0?'Harmonic '+item.n+' (×'+item.n+')':'Subharmonic (÷'+(-item.n)+')'}
function harmonicPartialLabel(item){return item.n===1?'H1 · root':item.n>1?'H'+item.n:'÷'+(-item.n)}
function harmonicCatalog(root,lo,hi,level){
 const up=[4,8,16][level],down=[3,5,8][level],items=[];
 for(let n=1;n<=up;n++)items.push({n,f:root*n});
 for(let n=2;n<=down;n++)items.push({n:-n,f:root/n});
 return items.filter(item=>item.f>=lo&&item.f<=hi).sort((a,b)=>a.f-b.f);
}
function harmonicOptions(lo,hi,level){
 const root=rootHz();let pool=harmonicCatalog(root,lo,hi,level);
 // Ten available choices are needed to offer two non-overlapping sets of five.
 // Expand the harmonic catalog only as much as necessary; the chosen level still
 // governs perceptual distance between the answer choices.
 for(let tier=level+1;pool.length<10&&tier<=2;tier++)pool=harmonicCatalog(root,lo,hi,tier);
 harmonicPool=pool;harmonicReady=pool.length>=2;
 if(!harmonicReady){target=pool[0]?.f||root;harmonicPrevious=[];return []}
 const key=harmonicMidi+':'+lo+':'+hi+':'+level,allFreq=pool.map(item=>item.f);
 if(key!==harmonicKey){harmonicKey=key;harmonicBag=[];harmonicPrevious=[]}
 const fresh=allFreq.filter(f=>!harmonicPrevious.includes(f));
 const targets=fresh.length?fresh:allFreq.filter(f=>f!==target);
 if(!harmonicBag.length)harmonicBag=shuffle(allFreq);
 let index=harmonicBag.findIndex(f=>targets.includes(f));
 if(index<0){target=shuffle(targets)[0];}
 else{target=harmonicBag.splice(index,1)[0]}
 const result=[target],remaining=allFreq.filter(f=>f!==target),distance=(a,b)=>Math.abs(perceptual(a)-perceptual(b)),minGap=[2.7,1.5,.75][level];
 // Exhaust unused items before considering any from the preceding question.
 // Easy favors spread; medium/hard prefer nearby but discernible alternatives.
 while(result.length<5&&remaining.length){
  const unused=remaining.filter(f=>!harmonicPrevious.includes(f)),available=unused.length?unused:remaining;
  const gap=f=>Math.min(...result.map(g=>distance(f,g)));
  const eligible=available.filter(f=>gap(f)>=minGap),candidates=eligible.length?eligible:available;
  const next=candidates.reduce((x,y)=>level===0||!eligible.length?(gap(y)>gap(x)?y:x):(distance(y,target)<distance(x,target)?y:x));
  result.push(next);remaining.splice(remaining.indexOf(next),1)
 }
 harmonicPrevious=result.slice();return result.sort((a,b)=>a-b);
}
function randomizeHarmonic(){
 const level=Number($('difficulty').value),[lo,hi]=selectedRange(),[deviceLo,deviceHi]=devices[device||'headphones'].range;
 const notes=Array.from({length:73},(_,i)=>i+24).filter(n=>n%12!==harmonicMidi%12&&rootHz(n)>=deviceLo&&rootHz(n)<=deviceHi);
 let eligible=notes.filter(n=>harmonicCatalog(rootHz(n),lo,hi,level).length>=5);
 if(!eligible.length)eligible=notes.filter(n=>harmonicCatalog(rootHz(n),lo,hi,2).length>=2);
 if(!eligible.length){$('feedback').textContent='No suitable root for this range. Choose a wider frequency range.';return}
 harmonicMidi=eligible[Math.floor(Math.random()*eligible.length)];
 try{localStorage.setItem('frequency-trainer-harmonic-root',String(harmonicMidi))}catch{}
 harmonicBag=[];harmonicPrevious=[];newRound();
}
function playHarmonicReference(f){
 if(playing==='harmonicRef'&&harmonicRefFreq===f){stopAudio();return}
 stopAudio();harmonicRefFreq=f;play('harmonicRef')
}
function refreshHarmonic(){
 if(mode!=='harmonic')return;
 $('harmonicRootLabel').textContent=rootName()+' · '+full(rootHz());
 $('harmonicSource').textContent=harmonicKind==='tone'?'Switch to EQ boost':'Switch to tone';
 const list=$('harmonicSeriesList');list.replaceChildren();
 for(const item of harmonicPool){const b=document.createElement('button');b.type='button';b.textContent=harmonicRatioLabel(item)+' · '+full(item.f)+'  ▶';b.onclick=()=>playHarmonicReference(item.f);list.append(b)}
 if(!harmonicReady){$('feedback').textContent='Too few partials in this range. Randomize the root or select a wider range.';$('reveal').disabled=true;$('target').disabled=true}
}
function toggleHarmonicSource(){
 if(mode!=='harmonic')return;const was=playing==='target';stopAudio();
 harmonicKind=harmonicKind==='tone'?'eq':'tone';refreshMode();refreshHarmonic();if(was&&harmonicReady)play('target');
}
$('harmonicRandom').onclick=randomizeHarmonic;
$('harmonicRootPlay').onclick=()=>playHarmonicReference(rootHz());
$('harmonicSource').onclick=toggleHarmonicSource;
$('waveform').addEventListener('pointerdown',e=>{if(mode==='harmonic'){suppressWaveClick=false;harmonicSwipe={x:e.clientX,y:e.clientY}}});
$('waveform').addEventListener('pointerup',e=>{if(mode!=='harmonic'||!harmonicSwipe)return;const dx=e.clientX-harmonicSwipe.x,dy=e.clientY-harmonicSwipe.y;harmonicSwipe=null;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)*1.4){suppressWaveClick=true;toggleHarmonicSource();setTimeout(()=>{suppressWaveClick=false},400)}});
$('waveform').addEventListener('pointercancel',()=>{harmonicSwipe=null});


// Freely adjustable single-band EQ and auditory vocabulary. Descriptors are
// approximate associations with frequency regions, not a diagnosis of the source.
const vocabBands=[
 [20,40,'Sub-bass','Depth · weight · rumble','Less rumble · reduced depth'],
 [40,60,'Sub-bass','Power · foundation · vibration','Less weight · lighter bass'],
 [60,100,'Bass','Punch · thump · boom','Tighter bass · less thump'],
 [100,150,'Bass','Fullness · weight · woolliness','Less boom · leaner body'],
 [150,250,'Low mids','Warmth · richness · tubbiness','Less congestion · thinner body'],
 [250,400,'Low mids','Thickness · density · mud','More clarity · less fullness'],
 [400,600,'Low mids','Woodiness · substance · boxiness','Less boxiness · hollower tone'],
 [600,800,'Midrange','Bark · character · honk','Less honk · weaker midrange presence'],
 [800,1200,'Midrange','Growl · definition · nasal','Less nasal · less definition'],
 [1200,2000,'Midrange','Forwardness · intelligibility · tinny','Less forward · potentially distant'],
 [2000,3000,'Upper mids','Attack · articulation · stridency','Softer attack · less articulation'],
 [3000,5000,'Upper mids','Presence · bite · harshness','Less harsh · reduced presence'],
 [5000,6000,'Treble','Snap · crispness · brittleness','Softer edge · reduced crispness'],
 [6000,8000,'Treble','Detail · brightness · sibilance','Less sibilance · darker tone'],
 [8000,12000,'Treble','Sparkle · brilliance · fizz','Less fizz · less brilliance'],
 [12000,16000,'Upper treble','Sheen · openness · hiss','Less sheen · darker tone'],
 [16000,20001,'Air','Air · spaciousness · noise','Less air · reduced openness']
];
function playVocabulary(f){return vocabBands.find(b=>f>=b[0]&&f<b[1])||vocabBands[vocabBands.length-1]}
// Approximate overlapping frequency spans read from the supplied spectral-balance chart.
// These describe excess or deficiency, not whether a particular EQ move is beneficial.
const spectralExcess=[
 [20,100,'Boomy'],[20,370,'Muddy'],[250,800,'Boxy'],
 [410,2600,'Honky'],[400,2500,'Nasal'],[1800,9500,'Harsh'],[2000,8000,'Sibilant']
];
const spectralDeficiency=[
 [20,210,'Thin'],[20,120,'Anemic'],[55,380,'Wimpy'],
 [700,20000,'Distant'],[2000,20000,'Dark'],[3000,20000,'Dull']
];
function spectralDescription(f,g){
 const b=playVocabulary(f);
 if(g===0)return {kind:'',words:b[3].split(' · ').slice(0,2).join(' · '),meaning:'Flat · no boost or cut'};
 const cut=g<0,spans=cut?spectralDeficiency:spectralExcess;
 const terms=spans.filter(([lo,hi])=>f>=lo&&f<=hi).map(([, ,word])=>word);
 // Where the chart has no word, use supplemental auditory vocabulary.
 const fallback=cut?'Hollow · Scooped':f<12000?'Brittle · Fizzy':'Hissy · Overly bright';
 return {kind:cut?'Potential deficiency':'Potential excess',words:terms.length?terms.join(' · '):fallback,meaning:(cut?'Cut · ':'Boost · ')+(cut?b[4]:b[3])};
}
function drawPlay(){
 if(mode!=='play')return;const canvas=$('playGraph'),w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const dpr=window.devicePixelRatio||1;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);const c=canvas.getContext('2d');if(!c)return;c.scale(dpr,dpr);
 const x0=14,x1=w-37,y0=12,y1=h-28,X=f=>x0+posAt(f)*(x1-x0),Y=g=>y0+(18-g)/36*(y1-y0);
 playGeom={x0,x1,y0,y1};c.fillStyle='#121719';c.fillRect(0,0,w,h);c.font='10px ui-monospace, monospace';c.lineWidth=1;
 const b=playVocabulary(playShape.f);c.fillStyle='#c9ef4e12';const start=X(clamp(b[0],...bounds)),end=X(clamp(b[1],...bounds));c.fillRect(start,y0,Math.max(0,end-start),y1-y0);
 for(let g=-18;g<=18;g+=6){const y=Y(g);c.strokeStyle=g===0?'#758083':'#2c3538';c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.fillStyle='#9aa4a6';c.textAlign='left';c.fillText((g>0?'+':'')+g,x1+4,y+3)}
 const ticks=[bounds[0],...[31.5,50,100,200,500,1000,2000,5000,10000,16000].filter(f=>f>bounds[0]&&f<bounds[1]),bounds[1]];let prev=-100;
 for(const f of ticks){const x=X(f);if(x-prev<34||(f!==bounds[1]&&x1-x<30))continue;prev=x;c.strokeStyle='#2c3538';c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1);c.stroke();c.textAlign='center';c.fillStyle='#a2a8ab';c.fillText(fmt(f),clamp(x,16,w-20),h-9)}
 c.save();c.beginPath();c.rect(x0,y0,x1-x0,y1-y0);c.clip();
 const color=playShape.g>=0?'#c9ef4e':'#70cdeb';c.strokeStyle=color;c.lineWidth=2.5;c.beginPath();
 for(let j=0;j<=Math.ceil(x1-x0);j++){const px=x0+j,py=Y(curveDb(hzAt(j/(x1-x0)),playShape));if(j===0)c.moveTo(px,py);else c.lineTo(px,py)}c.stroke();c.restore();
 c.beginPath();c.arc(X(playShape.f),Y(playShape.g),10,0,2*Math.PI);c.fillStyle=color;c.fill();c.strokeStyle='#121719';c.lineWidth=2;c.stroke();
}
function refreshPlay(){
 if(mode!=='play')return;
 $('playNoiseBtn').classList.toggle('active',playSource==='noise');$('playMusicBtn').classList.toggle('active',playSource==='music');$('playNoiseBtn').setAttribute('aria-pressed',String(playSource==='noise'));$('playMusicBtn').setAttribute('aria-pressed',String(playSource==='music'));$('playMusicUpload').hidden=playSource!=='music';
 $('playFreq').value=Math.round(posAt(playShape.f)*1000);$('playFreqValue').textContent=full(playShape.f);
 $('playGain').value=playShape.g;$('playGainValue').textContent=(playShape.g>0?'+':'')+playShape.g.toFixed(1)+' dB';
 $('playQInfo').textContent='Proportional Q · '+playShape.q.toFixed(2)+' · narrows as gain increases';
 const b=playVocabulary(playShape.f),description=spectralDescription(playShape.f,playShape.g);$('playBand').textContent=b[2]+' · '+full(b[0])+'–'+full(Math.min(b[1],20000))+(description.kind?' · '+description.kind:'');
 $('playWords').textContent=description.words;
 $('playMeaning').textContent=description.meaning;
 $('playWords').style.color=playShape.g<0?'#70cdeb':'#c9ef4e';drawPlay();
}
function proportionalQ(gain){return .65*Math.pow(4,Math.abs(gain)/18)}
function changePlay(key,value){if(mode!=='play')return;playShape[key]=key==='f'?roundFrequency(clamp(value,...bounds),...bounds):clamp(Math.round(value*2)/2,-18,18);playShape.q=proportionalQ(playShape.g);if(playing==='target'||playing==='ref')setFilter(playing);refreshPlay()}
function choosePlaySource(source){if(playSource===source)return;stopAudio();playSource=source;refreshMode();refreshPlay()}
$('playNoiseBtn').onclick=()=>choosePlaySource('noise');$('playMusicBtn').onclick=()=>choosePlaySource('music');
$('randomPassage').onclick=()=>{
 const section=librarySection();if(!section)return;
 const previous=playing||pendingPlay||(mode==='play'?'target':'');stopAudio();advanceLibrary(section);$('audioError').textContent='';refreshMode();
 if(previous&&!isAnchor(previous))play(previous);
};
$('playMusicChoice').onchange=()=>{stopAudio();updatePersonalControls();refreshMode()};
$('playFile').onchange=()=>loadPersonal('playFile','playFileStatus','play');
$('playFreq').oninput=()=>changePlay('f',hzAt(Number($('playFreq').value)/1000));$('playGain').oninput=()=>changePlay('g',Number($('playGain').value));
$('playFlat').onclick=()=>changePlay('g',0);
for(const b of all('[data-play-step]'))b.onclick=()=>{const k=b.dataset.playStep,d=Number(b.dataset.dir);changePlay(k,k==='f'?playShape.f*2**(d/24):playShape.g+d*.5)};
function playPointer(e){if(mode!=='play'||!playGeom)return;const r=$('playGraph').getBoundingClientRect(),{x0,x1,y0,y1}=playGeom;playShape.f=roundFrequency(hzAt((e.clientX-r.left-x0)/(x1-x0)),...bounds);playShape.g=clamp(Math.round((18-36*(e.clientY-r.top-y0)/(y1-y0))*2)/2,-18,18);playShape.q=proportionalQ(playShape.g);if(playing==='target'||playing==='ref')setFilter(playing);refreshPlay()}
$('playGraph').onpointerdown=e=>{$('playGraph').setPointerCapture(e.pointerId);playPointer(e)};$('playGraph').onpointermove=e=>{if($('playGraph').hasPointerCapture(e.pointerId))playPointer(e)};
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>drawPlay()).observe($('playGraph'));else window.addEventListener('resize',drawPlay);


/* Timed challenges and matching local benchmarks. */
let testRun=null,testNotice='',testTimer=null,targeted=null,testHistory=[],testPrefs={},testFlashTimer=null;
function clearTestFlash(){if(testFlashTimer!==null)clearTimeout(testFlashTimer);testFlashTimer=null;const el=$('testFlash');el.className='test-flash';el.textContent='';el.removeAttribute('aria-label');if(!testActive())el.hidden=true}
function flashTestResult(correct){clearTestFlash();const el=$('testFlash');el.textContent=correct?'✓':'×';el.setAttribute('aria-label',correct?'Correct':'Incorrect');void el.offsetWidth;el.classList.add(correct?'flash-correct':'flash-wrong');testFlashTimer=setTimeout(clearTestFlash,550)}
try{testHistory=JSON.parse(localStorage.getItem('frequency-trainer-tests-v1')||'[]');if(!Array.isArray(testHistory))testHistory=[]}catch{}
try{testPrefs=JSON.parse(localStorage.getItem('frequency-trainer-test-prefs-v1')||'{}')||{}}catch{}
const testActive=()=>!!testRun&&['starting','running'].includes(testRun.status);
const testLocks=['difficulty','range','min','max','source','file','randomPassage','waveform','deviceBtn','deviceSettings','statsBtn'];
function testConfig(format,duration,level){
 return {mode,device,format,duration,level,range:$('range').value,bounds:selectedRange(),wave:mode==='tone'?toneType:null,source:mode==='boost'?$('source').value:null,personal:mode==='boost'&&$('source').value==='music'?personalName:null};
}
function benchmarkKey(c){return JSON.stringify([c.mode,c.device,c.format,c.duration,c.level,c.bounds,c.wave,c.source,c.personal])}
function configText(c){return [devices[c.device||'headphones'].name,full(c.bounds[0])+'–'+full(c.bounds[1]),c.mode==='tone'?c.wave+' wave':(c.source==='library'?'Random music':c.source==='music'?'Your recording':c.source+' noise')].join(' · ')}
function updateTestSetup(usePreference=false){
 const f=$('testFormat').value,opts=f==='timed'?[30,60,120,300]:[3,5,10,15,30],pref=testPrefs[mode]||{},prev=Number($('testDuration').value);
 $('testDuration').replaceChildren(...opts.map(v=>{const o=document.createElement('option');o.value=v;o.textContent=v+' seconds';return o}));
 $('testDuration').value=String(usePreference?(pref.format===f&&opts.includes(pref.duration)?pref.duration:f==='timed'?60:10):opts.includes(prev)?prev:f==='timed'?60:10);
 $('testDurationLabel').textContent=f==='timed'?'Total test time':'Time per frequency';
 $('testDurationHelp').textContent=f==='timed'?'The total time available. Every answer advances immediately.':'Each question advances when answered or when its timer expires.';
 $('testConfigSummary').textContent=configText(testConfig(f,+$('testDuration').value,+$('testDifficulty').value))+(mode==='boost'?' · Adjust boost and Q freely during the test.':' · Change audio settings outside this dialog.');
}
let savedTestConfigs=[];
function populateSavedTests(){const found=new Set();savedTestConfigs=testHistory.slice().reverse().filter(x=>x.config.mode===mode&&x.config.device===device&&(!x.config.personal||x.config.personal===personalName)).map(x=>x.config).filter(c=>{const k=benchmarkKey(c);if(found.has(k))return false;found.add(k);return true});const sel=$('savedTest');sel.replaceChildren();const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent='Choose a previous configuration';sel.append(placeholder);savedTestConfigs.forEach((c,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=(c.format==='timed'?'Timed ':'Paced ')+c.duration+'s · '+['Easy','Medium','Hard'][c.level]+' · '+configText(c);sel.append(o)});$('savedTestField').hidden=!savedTestConfigs.length;}
function openTestSetup(){
 if(!isTestMode()||testActive())return;stopAudio();const pref=testPrefs[mode]||{};
 populateSavedTests();$('testTitle').textContent=mode==='tone'?'Tone Test':'EQ Test';$('testFormat').value=pref.format||'timed';$('testDifficulty').value=String(pref.level??difficultyByMode[mode]);updateTestSetup(true);$('testDialog').showModal();
}
function unlockTimedTransport(){for(const id of ['target','ref','stop','a440'])$(id).disabled=false}
function renderTest(){
 const isTest=isTestMode(),active=isTest&&testActive(),r=testRun;
 $('testPanel').hidden=!isTest;$('testFlash').hidden=!isTest||(!active&&testFlashTimer===null);if(!isTest||(!active&&r?.status!=='finished'))clearTestFlash();$('targetedPanel').hidden=!(targeted&&mode===targeted.mode);
 for(const id of testLocks)$(id).disabled=active;
 if(!isTest)return;
 $('nextrow').hidden=true;$('auditionSection').hidden=true;$('difficultyField').hidden=true;$('scorePanel').hidden=true;
 $('testSetupBtn').hidden=active;$('testCancel').hidden=!active;$('testProgress').hidden=!active;
 $('testResults').hidden=!(r&&r.status==='finished');
 $('testClockLabel').textContent=r?(r.config.format==='timed'?'TIME LEFT':'TIME PER FREQUENCY'):'TEST';
 $('testClock').textContent=r&&r.status==='finished'?'Done':active?'Ready…':'—';
 $('testTally').textContent=active?(r.answers.length+1)+(r.config.format==='paced'?' / 20':''):'';
 $('testMessage').textContent=testNotice||(active?(mode==='boost'?'A440, replay, boost and Q are available throughout.':'A440 and replay are available throughout.'):r?.status==='finished'?'Repeat this benchmark or practice missed frequencies.':'Choose a format, duration and difficulty to begin.');
 $('target').disabled=!active||r.loading;$('ref').disabled=!active||r.loading;$('stop').disabled=!active||r.loading;$('a440').disabled=!!(active&&r.loading);
 all('#choices button').forEach(b=>b.disabled=!active||r.loading);
 if(active){$('round').textContent=String(r.answers.length+1).padStart(2,'0');tickTest(false)}
}
function cancelTest(message='Test cancelled.'){
 if(testTimer!==null)clearInterval(testTimer);testTimer=null;testRun=null;testNotice=message;stopAudio();unlockTimedTransport();renderTest();
}
function tickTest(advance=true){
 const r=testRun;if(!r||!testActive())return;
 if(r.loading&&(!r.deadline||r.config.format==='paced'))return;
 if(!r.deadline)return;
 const left=Math.max(0,r.deadline-performance.now()),seconds=Math.ceil(left/1000);
 $('testClock').textContent=seconds>=60?Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):seconds+'s';
 $('testProgress').value=left/(r.config.duration*1000);
 if(left<=0&&advance){if(r.config.format==='timed')finishTest();else if(!r.loading)testAnswer(null,true)}
}
async function prepareTestQuestion(r){
 if(testRun!==r||!testActive())return;
 r.loading=true;newRound(true);
 $('feedback').textContent='Listen and select the frequency.';
 await play('target');
 if(testRun!==r||!testActive())return;
 if(playing!=='target'){cancelTest('Audio could not start. Check the source and try again.');return}
 const now=performance.now();r.loading=false;r.status='running';r.questionStart=now;
 if(!r.deadline||r.config.format==='paced')r.deadline=now+r.config.duration*1000;
 renderTest();if(testTimer===null)testTimer=setInterval(()=>tickTest(),80);
}
function startTest(c){
 if(!isTestMode()||!device||testActive())return;
 if(c.mode==='boost'&&c.source==='music'&&!personalMusic){$('testConfigSummary').textContent='Load your recording in Training settings first.';return}
 if($('testDialog').open)$('testDialog').close();
 difficultyByMode[mode]=c.level;$('difficulty').value=String(c.level);
 testPrefs[mode]={format:c.format,duration:c.duration,level:c.level};try{localStorage.setItem('frequency-trainer-test-prefs-v1',JSON.stringify(testPrefs))}catch{}
 testNotice='';testRun={config:c,status:'starting',loading:true,answers:[],deadline:0,questionStart:0};$('testResults').replaceChildren();targetBins=[];prepareTestQuestion(testRun);
}
function testAnswer(f,timeout=false){
 const r=testRun;if(!r||r.status!=='running'||r.loading)return;
 const now=performance.now();
 if(now>=r.deadline&&!timeout){if(r.config.format==='timed'){finishTest();return}f=null;timeout=true}
 r.answers.push({target,guess:f,correct:f===target,response:timeout?r.config.duration:Math.max(0,(now-r.questionStart)/1000)});
 flashTestResult(f===target);
 if(r.config.format==='paced'&&r.answers.length>=20){finishTest();return}
 if(r.config.format==='timed'&&now>=r.deadline){finishTest();return}
 prepareTestQuestion(r);
}
function summaryFor(answers){
 const correct=answers.filter(a=>a.correct).length,missed=answers.filter(a=>a.guess===null).length,guessed=answers.filter(a=>a.guess!==null),errors=guessed.map(a=>12*Math.log2(a.guess/a.target));
 return {correct,wrong:answers.length-correct-missed,missed,accuracy:answers.length?Math.round(correct/answers.length*100):0,response:guessed.length?guessed.reduce((s,a)=>s+a.response,0)/guessed.length:null,error:errors.length?errors.reduce((s,v)=>s+Math.abs(v),0)/errors.length:null,bias:errors.length?errors.reduce((s,v)=>s+v,0)/errors.length:null};
}
function finishTest(){
 const r=testRun;if(!r||!testActive())return;
 if(testTimer!==null)clearInterval(testTimer);testTimer=null;r.status='finished';r.loading=false;stopAudio();r.date=Date.now();r.summary=summaryFor(r.answers);
 const entry={date:r.date,config:r.config,answers:r.answers,summary:r.summary};testHistory.push(entry);testHistory=testHistory.slice(-120);
 for(const a of r.answers)history.push({mode:r.config.mode,target:a.target,guess:a.guess,correct:a.correct,revealed:false});
 try{localStorage.setItem('frequency-trainer-tests-v1',JSON.stringify(testHistory));localStorage.setItem('frequency-trainer-results-v1',JSON.stringify(history))}catch{}
 $('feedback').textContent='Test complete.';renderTest();showTestResults(r);
}
function resultElement(tag,text,className){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(className)el.className=className;return el}
function showTestResults(r){
 const el=$('testResults'),s=r.summary,c=r.config;el.replaceChildren();
 el.append(resultElement('h3','Test results'),resultElement('small',configText(c)+' · '+['Easy','Medium','Hard'][c.level]+' · '+(c.format==='timed'?c.duration+'s total':c.duration+'s per question')));
 const grid=resultElement('div',undefined,'test-result-grid');
 for(const [label,val] of [['Correct',s.correct],['Incorrect',s.wrong],['Unanswered',s.missed],['Accuracy',r.answers.length?s.accuracy+'%':'—'],['Avg. response',s.response===null?'—':s.response.toFixed(1)+'s'],['Avg. error',s.error===null?'—':s.error.toFixed(1)+' st']]){const box=resultElement('div');box.append(resultElement('small',label),resultElement('strong',String(val)));grid.append(box)}el.append(grid);
 el.append(resultElement('small',s.bias===null?'No guesses to estimate bias.':'Average signed error: '+(Math.abs(s.bias)<.05?'near zero':Math.abs(s.bias).toFixed(1)+' semitones '+(s.bias>0?'high':'low'))+'.'));
 el.append(resultElement('h3','Frequency accuracy'));
 const heat=resultElement('div',undefined,'test-heatmap'),bands=[[20,125,'20–125'],[125,500,'125–500'],[500,2000,'500–2k'],[2000,5000,'2–5k'],[5000,20001,'5–20k']];
 for(const [lo,hi,label] of bands){const list=r.answers.filter(a=>a.target>=lo&&a.target<hi),n=list.filter(a=>a.correct).length,box=resultElement('div',undefined,'test-heatcell');box.style.background=list.length?'hsl('+Math.round(105*n/list.length)+' 38% 29%)':'#2b3032';box.append(resultElement('strong',list.length?Math.round(100*n/list.length)+'%':'—'),resultElement('small',label+' Hz'),resultElement('small',n+'/'+list.length));heat.append(box)}el.append(heat);
 const matched=testHistory.filter(x=>benchmarkKey(x.config)===benchmarkKey(c)),rank=x=>x.config.format==='timed'?x.summary.correct-x.summary.wrong/4:x.summary.accuracy;
 const best=[...matched].sort((a,b)=>rank(b)-rank(a)||b.summary.accuracy-a.summary.accuracy)[0];
 el.append(resultElement('h3','Benchmark history'),resultElement('small',matched.length+' completed test'+(matched.length===1?'':'s')+' with matching settings. '+(best?'Personal best: '+best.summary.correct+' correct · '+best.summary.accuracy+'% accuracy.':'')));
 const historyList=resultElement('div',undefined,'test-history');
 for(const x of matched.slice(-8).reverse()){const line=resultElement('div');line.append(resultElement('span',new Date(x.date).toLocaleDateString()),resultElement('span',x.summary.correct+' correct'),resultElement('strong',x.summary.accuracy+'%'));historyList.append(line)}el.append(historyList);
 const buttons=resultElement('div',undefined,'test-result-actions'),repeat=resultElement('button','Repeat benchmark','primary'),focus=resultElement('button','Train my weaknesses','outline');
 repeat.onclick=()=>{restoreTestConfig(c);testRun=null;startTest(c)};
 focus.disabled=!r.answers.some(a=>!a.correct);focus.onclick=()=>beginTargeted(r);buttons.append(repeat,focus);el.append(buttons);
}
function restoreTestConfig(c){
 if(c.mode==='tone')toneType=c.wave;else{$('source').value=c.source;updatePersonalControls()}
 $('range').value=c.range;if(c.range==='custom'){$('min').value=c.bounds[0];$('max').value=c.bounds[1]}$('custom').hidden=c.range!=='custom';
}
function beginTargeted(r){
 const c=r.config,centers=[...new Set(r.answers.filter(a=>!a.correct).map(a=>a.target))];if(!centers.length)return;
 restoreTestConfig(c);testRun=null;testNotice='';unlockTimedTransport();mode=c.mode==='tone'?'practiceTone':'practice';targeted={mode,centers,bag:[]};
 difficultyByMode[mode]=c.level;updateDifficulty();if(c.mode==='boost')gainByMode[mode]=+$('gain').value;newRound();
}
$('testSetupBtn').onclick=openTestSetup;$('testClose').onclick=()=>$('testDialog').close();$('testCancel').onclick=()=>cancelTest();
$('savedTest').onchange=()=>{if($('savedTest').value==='')return;const c=savedTestConfigs[+$('savedTest').value];if(!c)return;restoreTestConfig(c);$('testFormat').value=c.format;$('testDifficulty').value=String(c.level);updateTestSetup();$('testDuration').value=String(c.duration);$('testConfigSummary').textContent=configText(c)+' · Restored benchmark settings.';refreshMode()};
$('testFormat').onchange=()=>updateTestSetup();$('testDifficulty').onchange=()=>updateTestSetup();$('testStart').onclick=()=>startTest(testConfig($('testFormat').value,+$('testDuration').value,+$('testDifficulty').value));
$('endTargeted').onclick=()=>{targeted=null;newRound()};

$('resetAllData').onclick=()=>{
 if(!confirm('Reset ALL Frequency Trainer data on this browser? This permanently clears learning progress, test results, benchmarks, saved settings and the current uploaded audio. Other devices and downloaded demo audio are unaffected.'))return;
 try {
  for(const key of ["frequency-trainer-learning-v1","frequency-trainer-harmonic-root","frequency-trainer-results-v1","frequency-trainer-tests-v1","frequency-trainer-test-prefs-v1"])localStorage.removeItem(key);
 }catch(e){$('resetAllStatus').textContent='Could not clear all browser storage. Check your browser settings and try again.';return}
 stopAudio();location.reload();
};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(testActive())cancelTest('Test cancelled when the page was hidden.');stopAudio()}scheduleLibraryPreload()});window.addEventListener('pagehide',()=>{if(testActive())cancelTest();stopAudio()});$('deviceBtn').onclick=openDevices;$('deviceSettings').onclick=openDevices;all('[data-device]').forEach(b=>b.onclick=()=>selectDevice(b.dataset.device));$('deviceDialog').addEventListener('cancel',e=>{if(!device)e.preventDefault()});updatePersonalControls();updateDifficulty();updateScores();refreshRanges();openDevices();scheduleLibraryPreload();
