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

Pilv ei ole alati odavam. Pidevalt sama koormusega süsteem võib oma serveris maksta vähem, eriti kui serverid ja oskused on juba olemas. Pilv võidab siis, kui koormus kõigub, teenus peab kiiresti valmima või ettevõttel pole serveriruumi hoidmiseks inimesi. Paljud ettevõtted kasutavad mõlemat korraga ja seda nimetatakse **hübriidpilveks**. Hübriidpilves on kasutajad ja serverid ühiselt hallatud: serveriruumi Active Directory kasutajad logivad pilve sisse sama parooliga ja serveriruumi servereid hallatakse pilve konsoolist ([Hübriidpilv ja kasutajahaldus](../kolm-pilve.md#hubriidpilv-ja-kasutajahaldus)). Pakkujate selgitused: [AWS: What is cloud computing?](https://aws.amazon.com/what-is-cloud-computing/), [Microsoft: What is cloud computing?](https://azure.microsoft.com/resources/cloud-computing-dictionary/what-is-cloud-computing), [Google: What is cloud computing?](https://cloud.google.com/learn/what-is-cloud-computing).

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

Enamik ettevõtteid kasutab kõiki kolme korraga: e-post ja dokumendid on SaaS-is, oma rakendus PaaS-is ja erinõuetega süsteemid virtuaalmasinates. Mida rohkem mudel peidab, seda kiiremini saab alustada ja seda vähem saab ise muuta. Selgitus koos joonisega: [Microsoft: IaaS, PaaS ja SaaS](https://azure.microsoft.com/resources/cloud-computing-dictionary/types-of-cloud-computing), [Google Cloud: PaaS, IaaS ja SaaS](https://cloud.google.com/learn/paas-vs-iaas-vs-saas).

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

### Serverita

**Serverita** (serverless) ei tähenda, et servereid pole. Serverid on olemas, aga sina neid ei näe, ei vali nende suurust ega maksa nende tööaja eest. Maksad ainult tehtud töö eest: päringute, millisekundite ja salvestatud gigabaitide järgi. Kui keegi rakendust ei kasuta, on kulu null ([AWS: serverless](https://aws.amazon.com/serverless/)).

Kõige tuntum serverita teenus on **funktsioon**: väike kood, mis käivitub sündmuse peale, teeb oma töö ära ja lõpetab. AWS-is on see **Lambda**, Azure'is **Functions**, Google Cloudis **Cloud Run functions** ([Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html), [Azure Functions](https://learn.microsoft.com/azure/azure-functions/functions-overview), [Cloud Run functions](https://cloud.google.com/functions/docs/concepts/overview)). Sündmus võib olla HTTP-päring, uus fail ämbris, sõnum järjekorras või kellaaeg.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 190" role="img" aria-label="EC2 masin töötab ja maksab terve päeva, Lambda funktsioon töötab ja maksab ainult päringute ajal" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="345" y="22" text-anchor="middle">Masin töötab terve päeva või kood ainult päringu ajal</text>
<text class="b" x="20" y="60" text-anchor="start">EC2</text>
<rect class="hi" x="110" y="45" width="560" height="22" rx="4"/>
<text class="s" x="390" y="61" text-anchor="middle">maksad iga tunni eest, ka siis, kui päringuid pole</text>
<text class="b" x="20" y="110" text-anchor="start">Lambda</text>
<rect class="ok" x="130" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="180" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="195" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="300" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="470" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="480" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="490" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="600" y="95" width="8" height="22" rx="2"/>
<text class="s" x="390" y="140" text-anchor="middle">maksad ainult nende millisekundite eest, kui kood töötab</text>
<line class="a" x1="110" y1="160" x2="670" y2="160"/>
<text class="s" x="110" y="178" text-anchor="start">00:00</text>
<text class="s" x="390" y="178" text-anchor="middle">12:00</text>
<text class="s" x="670" y="178" text-anchor="end">24:00</text>
</svg>
<figcaption>Joonis 3.2. Masin ja funktsioon ühe päeva jooksul (Talvik, 2026).</figcaption>
</figure>

Serverita on ka teised teenused, mille suurust sa ei vali: objektisalvestus S3, andmebaas DynamoDB, järjekord SQS ja API Gateway. Neist saab kokku panna terve rakenduse, kus ühtegi masinat pole.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 290" role="img" aria-label="Serverita veebirakendus: leht S3-st, päringud API Gateway kaudu Lambdasse, andmed DynamoDB-s, aeglane töö SQS-i kaudu teise Lambdasse" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="70" width="110" height="50" rx="6"/><text class="b" x="65.0" y="100.0" text-anchor="middle">Brauser</text>
<line class="a" x1="120" y1="95" x2="158" y2="60" marker-end="url(#lxa)"/><text class="s" x="139.0" y="71.5" text-anchor="middle">leht</text>
<line class="a" x1="120" y1="95" x2="158" y2="135" marker-end="url(#lxa)"/><text class="s" x="139.0" y="128" text-anchor="middle">API</text>
<rect class="ok" x="160" y="30" width="150" height="50" rx="6"/><text class="b" x="235.0" y="52.0" text-anchor="middle">S3</text><text class="s" x="235.0" y="68.0" text-anchor="middle">HTML, CSS, pildid</text>
<rect class="ok" x="160" y="110" width="150" height="50" rx="6"/><text class="b" x="235.0" y="132.0" text-anchor="middle">API Gateway</text><text class="s" x="235.0" y="148.0" text-anchor="middle">aadress, võtmed</text>
<line class="a" x1="310" y1="135" x2="348" y2="135" marker-end="url(#lxa)"/>
<rect class="hi" x="350" y="110" width="140" height="50" rx="6"/><text class="b" x="420.0" y="132.0" text-anchor="middle">Lambda</text><text class="s" x="420.0" y="148.0" text-anchor="middle">sinu kood</text>
<line class="a" x1="490" y1="135" x2="528" y2="135" marker-end="url(#lxa)"/>
<rect class="ok" x="530" y="110" width="150" height="50" rx="6"/><text class="b" x="605.0" y="132.0" text-anchor="middle">DynamoDB</text><text class="s" x="605.0" y="148.0" text-anchor="middle">andmed</text>
<rect class="ok" x="350" y="200" width="140" height="46" rx="6"/><text class="b" x="420.0" y="220.0" text-anchor="middle">SQS</text><text class="s" x="420.0" y="236.0" text-anchor="middle">järjekord</text>
<line class="a" x1="420" y1="160" x2="420" y2="198" marker-end="url(#lxa)"/>
<rect class="hi" x="530" y="200" width="150" height="46" rx="6"/><text class="b" x="605.0" y="220.0" text-anchor="middle">Lambda</text><text class="s" x="605.0" y="236.0" text-anchor="middle">saadab kirja</text>
<line class="a" x1="490" y1="223" x2="528" y2="223" marker-end="url(#lxa)"/>
<text class="s" x="345" y="278" text-anchor="middle">Ühtegi masinat pole: iga ploki eest maksad päringute ja andmete järgi.</text>
</svg>
<figcaption>Joonis 3.3. Serverita veebirakendus (Talvik, 2026).</figcaption>
</figure>

Teine tüüpiline kasutus on töö, mis tuleb teha siis, kui midagi juhtub. Süsteemiadministraatori jaoks on see sageli väike automaatika: pisipildid, logide teisaldamine, masinate peatamine õhtul, teavitus, kui keegi muudab turvagruppi.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 150" role="img" aria-label="Pildi üleslaadimine S3-sse käivitab Lambda funktsiooni, mis teeb pisipildi teise kausta" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="50" width="130" height="56" rx="6"/><text class="b" x="75.0" y="75.0" text-anchor="middle">Kasutaja</text><text class="s" x="75.0" y="91.0" text-anchor="middle">laadib pildi</text>
<line class="a" x1="140" y1="78" x2="178" y2="78" marker-end="url(#lxa)"/>
<rect class="ok" x="180" y="50" width="140" height="56" rx="6"/><text class="b" x="250.0" y="75.0" text-anchor="middle">S3 ämber</text><text class="s" x="250.0" y="91.0" text-anchor="middle">originaalid/</text>
<line class="a" x1="320" y1="78" x2="368" y2="78" marker-end="url(#lxa)"/><text class="s" x="344.0" y="72.0" text-anchor="middle">sündmus</text>
<rect class="hi" x="370" y="50" width="140" height="56" rx="6"/><text class="b" x="440.0" y="75.0" text-anchor="middle">Lambda</text><text class="s" x="440.0" y="91.0" text-anchor="middle">teeb pisipildi</text>
<line class="a" x1="510" y1="78" x2="548" y2="78" marker-end="url(#lxa)"/>
<rect class="ok" x="550" y="50" width="130" height="56" rx="6"/><text class="b" x="615.0" y="75.0" text-anchor="middle">S3 ämber</text><text class="s" x="615.0" y="91.0" text-anchor="middle">pisipildid/</text>
<text class="s" x="345" y="140" text-anchor="middle">Kui pilte pole, ei tööta midagi. 1000 pilti korraga: 1000 funktsiooni korraga.</text>
</svg>
<figcaption>Joonis 3.4. Sündmus käivitab funktsiooni (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 3.2. Masin, konteiner ja funktsioon"
    | | EC2 masin | Konteiner (ECS Fargate) | Funktsioon (Lambda) |
    |---|---|---|---|
    | Mida annad | masina ja operatsioonisüsteemi | konteineri image'i | koodi |
    | Kes paikab operatsioonisüsteemi | sina | AWS | AWS |
    | Kaua võib töötada | lõputult | lõputult | kuni 15 minutit ühe käivituse kohta |
    | Kui päringuid pole | maksab edasi | maksab, kui konteiner töötab | ei maksa |
    | Järsk koormus | lisa masinaid (Auto Scaling) | lisa konteinereid | AWS käivitab ise rohkem koopiaid |
    | Esimese päringu viivitus | ei ole | ei ole | külmkäivitus, kuni sekund |
    | Sobib | vana tarkvara, pidev koormus, erinõuded | veebirakendus, API, DevOps Lite rakendus | sündmused, automaatika, kõikuv koormus |
    | Azure | Virtual Machines | Container Apps | Functions |
    | Google Cloud | Compute Engine | Cloud Run | Cloud Run functions |

**Külmkäivitus** (cold start) tähendab, et kui funktsiooni pole mõnda aega kasutatud, peab pakkuja selle enne esimest päringut käivitama ja see võtab kuni sekundi. Lambda piirangud, näiteks 15 minutit ja mälu, on kirjas [Lambda kvootides](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html). Pikk arvutus, pidevalt koormatud teenus või tarkvara, mis vajab kindlat operatsioonisüsteemi, sobivad paremini masinasse või konteinerisse.

??? question "Olukord: kolm ülesannet"
    Milline variant sobib igale ülesandele: masin, konteiner või funktsioon?

    1. Igal öösel kell 2 tuleb kustutada S3-st üle 30 päeva vanad logid.
    2. Ettevõtte raamatupidamistarkvara, mis töötab ainult Windows Serveris.
    3. Kooli veebipood, mida kasutatakse ainult septembris.

    ??? success "Vastus"
        1. Funktsioon. Töö kestab sekundeid, ülejäänud aja ei maksa midagi. Lihtsamal juhul teeb sama S3 elutsükli reegel ilma koodita.
        2. Masin. Tarkvara vajab kindlat operatsioonisüsteemi.
        3. Funktsioon või konteiner. Kümme kuud aastas on koormus peaaegu null ja serverita lahendus ei maksa siis peaaegu midagi.

## 4. Kolm suurt pakkujat

**Amazon Web Services** alustas 2006. aastal salvestusteenusega S3 ja virtuaalmasinatega EC2 ning on kõige vanem ja suurim pakkuja. **Microsoft Azure** tuli turule 2010. aastal ja on tugev ettevõtetes, mis kasutavad juba Windowsi serverit, Active Directoryt ja Microsoft 365. **Google Cloud** alustas 2008. aastal rakenduste platvormiga App Engine ning on tuntud andmeanalüüsi, masinõppe ja Kubernetese poolest, sest Kubernetes sündis Google'is.

Amazon kasvas raamatupoest kõike müüvaks e-poeks ja ehitas selleks kümnetest tuhandetest serveritest koosneva taristu. Selle haldamiseks tuli serverite loomine ja hooldus standardiseerida ning automatiseerida. Sama süsteemi hakkas Amazon müüma ka teistele: arendaja ei pea enam ostma servereid suurima koormuse jaoks, vaid võtab neid juurde siis, kui külastajaid on palju.

Kolmel suurel on üle poole maailma pilvetaristu turust ([Synergy Research Group](https://www.srgresearch.com/)). Iga pakkuja kirjeldab oma teenuseid ise: [AWS-i tooted](https://aws.amazon.com/products/), [Azure'i tooted](https://azure.microsoft.com/products/), [Google Cloudi tooted](https://cloud.google.com/products). Teenuste vastavus kolmes pilves on lehel [Kolm pilve kõrvuti](../kolm-pilve.md). Põhiteenused on kõigil sarnased: virtuaalmasin, objektisalvestus, andmebaas, võrk ja õigused. Erinevad nimed, hinnad, liidesed ja mõned eriteenused.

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


Kui masinad on kahes tsoonis, töötab teenus edasi ka siis, kui ühes andmekeskuses kaob vool. Ka suurtel pakkujatel on olnud mitmetunniseid katkestusi, mis on peatanud terve regiooni teenused. Seepärast hoitakse olulisi süsteeme mitmes tsoonis ja kõige olulisemaid mitmes regioonis. Regiooni valid nelja küsimuse järgi: kui kaugel on kasutajad, kus tohivad andmed seaduse järgi asuda, kas vajalik teenus on seal olemas ja mis on hind. Eestis ühelgi kolmest suurest regiooni ei ole. Lähimad on Stockholm (AWS `eu-north-1`, Azure Sweden Central) ja Soome (Google `europe-north1`). Dokumentatsioon: [AWS-i regioonid ja tsoonid](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html).

??? question "Kontrolli ennast"
    Lõid praktikumis masina regioonis `eu-north-1`. Järgmisel päeval avad konsooli, aga loendis masinat ei ole. Mis on kõige tõenäolisem põhjus?

    ??? success "Vastus"
        Konsoolis on valitud teine regioon. Konsool näitab ainult valitud regiooni ressursse.

### Andmekeskus

Iga regioon koosneb andmekeskustest. **Andmekeskus** on ruum, hoone või terve kompleks, kus on serverid, salvestus ja võrguseadmed. Seadmed peavad töötama ööpäev läbi, seepärast on seal ka jahutus, katkematu toide (UPS), generaatorid, tulekustutus ja füüsiline turve.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 250" role="img" aria-label="Andmekeskuse osad: serverid, salvestus ja võrk ning neid toetavad jahutus, varutoide ja turve" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="670" height="230" rx="10"/>
<text class="t" x="30" y="34" text-anchor="start">Andmekeskus</text>
<rect class="hi" x="30" y="50" width="200" height="56" rx="6"/><text class="b" x="130.0" y="75.0" text-anchor="middle">Serverid</text><text class="s" x="130.0" y="91.0" text-anchor="middle">arvutus</text>
<rect class="hi" x="245" y="50" width="200" height="56" rx="6"/><text class="b" x="345.0" y="75.0" text-anchor="middle">Salvestus</text><text class="s" x="345.0" y="91.0" text-anchor="middle">kettamassiivid</text>
<rect class="hi" x="460" y="50" width="200" height="56" rx="6"/><text class="b" x="560.0" y="75.0" text-anchor="middle">Võrk</text><text class="s" x="560.0" y="91.0" text-anchor="middle">kommutaatorid, ruuterid</text>
<rect class="box" x="30" y="130" width="200" height="56" rx="6"/><text class="b" x="130.0" y="155.0" text-anchor="middle">Jahutus</text><text class="s" x="130.0" y="171.0" text-anchor="middle">kliima, vesi</text>
<rect class="box" x="245" y="130" width="200" height="56" rx="6"/><text class="b" x="345.0" y="155.0" text-anchor="middle">UPS ja generaator</text><text class="s" x="345.0" y="171.0" text-anchor="middle">vool rikke ajal</text>
<rect class="box" x="460" y="130" width="200" height="56" rx="6"/><text class="b" x="560.0" y="155.0" text-anchor="middle">Turve</text><text class="s" x="560.0" y="171.0" text-anchor="middle">uksed, kaamerad, tulekustutus</text>
<text class="s" x="345" y="220" text-anchor="middle">Ülemine rida töötleb andmeid. Alumine rida hoiab ülemise töös.</text>
</svg>
<figcaption>Joonis 5.2. Mis on andmekeskuses (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 5.1. Andmekeskuste liigid"
    | Liik | Kellele kuulub | Kes haldab servereid | Näide |
    |---|---|---|---|
    | Oma serveriruum | ettevõttele | ettevõte | kooli serveriruum, kus töötab Proxmox |
    | Kaasasukoht (colocation) | andmekeskuse ettevõttele | klient, oma serverid renditud riiulis | ettevõte rendib Tallinnas riiuli, toidet ja võrku |
    | Hallatud teenus | andmekeskuse ettevõttele | andmekeskus, klient rendib servereid | virtuaalserver Eesti majutusettevõttelt |
    | Pilv ja hüperskaala | pilvepakkujale | pakkuja, klient kasutab API kaudu | AWS-i, Azure'i ja Google'i regioonid |
    | Servandmekeskus (edge) | pakkujale või sideettevõttele | pakkuja | väike andmekeskus kasutajate lähedal, et vastus jõuaks kiiremini |

Andmekeskused kasutavad palju elektrit. Rahvusvahelise Energiaagentuuri hinnangul kahekordistub andmekeskuste elektritarbimine 2030. aastaks umbes 945 teravatt-tunnini, peamiselt tehisaru arvutuste tõttu ([IEA, Energy and AI](https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai)). Seepärast ehitatakse andmekeskusi sinna, kus on odav ja puhas elekter ning külm kliima, näiteks Põhjamaadesse.

### Andmekeskused Eestis

Kolmel suurel pakkujal Eestis regiooni ei ole, aga Eestis on mitu andmekeskust. Suurim on Greenergy Data Centers Hüürus Tallinna lähedal ([ERR](https://www.err.ee/1610088518/ettevotjad-investeerisid-kumneid-miljoneid-eesti-suurimasse-andmekeskusse)). Sinna paigaldab Nebius 2026. aastal Baltikumi esimese tehisaru arvutuskeskuse, mille võimsus on alguses 22 MW ([ERR](https://www.err.ee/1610108437/eestisse-tuleb-baltikumi-esimene-ai-tehas)). Andmekeskusi on ka sideettevõtetel ja majutusettevõtetel, kes pakuvad kaasasukohta ja virtuaalservereid.

Riigiasutuste jaoks on **riigipilv**, mida haldab Riigi Info- ja Kommunikatsioonitehnoloogia Keskus RIT ([riigipilv.ee](https://www.riigipilv.ee/)). See on privaatpilv: andmed on Eestis asuvates andmekeskustes ja teenused on ainult riigile. Eesti tähtsamate andmete varukoopia on Luksemburgis **andmesaatkonnas**. Selle serveritel on saatkonnaga sama puutumatus, nii et Eesti saab riigi töö taastada ka siis, kui Eesti andmekeskused ei tööta ([e-Estonia: data embassy](https://e-estonia.com/service/e-governance/data-embassy/)).

??? question "Kontrolli ennast"
    Miks ei hoia Eesti riik kõiki andmeid AWS-is, kuigi see oleks lihtsam?

    ??? success "Vastus"
        Riigi andmete puhul on tähtis, millise riigi seadused neile kehtivad ja kes pääseb neile ligi. Riigipilves on andmed Eestis ja riigi kontrolli all. Mitte kõik riigi teenused ei vaja seda: avalikke andmeid võib hoida ka avalikus pilves.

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

Uus AWS-i konto saab tasuta plaani **Free plan**: 100 dollarit krediiti, ülesandeid tehes veel kuni 100 dollarit, ja kuus kuud aega. Kui krediit või aeg saab otsa, suletakse konto ja arvet ei tule. Tasuta plaani tingimused on lehel [AWS Free Tier](https://aws.amazon.com/free/). Täpsed hinnad näed [AWS Pricing Calculatoris](https://calculator.aws/) ja kulu kontol lehel **Billing and Cost Management**.

## 7. Konto ja õigused

Konto loomisel tekib **root-kasutaja**, kes saab kontoga teha kõike ja kelle õigusi ei saa piirata. Root'iga logid sisse ainult konto seadete ja arvete jaoks. Igapäevaseks tööks teed **IAM**-kasutaja, kelle õigusi saab muuta ja kelle saab vajaduse korral kustutada. Mõlemal on teine kinnitusviis (**MFA**): paroolile lisaks küsitakse koodi telefonist.

AWS-i kontolt varastatud parooliga käivitatakse sageli kallid masinad krüptoraha kaevandamiseks. MFA ja eelarvehäired on seepärast esimene asi, mida uuel kontol teed. Täpsed sammud on [AWS-i konto juhendis](../aws-konto.md). Dokumentatsioon: [root-kasutaja parimad tavad](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html), [IAM-i turvasoovitused](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html).

## 8. Veebirakendus pilves

Pilves ei ole veebirakendus üks server. Kasutaja päring läbib mitu teenust ja igaüks teeb oma tööd. Kõik need osad on olemas ka kooli serveriruumis, pilves on need teenused, mida saab mõne minutiga tellida.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 415" role="img" aria-label="Tüüpiline veebirakendus AWS-is: DNS, koormusjaotur, kaks veebiserverit eri tsoonides, andmebaas, failid S3-s ja jälgimine, kõik VPC sees turvagruppidega" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="255" y="10" width="180" height="44" rx="6"/><text class="b" x="345.0" y="29.0" text-anchor="middle">Kasutaja</text><text class="s" x="345.0" y="45.0" text-anchor="middle">brauser</text>
<line class="a" x1="345" y1="54" x2="345" y2="72" marker-end="url(#lxa)"/>
<rect class="box" x="235" y="74" width="220" height="44" rx="6"/><text class="b" x="345.0" y="93.0" text-anchor="middle">DNS · Route 53</text><text class="s" x="345.0" y="109.0" text-anchor="middle">nimi → aadress</text>
<line class="a" x1="345" y1="118" x2="345" y2="136" marker-end="url(#lxa)"/>
<rect class="hi" x="215" y="138" width="260" height="44" rx="6"/><text class="b" x="345.0" y="157.0" text-anchor="middle">Koormusjaotur · ELB</text><text class="s" x="345.0" y="173.0" text-anchor="middle">jagab päringud</text>
<rect class="box" x="20" y="200" width="650" height="120" rx="8" style="fill:none;stroke-dasharray:5 4"/>
<text class="s" x="32" y="218" text-anchor="start">VPC · turvagrupp ehk tulemüür iga osa ümber</text>
<line class="a" x1="300" y1="182" x2="190" y2="232" marker-end="url(#lxa)"/>
<line class="a" x1="390" y1="182" x2="500" y2="232" marker-end="url(#lxa)"/>
<rect class="ok" x="110" y="232" width="170" height="44" rx="6"/><text class="b" x="195.0" y="251.0" text-anchor="middle">EC2 · tsoon a</text><text class="s" x="195.0" y="267.0" text-anchor="middle">veebiserver</text>
<rect class="ok" x="410" y="232" width="170" height="44" rx="6"/><text class="b" x="495.0" y="251.0" text-anchor="middle">EC2 · tsoon b</text><text class="s" x="495.0" y="267.0" text-anchor="middle">veebiserver</text>
<line class="a" x1="195" y1="276" x2="300" y2="334" marker-end="url(#lxa)"/>
<line class="a" x1="495" y1="276" x2="390" y2="334" marker-end="url(#lxa)"/>
<rect class="box" x="235" y="336" width="220" height="44" rx="6"/><text class="b" x="345.0" y="355.0" text-anchor="middle">Andmebaas · RDS</text><text class="s" x="345.0" y="371.0" text-anchor="middle">privaatne alamvõrk</text>
<rect class="box" x="20" y="336" width="170" height="44" rx="6"/><text class="b" x="105.0" y="355.0" text-anchor="middle">Failid · S3</text><text class="s" x="105.0" y="371.0" text-anchor="middle">pildid, varukoopiad</text>
<rect class="box" x="500" y="336" width="170" height="44" rx="6"/><text class="b" x="585.0" y="355.0" text-anchor="middle">CloudWatch</text><text class="s" x="585.0" y="371.0" text-anchor="middle">mõõdikud, logid, alarm</text>
<text class="s" x="345" y="405" text-anchor="middle">Kursuse jooksul ehitad selle osade kaupa: K1 masin ja tulemüür, K2 andmed, K3 võrk ja jaotur.</text>
</svg>
<figcaption>Joonis 8.1. Veebirakendus AWS-is (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 8.1. Veebirakenduse osad"
    | Osa | AWS-i teenus | Mida teeb | Serveriruumis | Kursuses |
    |---|---|---|---|---|
    | DNS | Route 53 | annab nime järgi aadressi | DNS-server | K3 |
    | Koormusjaotur | Elastic Load Balancing | jagab päringud serverite vahel, jätab katkise serveri välja | HAProxy, nginx | K3 |
    | Tulemüür | security group, võrgu ACL | lubab ainult vajalikud pordid ja aadressid | firewalld, riistvaraline tulemüür | K1, K3 |
    | Võrk | VPC, alamvõrgud | eraldab avaliku ja privaatse osa | VLAN-id | K3 |
    | Veebiserver | EC2, konteiner, Lambda | täidab rakenduse koodi | virtuaalmasin | K1, K4 |
    | Andmebaas | RDS | hoiab andmeid, varundab ise | PostgreSQL masinas | K2 |
    | Failid | S3 | hoiab pilte ja varukoopiaid | failiserver | K2 |
    | Jälgimine | CloudWatch | mõõdikud, logid, alarmid | Prometheus, Zabbix | K6 |

Kaks veebiserverit eri tsoonides tähendab, et ühe andmekeskuse rike ei peata rakendust. Koormusjaotur kontrollib serverite tervist ja saadab päringud ainult töötavatele. Turvagrupp on iga ressursi ümber: koormusjaotur võtab vastu porti 443 internetist, veebiserver ainult koormusjaoturilt ja andmebaas ainult veebiserverilt. Juhend: [AWS: veebirakenduse majutus pilves](https://docs.aws.amazon.com/whitepapers/latest/web-application-hosting-best-practices/an-aws-cloud-architecture-for-web-hosting.html).

### Oma võrk pilves: VPC

**VPC** (Virtual Private Cloud) on sinu privaatne võrk pakkuja andmekeskuses. See on nagu kooli võrk, mis on eraldatud teiste klientide võrkudest, ainult kaableid ja kommutaatoreid ei ole: kõik seadistad konsoolis. VPC kuulub ühte regiooni ja sellel on oma IP-aadresside vahemik, näiteks `10.0.0.0/16`.

VPC jagatakse **alamvõrkudeks** ja iga alamvõrk on ühes tsoonis. Avalikul alamvõrgul on marsruut **internetivärava** (internet gateway) kaudu internetti, seal on koormusjaotur ja veebiserverid. Privaatsel alamvõrgul sellist marsruuti ei ole, seal on andmebaas. Liiklust masinate vahel piiravad turvagrupid.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 270" role="img" aria-label="VPC kahe tsooniga: kummaski avalik alamvõrk internetivärava kaudu ja privaatne alamvõrk andmebaasi jaoks" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="670" height="250" rx="10"/>
<text class="t" x="28" y="32" text-anchor="start">VPC 10.0.0.0/16 · regioon eu-north-1</text>
<rect class="hi" x="255" y="40" width="180" height="40" rx="6"/><text class="b" x="345.0" y="57.0" text-anchor="middle">Internetivärav</text><text class="s" x="345.0" y="73.0" text-anchor="middle">ühendus internetti</text>
<rect class="ok" x="30" y="100" width="300" height="140" rx="8" style="fill-opacity:.07"/>
<text class="b" x="45" y="120" text-anchor="start">Tsoon a</text>
<rect class="ok" x="360" y="100" width="300" height="140" rx="8" style="fill-opacity:.07"/>
<text class="b" x="375" y="120" text-anchor="start">Tsoon b</text>
<rect class="box" x="45" y="130" width="270" height="44" rx="6"/><text class="b" x="180.0" y="149.0" text-anchor="middle">Avalik alamvõrk 10.0.1.0/24</text><text class="s" x="180.0" y="165.0" text-anchor="middle">koormusjaotur, veebiserver</text>
<rect class="box" x="375" y="130" width="270" height="44" rx="6"/><text class="b" x="510.0" y="149.0" text-anchor="middle">Avalik alamvõrk 10.0.2.0/24</text><text class="s" x="510.0" y="165.0" text-anchor="middle">koormusjaotur, veebiserver</text>
<rect class="bad" x="45" y="184" width="270" height="44" rx="6"/><text class="b" x="180.0" y="203.0" text-anchor="middle">Privaatne alamvõrk 10.0.11.0/24</text><text class="s" x="180.0" y="219.0" text-anchor="middle">andmebaas, internetist ei pääse</text>
<rect class="bad" x="375" y="184" width="270" height="44" rx="6"/><text class="b" x="510.0" y="203.0" text-anchor="middle">Privaatne alamvõrk 10.0.12.0/24</text><text class="s" x="510.0" y="219.0" text-anchor="middle">andmebaasi koopia</text>
<line class="a" x1="300" y1="80" x2="180" y2="128" marker-end="url(#lxa)"/>
<line class="a" x1="390" y1="80" x2="510" y2="128" marker-end="url(#lxa)"/>
</svg>
<figcaption>Joonis 8.2. VPC ja alamvõrgud (Talvik, 2026).</figcaption>
</figure>

Igas regioonis on konto loomisel olemas **vaikimisi VPC** (default VPC): igas tsoonis üks avalik alamvõrk ja internetivärav. Esimeses praktikumis läheb masin sinna, sest seal töötab kõik kohe. Oma VPC avaliku ja privaatse osaga teed K3-s. Azure'is on sama asi **Virtual Network** (VNet), Google Cloudis **VPC network**, mis erinevalt AWS-ist ulatub üle kõigi regioonide. Dokumentatsioon: [Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html), [vaikimisi VPC](https://docs.aws.amazon.com/vpc/latest/userguide/default-vpc.html).

??? question "Kontrolli ennast"
    Kas kaks masinat eri tsoonides võivad olla samas alamvõrgus?

    ??? success "Vastus"
        Ei. Alamvõrk on alati ühes tsoonis. Kaks masinat eri tsoonides on eri alamvõrkudes, aga võivad olla samas VPC-s ja suhelda omavahel privaatsete aadressidega.

??? question "Kontrolli ennast"
    Miks ei ole andmebaasil avalikku aadressi?

    ??? success "Vastus"
        Andmebaasi kasutab ainult veebiserver. Kui andmebaas on internetist kättesaamatu, ei saa keegi väljast selle parooli ära arvata ega viga ära kasutada. Turvagrupp lubab ühendused ainult veebiserveri turvagrupist.

??? abstract "Kokkuvõte"
    | Mõiste | Lühidalt |
    |---|---|
    | Pilv | Iseteenindus, ligipääs võrgu kaudu, ühine varu, kiire elastsus, mõõdetud kasutus |
    | Oma serveriruum ja pilv | Ostukulu ette ja täielik kontroll või kasutuse järgi arve ja jagatud vastutus |
    | IaaS, PaaS, SaaS | Mida rohkem haldab pakkuja, seda vähem saad ise valida |
    | Serverita | Maksad tehtud töö eest ja masinat ei näe. Funktsioon käivitub sündmuse peale |
    | AWS, Azure, Google Cloud | Samad põhiteenused eri nimedega |
    | Regioon ja AZ | Regioonid on eraldi, tsoonid regiooni sees kaitsevad andmekeskuse rikke eest |
    | Kulu | Töötav masin, ketas, avalik IP ja andmeliiklus. Kustutatud ressurss ei maksa |
    | Root ja IAM | Root ainult seadete jaoks, igapäevane töö IAM-kasutajana, mõlemal MFA |
