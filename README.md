# TermoScan

TermoScan je spletna aplikacija za podjetje, ki z droni s termalno kamero pregleduje teren. Termalna kamera zazna toploto živali, zato jih lahko najdemo tudi takrat, ko jih s prostim očesom ne vidimo, na primer v visoki travi, v gozdu ali ponoči. Podjetje ponuja pregled travnikov pred košnjo, pregled gozdov pred lovom, iskanje pobeglih živali in termalni pregled objektov.

V aplikaciji si stranka ogleda storitve, odda naročilo, spremlja, kaj se z njim dogaja, in na koncu dobi poročilo s posnetki. Podjetje pa na enem mestu vidi vsa naročila in jih lahko ureja.

Aplikacija je narejena v Angularju. V tej vaji delam samo čelni del, zaledni del v Node.js in podatkovna baza bosta dodana kasneje.


## Problem

Podjetje zdaj naročila sprejema po telefonu in po e-pošti. Stranke zato pogosto ne vedo, katere storitve sploh obstajajo in koliko stanejo. Lokacijo je po telefonu težko natančno opisati, zato pride do napak in dodatnih klicev. Ko stranka nekaj naroči, ne ve, ali je naročilo potrjeno in kdaj bo pregled opravljen. Posnetke in ugotovitve po pregledu dobi posebej po e-pošti, kjer se hitro izgubijo. Tudi podjetje nima dobrega pregleda nad tem, katera naročila čakajo in kdaj so pregledi.

Pri teh storitvah je čas pogosto pomemben. Pri košnji vsako leto umre veliko srnjačkov, ki se skrivajo v travi, lovci težko vedo, kje je divjad, pobeglo žival pa je ponoči skoraj nemogoče najti brez termalne kamere. Zato mora biti naročanje čim hitrejše in enostavnejše.


## Ciljna skupina

Aplikacijo bodo največ uporabljali kmetje, ki želijo pred košnjo pregledati travnik, in lovci ter lovske družine, ki potrebujejo pregled revirja ali pomoč pri iskanju obstreljene divjadi. Uporabljali jo bodo tudi lastniki živali, ki jim je pobegnil pes, konj ali govedo, in lastniki hiš, ki želijo preveriti, kje hiša izgublja toploto.




## Načrtovane funkcionalnosti

Prijava in uporabniški račun:
- registracija novega uporabnika
- prijava z e-pošto in geslom
- odjava

Storitve:
- seznam vseh storitev z opisom in okvirno ceno
- iskanje storitev in filtriranje po vrsti (lov, živali, košnja, objekti)
- stran s podrobnostmi posamezne storitve in slikami

Naročanje:
- naročilo pregleda v treh korakih: izbira storitve, lokacija in termin
- označevanje lokacije na zemljevidu
- prikaz ocenjene cene med naročanjem

Moja naročila:
- seznam vseh naročil uporabnika
- status vsakega naročila (oddano, potrjeno, opravljeno)
- poročilo opravljenega pregleda s termalnimi posnetki, ugotovitvami in podatki o letu

Administracija:
- pregled novih naročil ter njihovo potrjevanje ali zavračanje
- seznam vseh naročil s filtri
- koledar pregledov
- hiter pregled osnovnih podatkov (nova naročila, pregledi v tednu)

Informacijske strani:
- domača stran s predstavitvijo podjetja
- stran O nas
- stran Kontakt s kontaktnimi podatki


## Uporabniške vloge in pravice

V aplikaciji bodo tri vloge.

Obiskovalec je nekdo, ki ni prijavljen. Lahko si ogleda domačo stran, seznam storitev in podrobnosti storitev ter strani O nas in Kontakt. Naročila ne more oddati, lahko pa se registrira ali prijavi.

Uporabnik je prijavljena stranka. Lahko naredi vse, kar lahko obiskovalec, poleg tega pa lahko odda naročilo, vidi seznam svojih naročil in njihov status ter odpre poročila o opravljenih pregledih. Vidi samo svoja naročila, ne pa naročil drugih uporabnikov. Iz računa se lahko odjavi.

