---
tags:
  - Pilv
  - AWS
---

# Loeng: mis on pilv

DevOps Lite kursusel töötasid kooli Proxmoxi virtuaalmasinates, mille keegi oli enne sinu jaoks valmis teinud. Pilves teed masina ise mõne minutiga, maksad ainult töötatud aja eest ja kustutad selle, kui seda enam vaja ei ole. Täna vaatad, mis teeb teenusest pilve, mille poolest pilv erineb oma serveriruumist ja kes on kolm suurt pakkujat.

??? abstract "Õpiväljundid"
    Pärast loengut ja praktikumi oskad:

    - selgitada pilve viie omaduse abil, mis on pilv ja mis ei ole;
    - võrrelda oma serveriruumi ja pilve kulu, vastutuse ja kontrolli järgi;
    - eristada IaaS-i, PaaS-i ja SaaS-i ning öelda, mida igaühe puhul ise haldad;
    - nimetada kolm suurt pakkujat ja nende teenuste vasteid;
    - valida regiooni ja selgitada, miks masinad jaotatakse käideldavustsoonidesse;
    - öelda, mille eest pilves maksad ja kuidas Free plan kulu piirab.

## 1. Mis on pilv ja mis ei ole

Sõna „pilv“ on suuresti turundus. Selle taga on **andmekeskused**: hooned, kus on tuhandeid serveririiuleid, igas riiulis kümneid servereid, ning oma vool, jahutus ja võrk. Server on tavaline arvuti, mis on lame, et seda saaks riiulisse virnastada, ja mida hallatakse võrgu kaudu ilma ekraanita.

Pilve juures on uus see, et kindlat serverit ei rendi. Rendid arvutusvõimsust ja salvestusruumi ning ei tea, milline füüsiline server sinu päringule vastab. Kui ketas või server läheb katki, vahetab selle pakkuja ja sinu masin käivitub teises serveris.

USA standardiinstituudi NIST definitsiooni järgi on **pilvandmetöötlus** mudel, kus arvutusressursid on võrgu kaudu kättesaadavad ühisest varust ning neid saab kiiresti võtta ja vabastada ([NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final)). Definitsioonis on viis omadust ja pilveks loetakse teenust, millel on kõik viis.

??? note "Tabel 1.1. Pilve viis omadust"
    | Omadus | Mida see tähendab | Näide AWS-is |
    |---|---|---|
    | Iseteenindus | Ressursi võtad ise, keegi ei pea sinu tellimust käsitsi täitma | Vajutad **Launch instance** ja masin on minuti pärast olemas |
    | Ligipääs võrgu kaudu | Teenust kasutad brauserist, käsurealt või programmist | Konsool, `aws` käsk, Pythoni teek boto3 |
    | Ühine ressursivaru | Sama riistvara jagavad paljud kliendid, kes üksteist ei näe | Sinu masin töötab füüsilises serveris koos teiste klientide masinatega |
    | Kiire elastsus | Ressurssi saab kiiresti juurde võtta ja ära anda | Kümme masinat tunniks ja siis jälle üks |
    | Mõõdetud kasutus | Kasutust mõõdetakse ja arvestatakse sekundi või gigabaidi kaupa | Arvel on masina tunnid ja salvestatud gigabaidid |

Kõik, mis on „internetis“, ei ole pilv. Kui rendid serveriruumist füüsilise serveri ja selle paigaldamine võtab nädala, pole iseteenindust ega elastsust. Kooli Proxmox vastab enamikule omadustest: masina saab luua veebiliidesest ja API kaudu. Mõõdetud kasutust ja arveldamist seal aga ei ole, ja varu on piiratud kooli serveritega.

??? question "Kontrolli ennast"
    Ettevõte rendib veebimajutusest serveri kuutasuga. Serveri suurendamiseks tuleb saata e-kiri ja oodata kaks päeva. Milline pilve omadus puudub?

    ??? success "Vastus"
        Puuduvad iseteenindus ja kiire elastsus. Ressurssi ei saa ise juurde võtta ja muudatus võtab päevi.

## 2. Oma serveriruum ja pilv

Oma serveriruumis ostab ettevõte serverid ette, tavaliselt viieks kuni seitsmeks aastaks. Raha kulub enne, kui teenus tööle läheb, ja serverid tuleb osta suurima koormuse jaoks. Pilves makstakse kasutuse eest ja võimsust saab juurde võtta siis, kui seda on vaja.

