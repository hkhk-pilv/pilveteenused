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
    Kursuse lõpuks oskad:

    1. selgitad näite varal, mille eest vastutab pakkuja ja mille eest klient IaaS-, PaaS- ja SaaS-teenuse puhul;
    2. põhjendad etteantud rakenduse jaoks arvutus-, salvestus-, andmebaasi- ja võrguteenuse valikut;
    3. lood AWS-is töötava veebirakenduse taristu, mis kasutab kahte käideldavustsooni;
    4. seadistad ressurssidele ligipääsu vähima õiguse põhimõttel IAM-rollide ja turvagruppidega;
    5. taastad rakenduse andmed varukoopiast ja mõõdad taasteaega;
    6. võrdled sama rakenduse kuukulu AWS-is, Azure'is ja Google Cloudis hinnakalkulaatoriga.

## Teemad kohtumiste kaupa

Kursuse jooksul ehitad ühe veebirakenduse taristu ja haldad seda kolmel viisil, nagu töökohas tavaliselt juhtub. Kõigepealt teed kõik käsitsi konsoolis, et näha, millest rakendus koosneb (K1–K3). K4-s ehitad sama rakenduse Azure'is ja näed, mis on teistsugune. K5-s haldad AWS-i taristut käsurealt ja Systems Manageriga ning impordid selle OpenTofu koodi. Edasi muudad seda ainult koodiga (K5–K6).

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

Kursuse maht on 4 EKAP ehk 104 tundi: 24 tundi kontaktõpet (6 kohtumist, igaüks 4 akadeemilist tundi ehk 180 minutit) ja 80 tundi iseseisvat tööd.

??? note "Tabel 1. Töömaht kohtumiste kaupa"
    | | Klassis 180 min | Iseseisev töö |
    |---|---|---|
    | K1 · Pilv ja esimene server | loeng 50, praktikum 1 60, loeng 2 20, praktikum 2 algus 40, kokkuvõte 10 | 13 h |
    | K2 · Salvestus, andmebaasid ja saladused | loeng 50, praktikum 120, kokkuvõte 10 | 13 h |
    | K3 · Võrk ja kõrge käideldavus | loeng 50, praktikum 120, kokkuvõte 10 | 13 h |
    | K4 · Azure | loeng 60, praktikum 110, kokkuvõte 10 | 13 h |
    | K5 · Haldus käsurealt ja taristu koodina | loeng 45, praktikum 125, kokkuvõte 10 | 14 h |
    | K6 · Opereerimine, kulu ja pakkuja valik | loeng 50, praktikum 120, kokkuvõte ja lõpuülesande tutvustus 10 | 14 h |
    | Kokku | 24 akadeemilist tundi | 80 h |

    Loengus räägitakse põhiosad, ülejäänud loengu osad loed kodus. Praktikum, mis klassis pooleli jääb, lõpetatakse iseseisva töö ajal. Iseseisev töö on arvestatud järgmise kohtumiseni, K6 järel tehakse lõpuülesanne.

Kohtumiste vahel on 2–4 nädalat. Iga teema juures vaatad, kuidas sama asi on lahendatud Azure'is ja Google Cloudis ([Kolm pilve kõrvuti](kolm-pilve.md)).

??? note "Tabel 2. Mis ressursid kursuse jooksul tekivad ja kuidas neid hallatakse"
    | Ressurss | Lood | Haldad CLI ja SSM-iga | Impordid koodi |
    |---|---|---|---|
    | IAM-roll ja instance profile | K1 konsoolis | K5 | K5 |
    | Veebiserver EC2, turvagrupp | K1 konsoolis | K5 | K5 |
    | S3 ämber, Parameter Store | K2 konsoolis | K5 | K5 |
    | Andmebaas RDS | K2 konsoolis, kustutad tunni lõpus | K5 taastad snapshot'ist | K5 kirjutad koodi |
    | VPC, alamvõrgud, marsruudid | K3 konsoolis | K5 | K5 |
    | Koormusjaotur | K3 konsoolis, kustutad tunni lõpus | ei halda, see on kustutatud | K5 kirjutad koodi |

    Masinad, ämber, VPC ja rollid jäävad kohtumiste vahel alles, masin on seisatud. Andmebaas ja koormusjaotur maksavad iga tunni eest, seepärast kustutad need tunni lõpus ja teed hiljem uuesti.

