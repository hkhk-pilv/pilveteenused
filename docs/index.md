# Pilveteenused

Kursus tutvustab kolme suurimat avaliku pilve pakkujat: Amazon Web Services (AWS), Microsoft Azure ja Google Cloud. Mõisted ja teenused õpid kõigi kolme kohta. Praktikumid on AWS-is, sest seal saab uue konto ilma krediitkaardita. Azure'is töötad K4-s õpetaja tellimuses.

<div class="grid cards" markdown>

-   :fontawesome-brands-aws:{ .lg style="color:#FF9900" } **Amazon Web Services**

    ---

    Kõik praktikumid. Konto Free planiga, kaarti pole vaja.

    [:octicons-arrow-right-24: AWS-i konto](aws-konto.md)

-   :fontawesome-brands-microsoft:{ .lg style="color:#0078D4" } **Microsoft Azure**

    ---

    K4 praktikum õpetaja tellimuses, Microsoft 365 ja hübriidpilv.

    [:octicons-arrow-right-24: K4 · Azure](k04/loeng.md)

-   :fontawesome-brands-google:{ .lg style="color:#4285F4" } **Google Cloud**

    ---

    Teenuste võrdlus ja Google Skillsi laborid ajutises projektis.

    [:octicons-arrow-right-24: Kolm pilve kõrvuti](kolm-pilve.md)

</div>

Kursuse fookus on teenustel ja nende haldamisel: mida valida, kuidas seadistada turvaliselt, kuidas jälgida, varundada ja kulu kontrolli all hoida. Need on asjad, mida süsteemiadministraator pilves igapäevaselt teeb.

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
<figcaption>Joonis 1. Veebirakendus, mille kursuse jooksul ehitad (Talvik, 2026).</figcaption>
</figure>

## Kellele

Kursus sobib süsteemiadministraatorile ja IT-tugiisikule, kes oskab Linuxi käsurida, SSH-d ja Giti ning teab, mis on virtuaalmasin. Pilvekogemust pole vaja. Ansible'i, konteinerite ja GitHub Actionsi kogemus tuleb kasuks K5-s, aga pole kohustuslik.

??? abstract "Kursuse õpiväljundid"
    Kursuse lõpuks:

    1. selgitad näite varal, mille eest vastutab pakkuja ja mille eest klient IaaS-, PaaS- ja SaaS-teenuse puhul;
    2. põhjendad etteantud rakenduse jaoks arvutus-, salvestus-, andmebaasi- ja võrguteenuse valikut;
    3. lood AWS-is töötava veebirakenduse taristu, mis kasutab kahte käideldavustsooni;
    4. seadistad ressurssidele ligipääsu vähima õiguse põhimõttel IAM-rollide ja turvagruppidega;
    5. taastad rakenduse andmed varukoopiast ja mõõdad taasteaega;
    6. võrdled sama rakenduse kuukulu AWS-is, Azure'is ja Google Cloudis hinnakalkulaatoriga.

## Kohtumised