??? note "Tabel 2.1. Oma serveriruum ja pilv"
    | | Oma serveriruum | Pilv |
    |---|---|---|
    | Kulu | Suur ostukulu ette, siis elekter, jahutus ja hooldus | Igakuine arve kasutuse järgi |
    | Võimsus | Ostetakse suurima koormuse jaoks, enamiku ajast osa seisab | Võetakse juurde ja antakse ära vastavalt koormusele |
    | Uus server | Nädalad: tellimine, tarne, paigaldus | Minutid |
    | Vastutus | Kõik on sinu: riistvara, võrk, ruum, varundus | Jagatud: pakkuja vastutab riistvara ja andmekeskuse eest |
    | Kontroll | Täielik: tead, kus andmed on ja mis riistvara see on | Väiksem: valid regiooni, aga riistvara ei näe |
    | Sõltuvus | Riistvaratootjast | Pakkuja teenustest, teise pakkuja juurde kolimine võtab aega |

Pilv ei ole alati odavam. Pidevalt sama koormusega süsteem võib oma serveris maksta vähem, eriti kui serverid ja oskused on juba olemas. Pilv võidab siis, kui koormus kõigub, teenus peab kiiresti valmima või ettevõttel pole serveriruumi hoidmiseks inimesi. Paljud ettevõtted kasutavad mõlemat korraga ja seda nimetatakse **hübriidpilveks**.

??? note "Tabel 2.2. Avalik, privaatne ja hübriidpilv"
    | Mudel | Kes kasutab | Näide |
    |---|---|---|
    | Avalik pilv | Kõik kliendid jagavad pakkuja taristut | AWS, Azure, Google Cloud |
    | Privaatne pilv | Üks organisatsioon, pilve omadustega oma taristu | Kooli Proxmox koos API ja iseteenindusega |
    | Hübriidpilv | Osa süsteemist oma serveriruumis, osa avalikus pilves, ühendatud võrguga | Andmebaas oma serveriruumis, veebileht pilves |

??? question "Olukord: uued serverid või pilv"
    Ettevõtte serverid on kümme aastat vanad ja muutuvad aeglaseks. Juhtkond arutab, kas osta uued serveririiulid või kolida pilve. Mis argumendid räägivad pilve poolt ja mis vastu?

    ??? success "Mõned argumendid"
        **Poolt:** suurt ostukulu ei ole, riistvara vahetamine on pakkuja mure, võimsust saab koormuse järgi muuta, uue teenuse saab käivitada päevadega.

        **Vastu:** igakuine arve kasvab koos kasutusega, kolimine võtab aega ja vajab uusi oskusi, andmed on teise ettevõtte andmekeskuses, mõne teenuse juurest on raske teise pakkuja juurde liikuda.

        Sageli on vastus hübriid: mis kõigub või vajab kiirust, läheb pilve, mis on stabiilne ja tundlik, jääb esialgu oma serverisse.

## 3. IaaS, PaaS ja SaaS