### K1 · Pilv ja esimene server

**Loeng.** Pilve omadused, oma serveriruum ja pilv, IaaS, PaaS ja SaaS, jagatud vastutus, kolm pakkujat, regioonid ja tsoonid, andmekeskused ja riigipilv Eestis, hinnamudelid. Veebirakenduse osad pilves: DNS, koormusjaotur, tulemüür, server, andmebaas, failid, jälgimine. EC2 osad, IAM-kasutaja, roll ja poliitika, Session Manager SSH asemel.

**Praktikum 1, konsoolis hiirega.** Konto turvamine, regioonid ja masina tüübid, masin `veeb-1` ja turvagrupp, sildid, jälgimine, seiskamine ja Elastic IP, teine masin teises tsoonis. **Praktikum 2.** Session Manager ei tööta, põhjuse leidmine ja IAM-roll, terminalis veebiserver nginx, ketta snapshot, õpetaja kutsumine meeskonda. Masin jääb alles ja seisatakse.

**Iseseisev töö, 13 h.** Praktikum 2 lõpetamine (2 h). Loengu osad 4–7 lugemine (3 h). Joonis oma kontost (1 h). AWS Cloud Practitioner Essentials moodulid 1–3 (4 h). Google Skillsi labor Compute Engine'iga ja Microsoft Learni pilve põhimõistete moodul (2 h). Konto ülevaatus: MFA, kuluhoiatus, kustutamata ressursid (1 h).

??? abstract "Õpiväljundid"
    - selgitad joonise põhjal, mille eest vastutab pakkuja ja mille eest klient EC2 masina puhul;
    - lood konsoolis EC2 masina, mille turvagrupp lubab sisse ainult pordi 80;
    - ühendud masinaga Session Manageriga ilma SSH-võtme ja avatud pordita 22;
    - arvutad, mis maksab sama masina puhul, kui see töötab, seisab või on kustutatud.

### K2 · Salvestus, andmebaasid ja saladused

**Loeng.** Ketas, failisüsteem ja objekt (EBS, EFS, S3). S3 ämber, versioonid, salvestusklassid, elutsükli reeglid, ämbri poliitika ja avaliku ligipääsu blokeering. Hallatud andmebaas (RDS) ja masinasse paigaldatud andmebaas: kes uuendab, kes varundab. Relatsiooniline ja NoSQL (DynamoDB). Saladused: Parameter Store, Secrets Manager, KMS. Serverita: Lambda, mis käivitub S3 sündmusest, ja API Gateway.

**Praktikum, konsoolis.** S3 ämber rakenduse failidele ja varukoopiatele, versioonid, kustutatud faili taastamine, elutsükli reegel. RDS PostgreSQL, veebiserver ühendub sellega, parool Parameter Store'is, masina roll saab seda lugeda. Andmebaasi snapshot ja kustutamine tunni lõpus. Lambda, mis teeb ämbrisse laaditud pildist pisipildi.

**Iseseisev töö, 13 h.** Praktikumi lõpetamine (2 h). Loengu lugemine ning Azure'i ja Google Cloudi salvestuse vasted (3 h). Kodutöö: varundusskript, mis laadib logid S3-sse, ja elutsükli reegel (4 h). Cloud Practitioner Essentials moodulid 4–5 (4 h).

??? abstract "Õpiväljundid"
    - põhjendad etteantud andmete jaoks valikut S3, EBS ja RDS vahel;
    - taastad S3 versioonide abil kustutatud faili;
    - ühendad rakenduse RDS-i andmebaasiga nii, et parool on Parameter Store'is, mitte koodis;
    - taastad andmebaasi varasemasse ajapunkti.