Kursus on 4 EKAP ehk 104 tundi: kuus kohtumist, igaüks 4 akadeemilist tundi, ja 80 tundi iseseisvat tööd. Kohtumiste vahel on 2–4 nädalat. Kõigepealt ehitad veebirakenduse käsitsi konsoolis, siis võrdled seda Azure'iga ja lõpuks haldad seda koodiga.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 152" role="img" aria-label="Kursuse rada: K1 kuni K3 ehitad veebirakenduse konsoolis, K4 võrdled Azureiga, K5 ja K6 haldad seda koodiga ja opereerid" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="ok" x="10" y="40" width="102" height="62" rx="6"/><text class="b" x="61.0" y="68.0" text-anchor="middle">K1 · masin</text><text class="s" x="61.0" y="84.0" text-anchor="middle">konsool</text>
<line class="a" x1="112" y1="71" x2="121" y2="71" marker-end="url(#lxa)"/>
<rect class="ok" x="123" y="40" width="102" height="62" rx="6"/><text class="b" x="174.0" y="68.0" text-anchor="middle">K2 · andmed</text><text class="s" x="174.0" y="84.0" text-anchor="middle">konsool</text>
<line class="a" x1="225" y1="71" x2="234" y2="71" marker-end="url(#lxa)"/>
<rect class="ok" x="236" y="40" width="102" height="62" rx="6"/><text class="b" x="287.0" y="68.0" text-anchor="middle">K3 · võrk</text><text class="s" x="287.0" y="84.0" text-anchor="middle">konsool</text>
<line class="a" x1="338" y1="71" x2="347" y2="71" marker-end="url(#lxa)"/>
<rect class="hi" x="349" y="40" width="102" height="62" rx="6"/><text class="b" x="400.0" y="68.0" text-anchor="middle">K4 · Azure</text><text class="s" x="400.0" y="84.0" text-anchor="middle">teine pilv</text>
<line class="a" x1="451" y1="71" x2="460" y2="71" marker-end="url(#lxa)"/>
<rect class="bad" x="462" y="40" width="102" height="62" rx="6"/><text class="b" x="513.0" y="68.0" text-anchor="middle">K5 · kood</text><text class="s" x="513.0" y="84.0" text-anchor="middle">CLI, OpenTofu</text>
<line class="a" x1="564" y1="71" x2="573" y2="71" marker-end="url(#lxa)"/>
<rect class="bad" x="575" y="40" width="102" height="62" rx="6"/><text class="b" x="626.0" y="68.0" text-anchor="middle">K6 · jälgimine</text><text class="s" x="626.0" y="84.0" text-anchor="middle">kulu, valik</text>
<line class="a" x1="10" y1="122" x2="337" y2="122"/>
<text class="s" x="173" y="140" text-anchor="middle">1 · ehitad käsitsi, hiirega</text>
<line class="a d" x1="349" y1="122" x2="450" y2="122"/>
<text class="s" x="400" y="140" text-anchor="middle">2 · võrdled</text>
<line class="a" x1="462" y1="122" x2="676" y2="122"/>
<text class="s" x="569" y="140" text-anchor="middle">3 · haldad koodiga</text>
<text class="b" x="345" y="22" text-anchor="middle">Üks veebirakendus läbi kogu kursuse</text>
</svg>
<figcaption>Joonis 2. Kursuse rada (Talvik, 2026).</figcaption>
</figure>

| Kohtumine | Teema | Praktikum | Kodus | Maht |
|---|---|---|---|---|
| [K1](k01/index.md) | Pilv ja esimene server | EC2 konsoolis, turvagrupp, Session Manager | Cloud Practitioner 1–3, konto joonis | 13 h |
| [K2](k02/index.md) | Salvestus, andmebaasid ja saladused | S3, RDS, Parameter Store, Lambda | varundusskript | 13 h |
| [K3](k03/index.md) | Võrk ja kõrge käideldavus | VPC, kaks tsooni, koormusjaotur | võrgu joonis | 13 h |
| [K4](k04/index.md) | Azure | sama veebiserver Azure'is, App Service | `az` käsud, Azure Fundamentals | 13 h |
| [K5](k05/index.md) | Haldus käsurealt ja taristu koodina | CLI, Systems Manager, import OpenTofusse | GitHub Actionsi tarne | 14 h |
| [K6](k06/index.md) | Opereerimine, kulu ja pakkuja valik | alarmid, taaste teises regioonis | lõpuülesanne, proovieksam | 14 h |

## Lõpuülesanne

Lõpuülesanne on lühike ja tehakse pärast K6. Võta K1–K3 veebirakendus, mille tegid AWS-is, ja kirjuta ühele lehele:

- joonis: millised teenused rakenduses on ja kuidas päring liigub;
- iga teenuse juures üks lause, miks just see teenus;
- kuukulu AWS-is, Azure'is ja Google Cloudis hinnakalkulaatoriga, ekraanipilt või link;
- millist pakkujat soovitaksid ja miks, 3–5 lauset.

