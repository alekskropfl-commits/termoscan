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
- status vsakega naročila (oddano, potrjeno, v izvedbi, zaključeno)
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