### K3 · Võrk ja kõrge käideldavus

**Loeng.** VPC, alamvõrgud kahes tsoonis, avalik ja privaatne alamvõrk, internetivärav, NAT ja VPC lõpp-punktid ning nende kulu, turvagrupp ja võrgu ACL. Koormusjaotur, tervisekontroll, Auto Scaling. DNS (Route 53) ja sisuedastusvõrk (CloudFront), servavõrgu pakkuja Cloudflare: vahemälu, DDoS-kaitse ja WAF.

**Praktikum, konsoolis.** Oma VPC kahe tsooniga. Veebiserver kolib uude VPC-sse, teine server teise tsooni, mõlemad Session Manageriga. Application Load Balancer ja tervisekontroll. Ühe serveri peatamise katse: leht töötab edasi. Koormusjaotur kustutatakse tunni lõpus.

**Iseseisev töö, 13 h.** Praktikumi lõpetamine (2 h). Loengu lugemine ning Azure'i ja Google Cloudi võrgu vasted (3 h). Kodutöö: võrgu joonis ja turvagruppide tabel K3 rakendusele (3 h). Google Skillsi labor VPC võrguga (2 h). Cloud Practitioner Essentials moodulid 6–7 (3 h).

??? abstract "Õpiväljundid"
    - joonistad kahe tsooniga VPC, kus andmebaas on privaatses alamvõrgus;
    - lood turvagrupid, mis lubavad andmebaasi ühendusi ainult veebiserveritelt;
    - seadistad koormusjaoturi, mis jätab katkise serveri tervisekontrolliga välja;
    - demonstreerid, et leht töötab edasi, kui üks server peatatakse.

### K4 · Azure

**Loeng.** Azure'i ülesehitus: Entra ID tenant, tellimus (subscription), ressursirühm, regioonid ja tsoonid. Sama veebirakendus Azure'is: Virtual Network, Network Security Group, Virtual Machine, Blob Storage, Azure SQL, Load Balancer ja Application Gateway, App Service. Rollipõhine ligipääs (RBAC) ja hallatud identiteet IAM-rolli asemel. Hübriidpilv: Active Directory ja Entra Connect, ühekordne sisselogimine, Intune seadmete halduseks, Azure Arc serveriruumi serverite jaoks, VPN Gateway ja ExpressRoute. Azure Monitor, Key Vault, Cost Management.