??? note "Kontrollnimekiri"
    - [ ] Joonisel on kõik rakenduse osad ja päringu teekond kasutajast andmebaasini.
    - [ ] Iga teenuse juures on üks lause, miks see teenus on valitud.
    - [ ] Kuukulu on arvutatud AWS-is, Azure'is ja Google Cloudis, juures on kalkulaatori link või ekraanipilt.
    - [ ] Soovitus on 3–5 lauset ja põhjendab valikut vähemalt kolme kriteeriumi järgi, näiteks hind, olemasolevad oskused ja teenused.

## Hindamine

Kursuse tulemus on arvestatud või mittearvestatud. Õpiväljundite numbrid tabelis on samad, mis kursuse õpiväljundite loetelus: 1 vastutus, 2 teenuse valik, 3 kahe tsooniga taristu, 4 vähim õigus, 5 taaste, 6 kulu kolmes pilves.

??? note "Tabel 1. Mida hinnatakse"
    | Mida | Kuidas kontrollitakse | Õpiväljundid | Tulemus |
    |---|---|---|---|
    | Praktikumid K1–K6 | automaatkontroll GitHubis: kas logifailides ja ekraanipiltidel on praktikumi tulemus, näiteks töötav leht või õige kasutaja | 1, 3, 4, 5 | läbitud või mitte läbitud |
    | Lõpuülesanne | õpetaja kontrollnimekirja järgi, vt [Lõpuülesanne](#lopuulesanne) | 1, 2, 6 | arvestatud või vajab parandamist |
    | Kodutööd | automaatkontroll annab tagasisidet | 2, 3, 5 | vabatahtlik, arvestust ei mõjuta |

Arvestuse saamiseks:

- kõik kuus praktikumi on esitatud ja automaatkontrollid läbitud;
- lõpuülesanne on arvestatud.

Automaatkontroll käivitub iga kord, kui laed GitHubi uue versiooni. Kui kontroll ei läbi, paranda ja lae uuesti, kordade arv ei ole piiratud. Arvesse läheb viimane versioon enne tähtaega. Tähtajad näed Classroom 50-s. Kui jäid tunnist puudu, tee praktikum iseseisvalt ja esita see samaks tähtajaks.

## Keskkond

Praktikumid on AWS-is. Iga õppija teeb oma konto Free planiga, kaarti selleks vaja ei ole: vaata [AWS-i konto juhendit](aws-konto.md). Tee konto enne esimest kohtumist, sest kinnitamine võib võtta tunde. Azure'is töötad K4-s õpetaja tellimuses ja Google Cloudi proovid Google Skillsi laborites.

Iseseisva töö jaoks on pakkujate tasuta kursused [AWS Skill Builder](https://skillbuilder.aws/), [Microsoft Learn](https://learn.microsoft.com/training/) ja [Google Skills](https://www.skills.google/). Need valmistavad ette ka algtaseme sertifikaatideks: AWS Certified Cloud Practitioner, Azure Fundamentals (AZ-900) ja Cloud Digital Leader.

## Küsimused

??? question "Kas AWS võtab minult raha?"
    Free planil ei võeta kaardilt raha ja kaarti ei küsita. Kui krediit või 6 kuud saavad otsa, peatab AWS konto, kuni lähed ise tasulisele plaanile. Seda ei pea tegema.

??? question "Mis saab, kui krediit saab enne kursuse lõppu otsa?"
    Kustuta iga praktikumi lõpus see, mida juhend käsib, ja seiska masin, kui tööd ei tee. Siis kulub kogu kursuse peale mõni dollar. Konsooli avalehel **Earn AWS credits** saab tegevuste eest juurde kuni 100 dollarit.

??? question "Konto kinnitamine ei õnnestu."
    Kinnitamine võib võtta tunde. Kui see ei õnnestu päeva jooksul, kirjuta õpetajale. Esimeses tunnis saad vajadusel töötada koos kaaslasega.

??? question "Jäin tunnist puudu."
    Kõik juhendid on sellel saidil. Tee praktikum iseseisva töö ajal ja esita see tähtajaks.

## Kontakt

Õpetaja Maria Talvik, maria.talvik@hkhk.edu.ee. Küsimused praktikumide kohta lisa veateate või ekraanipildiga, aga eemalda sealt konto number, paroolid ja võtmed.