Administrator je zaposleni v podjetju. Ima dostop do posebnega dela aplikacije, kjer vidi vsa naročila vseh uporabnikov, nova naročila potrdi ali zavrne in ima pregled nad koledarjem pregledov. Ureja lahko tudi seznam storitev.

## Podatkovni model

Podatkov aplikacija zaenkrat ne shranjuje, ker zalednega dela še ni. Načrtovana baza bo imela pet glavnih tabel.

Uporabnik: ime, priimek, e-pošta, geslo (shranjeno šifrirano), telefon in vloga (uporabnik ali administrator).

Storitev: naziv, opis, vrsta (košnja, lov, živali, objekti), cena na hektar in slike.

Naročilo: kateri uporabnik ga je oddal, katera storitev je izbrana, točke označenega območja na zemljevidu, površina, ocenjena cena, želeni termin, opomba, datum oddaje in status (oddano, potrjeno, opravljeno).

Poročilo: h kateremu naročilu spada, datum in čas leta, ugotovitve ter podatki o letu (trajanje, višina leta, pregledana površina).

Posnetek: h kateremu poročilu spada, slika in kratek opis.

Povezave: en uporabnik ima lahko več naročil, ena storitev je lahko v več naročilih, vsako opravljeno naročilo ima eno poročilo, eno poročilo pa ima več posnetkov.


## Uporabljene tehnologije in knjižnice

- Angular 21 (TypeScript, HTML, SCSS)
- Angular Material: vnosna polja, gumbi in preklopni gumbi
- Font Awesome (`@fortawesome/angular-fontawesome`): ikone, uvožene v TypeScript
- Leaflet: zemljevid za označevanje območja pri naročilu
- Git in GitHub za shranjevanje kode
- Trello za načrtovanje in spremljanje nalog


## Namestitev in zagon

Na računalniku morata biti nameščena Node.js in Angular CLI.

```
git clone https://github.com/alekskropfl-commits/termoscan.git
cd termoscan
npm install
ng serve
```


## Dnevnik dela

### 1. teden (4. 11. – 10. 11. 2026)

Načrtovano: izbira ideje in imena, opis problema, namena in ciljne skupine, načrt funkcionalnosti, vlog in podatkov, osnutki zaslonov, hierarhija komponent, razdelitev dela po tednih in začetni Angular projekt.

Narejeno: izbral sem idejo za aplikacijo TermoScan in napisal opis problema, ciljne skupine, funkcionalnosti in vlog. Narisal sem osnutke šestih zaslonov in jih izvozil v PDF. Hierarhijo komponent sem narisal na roko, tako da ima vsaka stran svojo mapo, podkomponente pa so v mapi nadrejene komponente. Ustvaril sem repozitorij na GitHubu in naloge razdelil po tednih.

Težave: osnutkov nisem mogel narisati neposredno v Figmi, ker brezplačen račun tega ne dovoljuje, zato sem jih naredil drugače in izvozil v PDF. Hierarhijo komponent sem moral nekajkrat popraviti, preden je bila jasna.

Kaj sledi: ustvariti komponente z Angular CLI ter narediti glavo, nogo in osnovne prikaze strani.



### 2. teden (11. 11. – 17. 11. 2026)

Načrtovano: ustvariti komponente z Angular CLI, narediti glavo, navigacijo in nogo, komponente povezati s selektorji in pripraviti osnovne prikaze glavnih strani. 

Narejeno:

Projekt sem ustvaril z Angular CLI 20 in ga povezal z repozitorijem na GitHubu, tako da lahko delam na dveh računalnikih.

Glava je sestavljena iz komponent `header`, `header-btn-container` in `header-btn`. Gumb v glavi prejme besedilo in povezavo prek `input()`, zato sem isto komponento uporabil za vse gumbe v navigaciji. Naredil sem tudi nogo in poti za strani domov, storitve, naročilo, moja naročila in poročilo.