Pilveteenused jagatakse kolme mudelisse selle järgi, kui suure osa haldab pakkuja. **IaaS** annab virtuaalmasina, võrgu ja ketta, operatsioonisüsteemi ja rakenduse haldad ise. **PaaS** haldab ka operatsioonisüsteemi ja käituskeskkonda, sina annad ainult rakenduse koodi. **SaaS** on valmis rakendus, mida kasutad brauseris.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 310" role="img" aria-label="Kes mida haldab: oma serveriruumis kõike ise, IaaS-is alates operatsioonisüsteemist, PaaS-is ainult rakendust ja andmeid, SaaS-is mitte midagi" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="90.0" y="24" text-anchor="middle">Oma serveriruum</text>
<rect class="hi" x="10" y="40" width="160" height="32" rx="6"/><text class="b" x="90.0" y="61.0" text-anchor="middle">Rakendus</text>
<rect class="hi" x="10" y="78" width="160" height="32" rx="6"/><text class="b" x="90.0" y="99.0" text-anchor="middle">Andmed</text>
<rect class="hi" x="10" y="116" width="160" height="32" rx="6"/><text class="b" x="90.0" y="137.0" text-anchor="middle">Käituskeskkond</text>
<rect class="hi" x="10" y="154" width="160" height="32" rx="6"/><text class="b" x="90.0" y="175.0" text-anchor="middle">Operatsioonisüsteem</text>
<rect class="hi" x="10" y="192" width="160" height="32" rx="6"/><text class="b" x="90.0" y="213.0" text-anchor="middle">Virtualiseerimine</text>
<rect class="hi" x="10" y="230" width="160" height="32" rx="6"/><text class="b" x="90.0" y="251.0" text-anchor="middle">Riistvara ja võrk</text>
<text class="t" x="260.0" y="24" text-anchor="middle">IaaS</text>
<rect class="hi" x="180" y="40" width="160" height="32" rx="6"/><text class="b" x="260.0" y="61.0" text-anchor="middle">Rakendus</text>
<rect class="hi" x="180" y="78" width="160" height="32" rx="6"/><text class="b" x="260.0" y="99.0" text-anchor="middle">Andmed</text>
<rect class="hi" x="180" y="116" width="160" height="32" rx="6"/><text class="b" x="260.0" y="137.0" text-anchor="middle">Käituskeskkond</text>
<rect class="hi" x="180" y="154" width="160" height="32" rx="6"/><text class="b" x="260.0" y="175.0" text-anchor="middle">Operatsioonisüsteem</text>
<rect class="ok" x="180" y="192" width="160" height="32" rx="6"/><text class="b" x="260.0" y="213.0" text-anchor="middle">Virtualiseerimine</text>
<rect class="ok" x="180" y="230" width="160" height="32" rx="6"/><text class="b" x="260.0" y="251.0" text-anchor="middle">Riistvara ja võrk</text>
<text class="t" x="430.0" y="24" text-anchor="middle">PaaS</text>
<rect class="hi" x="350" y="40" width="160" height="32" rx="6"/><text class="b" x="430.0" y="61.0" text-anchor="middle">Rakendus</text>
<rect class="hi" x="350" y="78" width="160" height="32" rx="6"/><text class="b" x="430.0" y="99.0" text-anchor="middle">Andmed</text>
<rect class="ok" x="350" y="116" width="160" height="32" rx="6"/><text class="b" x="430.0" y="137.0" text-anchor="middle">Käituskeskkond</text>
<rect class="ok" x="350" y="154" width="160" height="32" rx="6"/><text class="b" x="430.0" y="175.0" text-anchor="middle">Operatsioonisüsteem</text>
<rect class="ok" x="350" y="192" width="160" height="32" rx="6"/><text class="b" x="430.0" y="213.0" text-anchor="middle">Virtualiseerimine</text>
<rect class="ok" x="350" y="230" width="160" height="32" rx="6"/><text class="b" x="430.0" y="251.0" text-anchor="middle">Riistvara ja võrk</text>
<text class="t" x="600.0" y="24" text-anchor="middle">SaaS</text>
<rect class="ok" x="520" y="40" width="160" height="32" rx="6"/><text class="b" x="600.0" y="61.0" text-anchor="middle">Rakendus</text>
<rect class="ok" x="520" y="78" width="160" height="32" rx="6"/><text class="b" x="600.0" y="99.0" text-anchor="middle">Andmed</text>
<rect class="ok" x="520" y="116" width="160" height="32" rx="6"/><text class="b" x="600.0" y="137.0" text-anchor="middle">Käituskeskkond</text>
<rect class="ok" x="520" y="154" width="160" height="32" rx="6"/><text class="b" x="600.0" y="175.0" text-anchor="middle">Operatsioonisüsteem</text>
<rect class="ok" x="520" y="192" width="160" height="32" rx="6"/><text class="b" x="600.0" y="213.0" text-anchor="middle">Virtualiseerimine</text>
<rect class="ok" x="520" y="230" width="160" height="32" rx="6"/><text class="b" x="600.0" y="251.0" text-anchor="middle">Riistvara ja võrk</text>
<rect class="hi" x="150" y="282" width="18" height="14" rx="3"/><text class="s" x="176" y="294" text-anchor="start">haldad ise</text>
<rect class="ok" x="330" y="282" width="18" height="14" rx="3"/><text class="s" x="356" y="294" text-anchor="start">haldab pakkuja</text>
</svg>
<figcaption>Joonis 3.1. Mida haldad ise ja mida pakkuja eri mudelites (Talvik, 2026).</figcaption>
</figure>