**Praktikum, Azure'i portaalis ja Cloud Shellis.** Õpetaja Azure'i tellimuses on igal õppijal oma ressursirühm ja külaliskasutaja ([Entra B2B](https://learn.microsoft.com/entra/external-id/what-is-b2b)). Ressursirühma tehakse sama veebiserver nagu K1-s: VNet, NSG pordiga 80, Linuxi VM `custom data` skriptiga ja hallatud identiteet. Sama rakendus App Service'is ilma masinata. Võrdlustabel: mis on AWS-is ja Azure'is sama, mis erineb. Lõpus kustutatakse kogu ressursirühm ühe käsuga.

**Iseseisev töö, 13 h.** Microsoft Learni õpitee [Azure Fundamentals: Describe Azure architecture and services](https://learn.microsoft.com/training/paths/azure-fundamentals-describe-azure-architecture-services/) (6 h). Praktikumi lõpetamine (2 h). Kodutöö: sama veebiserver Azure CLI (`az`) käskudega (3 h). Hübriidpilve ja Microsoft 365 lugemine (2 h).

??? abstract "Õpiväljundid"
    - võrdled tabelis Azure'i tenanti, tellimust ja ressursirühma AWS-i konto ja siltidega;
    - lood Azure'is veebiserveri, mille NSG lubab sisse ainult pordi 80;
    - põhjendad etteantud rakenduse jaoks valikut Azure VM-i ja App Service'i vahel;
    - selgitad joonise põhjal, kuidas töötaja konto jõuab Active Directoryst Microsoft 365-sse ja Azure'i.

### K5 · Haldus käsurealt ja taristu koodina

**Loeng.** Miks konsoolist ei piisa, kui masinaid on palju. AWS CLI: päringud (`--query`), sildid, skriptid. Systems Manager: Run Command, Patch Manager, inventuur, hübriidaktiveerimine serveriruumi masinatele. Taristu koodina: OpenTofu ja Terraform, CloudFormation ja Bicep. Provider, ressurss, muutujad, väljundid, olek S3-s lukustusega, moodulid. Import: `import`-plokid ja `tofu plan -generate-config-out`. Masina image koodina: Packer. Triiv. Tarne GitHub Actionsist ilma püsiva võtmeta (OIDC).

**Praktikum, CLI, SSM ja OpenTofu.** K1–K3 taristu ülevaade CLI-ga ja sildid. Käsk mitmes masinas korraga Run Commandiga. Ressursid imporditakse OpenTofu koodi, kuni `tofu plan` ütleb `No changes`. Andmebaas ja koormusjaotur kirjutatakse koodi ja luuakse uuesti. Käsitsi tehtud muudatus leitakse triivina. GitHub Actionsi tarne seadistus algab klassis ja lõpetatakse kodus.

**Iseseisev töö, 14 h.** Praktikumi lõpetamine: GitHub Actions teeb pull requestis plaani ja `main` harus rakendab, ilma püsiva võtmeta (4 h). Kodutöö: K4 Azure'i veebiserver OpenTofu koodina (`azurerm`), `tofu validate` õnnestub (3 h). Lambda, mis õhtul peatab masinad sildiga `Keskkond=test` (2 h). Cloud Practitioner Essentials ülejäänud moodulid (3 h). Loengu lugemine (2 h).

??? abstract "Õpiväljundid"
    - käivitad Run Commandiga käsu kõigis sildiga masinates korraga;
    - impordid käsitsi loodud ressursid OpenTofu olekusse, kuni `tofu plan` ei näita muudatusi;
    - leiad `tofu plan` väljundist käsitsi tehtud muudatuse (triivi);
    - seadistad GitHub Actionsi tarne AWS-i ilma püsiva pääsuvõtmeta.

### K6 · Opereerimine, kulu ja pakkuja valik

**Loeng.** CloudWatchi mõõdikud, logid ja alarmid, CloudTrail. Intsidendi käsitlus. Varundus 3-2-1, AWS Backup, RPO ja RTO, taaste teise regiooni. Kulu: Budgets, Cost Explorer, sildid, õige suurus, hinnamudelid. Vastavus: GDPR, andmete asukoht. Kolme pakkuja võrdlus ja algtaseme sertifikaadid.

**Praktikum.** Alarm CPU ja lehe kättesaadavuse kohta, teavitus e-postile SNS-iga. Vea leidmine logidest. Rikkeharjutus: kogu taristu luuakse koodist teise regiooni ja andmebaas taastatakse varukoopiast, aeg mõõdetakse. Lõpus `tofu destroy` ja kontroll, et kontole ei jäänud midagi.

**Iseseisev töö, 14 h.** Lõpuülesanne (6 h). Sertifikaadi proovieksam ja kordamine: Cloud Practitioner, AZ-900 või Cloud Digital Leader (6 h). Konto koristus ja kontroll, et midagi ei maksa (1 h). Eneseanalüüs (1 h).

??? abstract "Õpiväljundid"
    - seadistad CloudWatchi alarmi, mis saadab e-kirja, kui leht ei vasta;
    - leiad logidest etteantud vea põhjuse;
    - taastad rakenduse teises regioonis koodist ja varukoopiast;
    - põhjendad pakkuja valikut vähemalt kolme kriteeriumi järgi.

## Lõpuülesanne

Lõpuülesanne on lühike ja tehakse pärast K6. Võta K1–K3 veebirakendus, mille tegid AWS-is, ja kirjuta ühele lehele:

- joonis: millised teenused rakenduses on ja kuidas päring liigub;
- iga teenuse juures üks lause, miks just see teenus;
- kuukulu AWS-is, Azure'is ja Google Cloudis hinnakalkulaatoriga, ekraanipilt või link;
- kumba pakkujat soovitaksid ja miks, 3–5 lauset.

## Hindamine

??? note "Tabel 3. Hindamine ja õpiväljundid"
    | Mida | Kuidas kontrollitakse | Õpiväljundid |
    |---|---|---|
    | Praktikumid K1–K6 | automaatkontroll GitHubis: logifailid ja ekraanipildid | 1–5 |
    | Kodutööd | boonus, automaatkontroll | 2, 3, 6 |
    | Lõpuülesanne | õpetaja hindab: joonis, teenuste valik, kuukulu kolmes pilves, soovitus | 2, 5, 6 |

Arvestuse saamiseks on praktikumid esitatud ja automaatkontrollid läbitud ning lõpuülesanne esitatud. Tähtajad näed Classroom 50-s.

## Iseseisev töö

Kursusel on 80 tundi iseseisvat tööd, umbes 13 tundi kohtumise kohta (tabel 1). Pakkujate kursused ja proovieksam võtavad sellest umbes 30 tundi ja lõpuülesanne 6 tundi. Pakkujate tasuta kursused: [AWS Skill Builder](https://skillbuilder.aws/), [Microsoft Learn](https://learn.microsoft.com/training/) ja [Google Skills](https://www.skills.google/). Need valmistavad ette algtaseme sertifikaatideks: AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals (AZ-900) ja Google Cloud Digital Leader.

## Keskkond

Igal õppijal on oma AWS-i konto Free planiga. Konsooli avalehel on plokk **Explore AWS → Earn AWS credits**: viis tegevust annavad igaüks 20 dollarit lisakrediiti. Need tulevad kursuse jooksul niikuinii ette: eelarve Budgetsis (K1), RDS-i andmebaas, DynamoDB tabel ja Lambda veebirakendus (K2) ning keelemudel Bedrocki katsekeskkonnas (lisaülesanne). Tee konto enne esimest kohtumist [AWS-i konto juhendi](aws-konto.md) järgi, sest kinnitamine võib võtta tunde. Free planil kaardilt raha ei võeta. Andmebaas ja koormusjaotur kulutavad krediiti tunni kaupa, seepärast kustutad need tunni lõpus. Masin on kohtumiste vahel seisatud. Kuluhoiatus annab teada, kui kulu ületab 10 dollarit.

Oma Azure'i ja Google Cloudi kontot ei pea tegema. K4-s töötad Azure'is õpetaja tellimuses ning Google Cloudi proovid Google Skillsi laborites. Mõlemad küsivad oma konto registreerimisel krediit- või deebetkaarti. Raha kaardilt ei võeta, kaardile tehakse ainult ajutine kuni 1-dollariline broneering. Kui sul on kaart ja tahad proovida, tee konto:

- **Azure:** [Azure'i tasuta konto](https://azure.microsoft.com/pricing/purchase-options/azure-account), 200 dollarit krediiti 30 päevaks ja osa teenuseid tasuta 12 kuud;
- **Google Cloud:** [Free Trial](https://docs.cloud.google.com/free/docs/free-cloud-features), 300 dollarit krediiti 90 päevaks. Tasuta e2-micro masin on ainult USA regioonides.

Siis saad iga praktikumi lisaülesandes teha sama asja ka Azure'is või Google Cloudis. Kui krediit või aeg lõpeb, peatab pakkuja ressursid ise ja raha ei võeta, kui sa ise tasulisele kontole üle ei lähe. Ilma kaardita saad Google Cloudi konsooli proovida [Google Skillsi](https://www.skills.google/) laborites, mis annavad ajutise projekti.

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