Domača stran ima uvodni del (`home-hero` z gumboma) in seznam storitev (`home-service-container`). Kartica storitve (`service-card`) prejme naslov, opis in ceno, zato sem jo uporabil na domači strani in na strani s storitvami. Na strani s storitvami je še okvir s kontaktom (`service-help`), ki ga uporabljam tudi na strani z naročili.

Stran za naročilo sem naredil bolj, kot je bilo načrtovano za ta teden. Naročilo poteka v treh korakih (storitev, lokacija, termin), med katerimi se premikaš z gumboma Naprej in Nazaj. Na desni je zemljevid (knjižnica Leaflet), na katerem s kliki označiš območje pregleda. Aplikacija izračuna površino in ocenjeno ceno, zemljevid pa lahko preklopiš na satelitski posnetek. Podatke o naročilu hranim v skupni storitvi `BookingState`, ki jo uporabljajo vse komponente na tej strani. 

Stran Moja naročila ima zavihka za aktivna in opravljena naročila. Komponenta `order` prikaže eno naročilo in njegov status. Statuse sem poenostavil na tri: oddano, potrjeno in opravljeno.

Poročilo pregleda ima galerijo termalnih posnetkov, ugotovitve in podatke o letu. Gumb za prenos poročila odpre tiskanje, kjer se poročilo shrani kot PDF.

Težave: npm se v PowerShellu ni zagnal zaradi nastavitev za skripte, zato sem moral spremeniti pravila izvajanja. Git na računalniku ni bil nameščen, kasneje pa push ni uspel, ker sem na drugem računalniku naredil spremembe, ki jih še nisem imel, zato sem moral najprej narediti pull. Leaflet sem najprej namestil v napačno mapo, zato se slog zemljevida ni naložil.
Kaj sledi: obrazca za prijavo in registracijo, strani O nas in Kontakt, barvna shema in prikaz na telefonu.


### 3. teden (18. 11. – 24. 11. 2026)

Načrtovano: obrazca za prijavo in registracijo, strani O nas in Kontakt, enotne barve in pisave ter prikaz na različnih velikostih zaslona.

Narejeno:

Naredil sem obrazca za prijavo in registracijo. Ker se oznaka in vnosno polje ponavljata, sem iz njiju naredil skupno komponento `form-field`, ki prejme oznako, vrsto polja in namig. Uporabljam jo v prijavi, registraciji in na strani Kontakt. Slog, ki je enak za prijavo in registracijo, sem dal v `styles.scss`, da ga ne pišem dvakrat. Obrazca sta zaenkrat samo vizualna.

Dodal sem strani O nas in Kontakt. Do njiju prideš s povezavami v nogi. Na strani Kontakt so kontaktni podatki in obrazec za sporočilo.

Določil sem barvno shemo in preveril vse datoteke SCSS, da ne uporabljajo drugih barv. Pisava je nastavljena samo enkrat v `styles.scss`. Barvno shemo sem opisal v README.

Uredil sem prikaz na različnih zaslonih. Na telefonu se gumbi v glavi skrijejo za gumb, ki odpre meni. Naslovi se zmanjšajo s `clamp()`, robovi strani so manjši, mreže pa se postavijo v en stolpec. Na širokem monitorju je vsebina široka največ 1280 px in postavljena na sredino, da se strani ne raztegnejo čez cel zaslon.

Nadgradil sem tudi zemljevid pri naročilu, kar ni bilo v načrtu. Zemljevid je na računalniku večji in ima celozaslonski način. Točke območja je mogoče premikati z vlečenjem, posamezno točko izbrisati z desnim klikom ali z gumbom Razveljavi zadnjo. Na satelitski posnetek lahko vklopim ceste ter meje in imena krajev, kot dodatno podlago pa sem dodal topografsko karto z imeni vrhov.

Težave: na registraciji je polje Priimek segalo čez okvir, ker ima vnosno polje v brskalniku privzeto najmanjšo širino. Popravil sem ga z `width: 100%` in `min-width: 0`. Na širokem monitorju so bile vse strani raztegnjene, kar sem rešil z največjo širino vsebine. Točke na zemljevidu najprej niso dobile mojega sloga, ker jih ustvari Leaflet in ne Angular, zato slogi komponente zanje ne veljajo. Slog sem moral prestaviti v `styles.scss`. 