Mida rohkem haldab pakkuja, seda vähem on sul tööd ja seda vähem saad ise valida. IaaS-masinasse paigaldad ise uuendused ja tulemüüri, PaaS-is seda teha ei saa ega pea. Rusikareegel on lihtne: mida saad ise juhtida, selle eest vastutad ise. Turvavigade eest vastutavad pakkuja ja klient koos: AWS kaitseb andmekeskust ja riistvara, klient oma andmeid, õigusi ja masinate seadistust ([jagatud vastutuse mudel](https://aws.amazon.com/compliance/shared-responsibility-model/)).

??? note "Tabel 3.1. Sama mudel kolme pakkuja juures"
    | Mudel | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | IaaS: virtuaalmasin | EC2 | Virtual Machines | Compute Engine |
    | PaaS: rakendus ilma serverita | Elastic Beanstalk, Lambda | App Service, Functions | App Engine, Cloud Run |
    | SaaS | Amazon WorkMail | Microsoft 365 | Google Workspace |

PaaS teeb rohkem kui annab masina. Kui külastajaid tuleb juurde, lisab platvorm ise masinaid ja võtab need hiljem ära. Andmebaasi, vahemälu või e-posti saad teenusena, mida ei pea ise paigaldama ega uuendama. Selle eest pead rakenduse platvormi reeglitega sobitama: näiteks üleslaaditud faile ei hoita veebiserveri kettal, vaid eraldi salvestusteenuses, sest masin võib iga hetk kaduda.

Pilve teenuse kättesaadavust lubab pakkuja **SLA**-s (Service Level Agreement): näiteks 99,99% ajast kuus. Kui pakkuja lubadust ei täida, saab klient osa raha tagasi krediidina. SLA ei hoia katkestust ära, see ainult ütleb, mis siis saab ([EC2 SLA](https://aws.amazon.com/compute/sla/)).

??? question "Kontrolli ennast"
    Kumb mudel sobib, kui tahad paigaldada veebiserverisse oma tulemüüri reeglid ja kindla nginx'i versiooni: IaaS või PaaS?

    ??? success "Vastus"
        IaaS. PaaS-is haldab operatsioonisüsteemi ja veebiserverit pakkuja ning neid ise seadistada ei saa.

## 4. Kolm suurt pakkujat

**Amazon Web Services** alustas 2006. aastal salvestusteenusega S3 ja virtuaalmasinatega EC2 ning on kõige vanem ja suurim pakkuja. **Microsoft Azure** tuli turule 2010. aastal ja on tugev ettevõtetes, mis kasutavad juba Windowsi serverit, Active Directoryt ja Microsoft 365. **Google Cloud** alustas 2008. aastal rakenduste platvormiga App Engine ning on tuntud andmeanalüüsi, masinõppe ja Kubernetese poolest, sest Kubernetes sündis Google'is.

Amazon kasvas raamatupoest kõike müüvaks e-poeks ja ehitas selleks kümnetest tuhandetest serveritest koosneva taristu. Selle haldamiseks tuli serverite loomine ja hooldus standardiseerida ning automatiseerida. Sama süsteemi hakkas Amazon müüma ka teistele: arendaja ei pea enam ostma servereid suurima koormuse jaoks, vaid võtab neid juurde siis, kui külastajaid on palju.

Kolmel suurel on üle poole maailma pilvetaristu turust ([Synergy Research Group](https://www.srgresearch.com/)). Põhiteenused on kõigil sarnased: virtuaalmasin, objektisalvestus, andmebaas, võrk ja õigused. Erinevad nimed, hinnad, liidesed ja mõned eriteenused.

??? note "Tabel 4.1. Põhiteenuste nimed"
    | Teenus | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Virtuaalmasin | EC2 | Virtual Machines | Compute Engine |
    | Objektisalvestus | S3 | Blob Storage | Cloud Storage |
    | Relatsiooniline andmebaas | RDS | Azure SQL Database | Cloud SQL |
    | Virtuaalne võrk | VPC | Virtual Network | VPC |
    | Õigused | IAM | Microsoft Entra ID ja RBAC | IAM |
    | Käsurida | `aws` | `az` | `gcloud` |
    | Brauseri terminal | CloudShell | Cloud Shell | Cloud Shell |

AWS-il on üle kahesaja teenuse ja kõiki ei tunne keegi. Alustamiseks piisab neljast. **EC2** annab virtuaalmasinad, kuhu saad käsurealt sisse ja kus teed, mida tahad. **S3** hoiab faile ja jagab neid veebi kaudu. **RDS** annab valmis andmebaasiserveri: käsurida sinna ei saa, aga uuendused ja varundused teeb AWS. **IAM** määrab, kes mida kontol teha tohib, näiteks raamatupidaja võib arveid vaadata, aga mitte masinaid kustutada.

Selle kursuse praktikumid on AWS-is, sest seal saab uue konto ilma krediitkaardita. Azure'i ja Google Cloudi vaatad K3 ja K4 loengus ning nende teenustega kirjeldad sama arhitektuuri.

## 5. Regioon ja käideldavustsoon

Pilve taga on andmekeskused kindlates kohtades. **Regioon** on geograafiline piirkond, kus pakkujal on mitu andmekeskust, näiteks AWS-i `eu-north-1` Stockholmis. Iga regioon on eraldi: Stockholmis loodud masinat Frankfurdi regioonis ei näe. **Käideldavustsoon** (Availability Zone, AZ) on regiooni sees üks või mitu andmekeskust, millel on oma vool, jahutus ja võrk.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 236" role="img" aria-label="Regioonis eu-north-1 on kolm käideldavustsooni, igas võib töötada oma masin" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="670" height="190" rx="10"/>
<text class="t" x="30" y="34" text-anchor="start">Regioon eu-north-1 · Stockholm</text>
<rect class="hi" x="30" y="50" width="200" height="130" rx="6"/><text class="b" x="130.0" y="120.0" text-anchor="middle"></text>
<text class="b" x="130" y="74" text-anchor="middle">AZ eu-north-1a</text>
<text class="s" x="130" y="96" text-anchor="middle">eraldi andmekeskus,</text>
<text class="s" x="130" y="114" text-anchor="middle">oma vool ja võrk</text>
<rect class="ok" x="60" y="128" width="140" height="36" rx="6"/><text class="b" x="130.0" y="151.0" text-anchor="middle">EC2 masin</text>
<rect class="hi" x="245" y="50" width="200" height="130" rx="6"/><text class="b" x="345.0" y="120.0" text-anchor="middle"></text>
<text class="b" x="345" y="74" text-anchor="middle">AZ eu-north-1b</text>
<text class="s" x="345" y="96" text-anchor="middle">eraldi andmekeskus,</text>
<text class="s" x="345" y="114" text-anchor="middle">oma vool ja võrk</text>
<rect class="ok" x="275" y="128" width="140" height="36" rx="6"/><text class="b" x="345.0" y="151.0" text-anchor="middle">EC2 masin</text>
<rect class="hi" x="460" y="50" width="200" height="130" rx="6"/><text class="b" x="560.0" y="120.0" text-anchor="middle"></text>
<text class="b" x="560" y="74" text-anchor="middle">AZ eu-north-1c</text>
<text class="s" x="560" y="96" text-anchor="middle">eraldi andmekeskus,</text>
<text class="s" x="560" y="114" text-anchor="middle">oma vool ja võrk</text>
<rect class="ok" x="490" y="128" width="140" height="36" rx="6"/><text class="b" x="560.0" y="151.0" text-anchor="middle">EC2 masin</text>
<text class="s" x="345" y="222" text-anchor="middle">Tsoonid on omavahel kiire võrguga ühendatud. Rike ühes tsoonis ei peata teisi.</text>
</svg>
<figcaption>Joonis 5.1. Regioon ja selle käideldavustsoonid (Talvik, 2026).</figcaption>
</figure>


Kui masinad on kahes tsoonis, töötab teenus edasi ka siis, kui ühes andmekeskuses kaob vool. Ka suurtel pakkujatel on olnud mitmetunniseid katkestusi, mis on peatanud terve regiooni teenused. Seepärast hoitakse olulisi süsteeme mitmes tsoonis ja kõige olulisemaid mitmes regioonis. Regiooni valid nelja küsimuse järgi: kui kaugel on kasutajad, kus tohivad andmed seaduse järgi asuda, kas vajalik teenus on seal olemas ja mis on hind. Eestis ühelgi kolmest suurest regiooni ei ole. Lähimad on Stockholm (AWS `eu-north-1`, Azure Sweden Central) ja Soome (Google `europe-north1`).

??? question "Kontrolli ennast"
    Lõid praktikumis masina regioonis `eu-north-1`. Järgmisel päeval avad konsooli, aga loendis masinat ei ole. Mis on kõige tõenäolisem põhjus?

    ??? success "Vastus"
        Konsoolis on valitud teine regioon. Konsool näitab ainult valitud regiooni ressursse.

## 6. Mille eest pilves maksad

Pilves maksad kasutuse eest: masina tööaja, salvestatud andmete ja internetti saadetud andmete eest. Seisvas olekus masin ei maksa protsessori eest, aga ketas ja avalik IP-aadress maksavad edasi. Kustutatud masin ei maksa midagi. Seepärast on igas praktikumis viimane osa koristus.

??? note "Tabel 6.1. Mis maksab AWS-is"
    | Ressurss | Millal maksab | Näide |
    |---|---|---|
    | EC2 masin | Iga sekund, kui masin töötab | `t3.micro` umbes 1 sent tunnis |
    | Avalik IPv4-aadress | Iga tund, kui aadress on masinal või reserveeritud | 0,5 senti tunnis |
    | Ketas (EBS) | Iga kuu gigabaidi kohta, ka siis, kui masin seisab | 8 GB umbes 70 senti kuus |
    | Andmeliiklus internetti | Iga gigabaidi kohta pärast tasuta piiri | Praktikumis peaaegu null |

Sama masina eest saab maksta mitmel viisil. Praktikumis kasutad **on-demand** hinda: masin töötab nii kaua, kui vaja, ja tasu arvestatakse sekundi kaupa. Kui ettevõte teab, et vajab serverit terve aasta, saab ta pikema lubaduse eest soodsama hinna.

??? note "Tabel 6.2. EC2 hinnamudelid"
    | Mudel | Mida lubad | Soodustus on-demand hinnast | Sobib |
    |---|---|---|---|
    | On-demand | mitte midagi, maksad kasutuse eest | 0 | katsetamine, kõikuv koormus |
    | Savings Plans | kindel kulu tunnis 1 või 3 aastat | kuni ~70% | pidev koormus, masina tüüp võib muutuda |
    | Reserved Instances | kindel masina tüüp 1 või 3 aastat | kuni ~70% | pidevalt töötav server |
    | Spot | mitte midagi, AWS võib masina 2 minuti hoiatusega ära võtta | kuni 90% | katkestatavad arvutused |
    | Dedicated Host | terve füüsiline server ainult sulle | ei ole | litsentsid, mis on seotud füüsilise serveriga |

    Allikas: [EC2 hinnad](https://aws.amazon.com/ec2/pricing/).

Uus AWS-i konto saab tasuta plaani **Free plan**: 100 dollarit krediiti, ülesandeid tehes veel kuni 100 dollarit, ja kuus kuud aega. Kui krediit või aeg saab otsa, suletakse konto ja arvet ei tule. Täpsed hinnad näed [AWS Pricing Calculatoris](https://calculator.aws/) ja kulu kontol lehel **Billing and Cost Management**.

## 7. Konto ja õigused

Konto loomisel tekib **root-kasutaja**, kes saab kontoga teha kõike ja kelle õigusi ei saa piirata. Root'iga logid sisse ainult konto seadete ja arvete jaoks. Igapäevaseks tööks teed **IAM**-kasutaja, kelle õigusi saab muuta ja kelle saab vajaduse korral kustutada. Mõlemal on teine kinnitusviis (**MFA**): paroolile lisaks küsitakse koodi telefonist.

AWS-i kontolt varastatud parooliga käivitatakse sageli kallid masinad krüptoraha kaevandamiseks. MFA ja eelarvehäired on seepärast esimene asi, mida uuel kontol teed. Täpsed sammud on [AWS-i konto juhendis](../aws-konto.md).

??? abstract "Kokkuvõte"
    | Mõiste | Lühidalt |
    |---|---|
    | Pilv | Iseteenindus, ligipääs võrgu kaudu, ühine varu, kiire elastsus, mõõdetud kasutus |
    | Oma serveriruum ja pilv | Ostukulu ette ja täielik kontroll või kasutuse järgi arve ja jagatud vastutus |
    | IaaS, PaaS, SaaS | Mida rohkem haldab pakkuja, seda vähem saad ise valida |
    | AWS, Azure, Google Cloud | Samad põhiteenused eri nimedega |
    | Regioon ja AZ | Regioonid on eraldi, tsoonid regiooni sees kaitsevad andmekeskuse rikke eest |
    | Kulu | Töötav masin, ketas, avalik IP ja andmeliiklus. Kustutatud ressurss ei maksa |
    | Root ja IAM | Root ainult seadete jaoks, igapäevane töö IAM-kasutajana, mõlemal MFA |