Kaj sledi: odpraviti podvajanje kode in narediti skupne komponente.

### 4. teden (25. 11. – 1. 12. 2026)

Načrtovano: pregledati strukturo komponent, odpraviti podvajanje HTML in CSS kode, izdelati dodatne skupne komponente, izboljšati odzivnost.

Narejeno:

Oznako statusa naročila, ki je bila napisana v `order` in v `order-report`, sem prestavil v novo komponento `status-badge`.

Komponenti `orders-container` in `order-container` sta bili enaki, zato sem obdržal samo prvo in jo uporabil v Mojih naročilih in v administraciji.

Iz postavitve administracije (stranski meni levo, vsebina desno) sem naredil komponento `admin-layout`. Vanjo stran administracije napiše samo svojo vsebino, postavitev pa je zapisana enkrat.

Bel okvir z robom in zaobljenimi vogali se je ponavljal v več kot desetih komponentah. Naredil sem skupni razred `.card` v `styles.scss` in ga dodal vsem okvirjem. Pri tem sem poenotil zaobljenost vogalov.

Barvno shemo sem preveril v vseh datotekah in odstranil barve, ki niso bile v njej, ter ostanek statusa V izvedbi. Navpični drsnik sem naredil tanjši in v barvah aplikacije.

Težave: ko sem odstranil `order-container`, sem moral popraviti uvoze in selektorje na vseh straneh, ki so ga uporabljale. Pri uvedbi razreda `.card` sem moral iz posameznih komponent odstraniti stare sloge za okvir, da se niso prekrivali.
Kaj sledi: dodati Angular Material in ikone Font Awesome.

## Angular komponente

Aplikacija ima 46 lastnih komponent. Vsaka stran ima svojo mapo.

Glava (`header`) ima gumbe za navigacijo (`header-btn-container`, `header-btn`). Gumb prejme besedilo in povezavo, zato je ena komponenta uporabljena za vse gumbe. Noga (`footer`) ima povezave na O nas in Kontakt.

Domača stran (`home`) je sestavljena iz uvodnega dela z gumboma (`home-hero`, `hero-btn-container`, `hero-btn`) in seznama storitev (`home-service-container`).

Stran s storitvami (`service`) prikaže vse storitve s kartico `service-card` in okvir s kontaktom (`service-help`). Podrobnosti storitve (`service-details`) se odprejo na poti `storitve/:id` in prikažejo opis, slike ter gumb za naročilo glede na izbrano storitev.

Naročilo pregleda (`book`) ima prikaz korakov (`booking-steps`, `booking-step`), opis trenutnega koraka (`booking-description`), povzetek s ceno (`booking-sum`), gumba Naprej in Nazaj (`booking-btn-container`) ter zemljevid (`booking-location`) z gumbi za približanje (`location-zoom`). Podatke o naročilu si delijo prek storitve `BookingState`.

Moja naročila (`my-orders`) imajo zavihka (`orders-tab`) in seznam naročil (`orders-container`, `order`). Poročilo (`order-report`) ima galerijo posnetkov (`report-galery`), ugotovitve (`report-data`) in podatke o letu (`flight-data`).

Prijava, registracija, Kontakt in O nas so samostojne strani (`login`, `register`, `contact`, `about`).

Administracija ima skupno postavitev s stranskim menijem (`admin-layout`, `admin-side-panel`). Nadzorna plošča (`admin-control-panel`) prikazuje hitre podatke (`admin-fast-info`), nova naročila (`admin-new-orders-container`) in koledar (`admin-calendar`). Stran z vsemi naročili (`admin-orders`) ima filtre in iskanje (`orders-filters`).

Komponente, ki jih uporablja več strani:
- `form-field`: vnosno polje z oznako, v prijavi, registraciji in Kontaktu
- `status-badge`: oznaka statusa, v naročilu in poročilu
- `service-card`: kartica storitve, na domači strani in strani s storitvami
- `orders-container` in `order`: seznam naročil, v Mojih naročilih in administraciji
- `service-help`: okvir s kontaktom, na strani s storitvami in v Mojih naročilih


### 5. teden (2. 12. – 8. 12. 2026)

Načrtovano: dodati Angular Material in uporabiti vsaj štiri njegove komponente ter dodati ikone Font Awesome.

Narejeno:

Angular Material sem namestil z ukazom `ng add @angular/material`. V `styles.scss` sem privzeto modro barvo zamenjal z oranžno iz barvne sheme, da se Material ujema s preostalo aplikacijo.

Skupno komponento `form-field` sem predelal tako, da uporablja `MatFormField` in `MatInput`. Ker to komponento uporabljajo prijava, registracija in Kontakt, so se polja spremenila v vseh treh obrazcih hkrati. Oznaka je zdaj v okvirju polja in se ob kliku premakne nad polje.

Zavihka Aktivna in Opravljena v Mojih naročilih (`orders-tab`) sem naredil z `MatButtonToggle`.

Gumbe pri prijavi, registraciji, kontaktu in naročilu sem zamenjal z gumbi iz Materiala (`MatButton`). Pri naročilu je gumb Nazaj obrobljen, gumb Naprej pa poln in onemogočen, dokler trenutni korak ni izpolnjen. Višino, zaobljenost in barve gumbov sem nastavil v `styles.scss`, da so enaki povsod.

Ikon Font Awesome v tem tednu nisem dodal, zato sem jih prestavil v naslednji teden.

Kaj sledi: dodati ikone Font Awesome, preveriti aplikacijo na računalniku in telefonu, dokončati README in oddati nalogo.

### 6. teden (9. 12. – 15. 12. 2026)

Načrtovano: dodati ikone Font Awesome, preveriti delovanje aplikacije, dokončati README in oddati nalogo.

Narejeno:

Namestil sem Font Awesome. Ikone uvozim v datoteki `.ts` in jih prikažem s komponento `<fa-icon>`. Na zemljevidu so ikone za približanje, oddaljitev in celozaslonski način (`faPlus`, `faMinus`, `faExpand`), v glavi je ikona za meni na telefonu (`faBars`), na strani Kontakt pa so ikone ob telefonu, e-pošti, naslovu in delovnem času (`faPhone`, `faEnvelope`, `faLocationDot`, `faClock`).

Na telefonu sem popravil zemljevid. Gumbi so se prekrivali, zato sem skril namig, zemljevid naredil visok 60 % zaslona, izbiro podlage pa skril v gumb levo zgoraj.

Težave: ikone v gumbih na zemljevidu niso bile na sredini. Popravil sem jih tako, da imata gumb in ikona `display: flex`.

Preveril sem, da se projekt prevede brez napak (`ng build`), in pregledal vse strani na računalniku in telefonu. Dopolnil sem README s podatkovnim modelom, opisom komponent, navodili za zagon in načrtom nadaljnjega razvoja.
Kaj sledi: zaledni del v Node.js, podatkovna baza in prava prijava, kot je opisano v razdelku o nadaljnjem razvoju.

## Kaj še ni narejeno in nadaljnji razvoj

Aplikacija je zaenkrat samo čelni del. Vsi podatki so zapisani neposredno v komponentah, obrazci pa ničesar ne pošiljajo.

V nadaljevanju bom:
- naredil zaledni del v Node.js z REST API-jem in ga povezal s podatkovno bazo po zgornjem podatkovnem modelu,
- naredil pravo registracijo, prijavo in odjavo s šifriranimi gesli,
- dodal avtorizacijo, tako da bo administracija dostopna samo administratorju, Moja naročila pa samo prijavljenemu uporabniku,
- shranjeval naročilo skupaj z označenim območjem na zemljevidu,
- naredil potrjevanje in zavračanje naročil v administraciji, da se status res spremeni,
- omogočil nalaganje posnetkov v poročilo,
- dodal preverjanje vnosov v obrazcih in obvestila po e-pošti ob spremembi statusa,
