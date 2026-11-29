# Pilveteenused

Kursus tutvustab kolme suurimat avaliku pilve pakkujat: Amazon Web Services (AWS), Microsoft Azure ja Google Cloud. Mõisted ja teenused õpid kõigi kolme kohta. Praktikumid on AWS-is, sest seal saab uue konto ilma krediitkaardita. Azure'is töötad K4-s õpetaja tellimuses.

DevOps Lite kursusel automatiseerisid oma virtuaalmasinaid Ansible'i, konteinerite ja GitHub Actionsiga. Siin kasutad samu oskusi pilves. Fookus on teenustel ja nende haldamisel: mida valida, kuidas seadistada turvaliselt, kuidas jälgida, varundada ja kulu kontrolli all hoida. Need on asjad, mida süsteemiadministraator pilves igapäevaselt teeb.

## Kellele

Kursus on ITS-25 rühmale pärast DevOps Lite'i. Eeldame, et oskad Linuxi käsurida, SSH-d ja Giti ning tead, mis on virtuaalmasin. Ansible'i, konteinerite ja GitHub Actionsi kogemus tuleb kasuks K5-s, aga pole kohustuslik. Pilvekogemust pole vaja.

??? abstract "Kursuse õpiväljundid"
    Kursuse lõpuks oskad:

    - selgitada pilvandmetöötluse mõisteid, teenusemudeleid (IaaS, PaaS, SaaS) ja jagatud vastutuse mudelit;
    - valida ülesande jaoks sobiva arvutus-, salvestus-, andmebaasi- ja võrguteenuse ning põhjendada valikut;
    - luua ja hallata pilveressursse konsoolis, käsureal ja koodina ning koristada need pärast tööd;
    - seadistada ligipääsu ja turvalisuse põhiasjad: IAM-rollid, vähim õigus, saladused, võrgu reeglid, logid;
    - jälgida teenuseid, varundada andmeid ja plaanida taastet;
    - hinnata kulu ja võrrelda AWS-i, Azure'i ja Google Cloudi teenuseid.

## Teemad kohtumiste kaupa

Kursuse jooksul ehitad ühe veebirakenduse taristu ja haldad seda kolmel viisil, nagu töökohas tavaliselt juhtub. Kõigepealt teed kõik käsitsi konsoolis, et näha, millest rakendus koosneb (K1–K3). K4-s ehitad sama rakenduse Azure'is ja näed, mis on teistsugune. K5-s haldad AWS-i taristut käsurealt ja Systems Manageriga ning impordid selle OpenTofu koodi. Edasi muudad seda ainult koodiga (K5–K6).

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

**Praktikum, konsoolis.** Konto turvamine: MFA, IAM-administraator, kuluhoiatus. Veebiserver user data skriptiga, turvagrupp pordiga 80, IAM-roll ja Session Manager ilma SSH-võtmeta. Ketta snapshot. Masin jääb alles ja seisatakse.

**Iseseisev töö, 13 h.** Praktikum 2 lõpetamine (2 h). Loengu osad 4–7 lugemine (3 h). Joonis oma kontost (1 h). AWS Cloud Practitioner Essentials moodulid 1–3 (4 h). Google Skillsi labor Compute Engine'iga ja Microsoft Learni pilve põhimõistete moodul (2 h). Konto ülevaatus: MFA, kuluhoiatus, kustutamata ressursid (1 h).

??? abstract "Õpiväljundid"
    - selgitad pilve omadusi, teenusemudeleid ja jagatud vastutust;
    - nimetad veebirakenduse osad pilves ja nende ülesande;
    - lood konsoolis masina, turvagrupi ja IAM-rolli ning avad terminali Session Manageriga;
    - selgitad, mille eest maksad töötava ja seisatud masina puhul.

### K2 · Salvestus, andmebaasid ja saladused

**Loeng.** Ketas, failisüsteem ja objekt (EBS, EFS, S3). S3 ämber, versioonid, salvestusklassid, elutsükli reeglid, ämbri poliitika ja avaliku ligipääsu blokeering. Hallatud andmebaas (RDS) ja masinasse paigaldatud andmebaas: kes uuendab, kes varundab. Relatsiooniline ja NoSQL (DynamoDB). Saladused: Parameter Store, Secrets Manager, KMS. Serverita: Lambda, mis käivitub S3 sündmusest, ja API Gateway.

**Praktikum, konsoolis.** S3 ämber rakenduse failidele ja varukoopiatele, versioonid, kustutatud faili taastamine, elutsükli reegel. RDS PostgreSQL, veebiserver ühendub sellega, parool Parameter Store'is, masina roll saab seda lugeda. Andmebaasi snapshot ja kustutamine tunni lõpus. Lambda, mis teeb ämbrisse laaditud pildist pisipildi.

**Iseseisev töö, 13 h.** Praktikumi lõpetamine (2 h). Loengu lugemine ning Azure'i ja Google Cloudi salvestuse vasted (3 h). Kodutöö: varundusskript, mis laadib logid S3-sse, ja elutsükli reegel (4 h). Cloud Practitioner Essentials moodulid 4–5 (4 h).

??? abstract "Õpiväljundid"
    - valid andmete jaoks sobiva salvestusviisi ja andmebaasi;
    - seadistad S3 ämbri versioonid, elutsükli ja ligipääsu;
    - lood hallatud andmebaasi ja ühendad rakenduse ilma parooli koodi panemata;
    - taastad kustutatud faili ja selgitad andmebaasi varundust.

### K3 · Võrk ja kõrge käideldavus

**Loeng.** VPC, alamvõrgud kahes tsoonis, avalik ja privaatne alamvõrk, internetivärav, NAT ja VPC lõpp-punktid ning nende kulu, turvagrupp ja võrgu ACL. Koormusjaotur, tervisekontroll, Auto Scaling. DNS (Route 53) ja sisuedastusvõrk (CloudFront), servavõrgu pakkuja Cloudflare: vahemälu, DDoS-kaitse ja WAF.

**Praktikum, konsoolis.** Oma VPC kahe tsooniga. Veebiserver kolib uude VPC-sse, teine server teise tsooni, mõlemad Session Manageriga. Application Load Balancer ja tervisekontroll. Ühe serveri peatamise katse: leht töötab edasi. Koormusjaotur kustutatakse tunni lõpus.

**Iseseisev töö, 13 h.** Praktikumi lõpetamine (2 h). Loengu lugemine ning Azure'i ja Google Cloudi võrgu vasted (3 h). Kodutöö: võrgu joonis ja turvagruppide tabel K3 rakendusele (3 h). Google Skillsi labor VPC võrguga (2 h). Cloud Practitioner Essentials moodulid 6–7 (3 h).

??? abstract "Õpiväljundid"
    - joonistad ja selgitad kahe tsooniga võrgu avaliku ja privaatse osaga;
    - lood VPC ja turvagrupid, kus andmebaas ei ole internetist kättesaadav;
    - seadistad koormusjaoturi ja tervisekontrolli;
    - selgitad, kuidas rakendus jääb tööle, kui üks tsoon ei tööta.

### K4 · Azure

**Loeng.** Azure'i ülesehitus: Entra ID tenant, tellimus (subscription), ressursirühm, regioonid ja tsoonid. Sama veebirakendus Azure'is: Virtual Network, Network Security Group, Virtual Machine, Blob Storage, Azure SQL, Load Balancer ja Application Gateway, App Service. Rollipõhine ligipääs (RBAC) ja hallatud identiteet IAM-rolli asemel. Hübriidpilv: Active Directory ja Entra Connect, ühekordne sisselogimine, Intune seadmete halduseks, Azure Arc serveriruumi serverite jaoks, VPN Gateway ja ExpressRoute. Azure Monitor, Key Vault, Cost Management.

**Praktikum, Azure'i portaalis ja Cloud Shellis.** Õpetaja Azure'i tellimuses on igal õppijal oma ressursirühm ja külaliskasutaja ([Entra B2B](https://learn.microsoft.com/entra/external-id/what-is-b2b)). Ressursirühma tehakse sama veebiserver nagu K1-s: VNet, NSG pordiga 80, Linuxi VM `custom data` skriptiga ja hallatud identiteet. Sama rakendus App Service'is ilma masinata. Võrdlustabel: mis on AWS-is ja Azure'is sama, mis erineb. Lõpus kustutatakse kogu ressursirühm ühe käsuga.

**Iseseisev töö, 13 h.** Microsoft Learni õpitee [Azure Fundamentals: Describe Azure architecture and services](https://learn.microsoft.com/training/paths/azure-fundamentals-describe-azure-architecture-services/) (6 h). Praktikumi lõpetamine (2 h). Kodutöö: sama veebiserver Azure CLI (`az`) käskudega (3 h). Hübriidpilve ja Microsoft 365 lugemine (2 h).

??? abstract "Õpiväljundid"
    - selgitad Azure'i tenanti, tellimuse ja ressursirühma rolli ning võrdled neid AWS-i kontoga;
    - lood Azure'is virtuaalvõrgu, turvareeglid ja veebiserveri ning kustutad need ressursirühmaga;
    - võrdled IaaS-i (VM) ja PaaS-i (App Service) lahendust Azure'is;
    - selgitad, kuidas Active Directory, Entra ID, Intune ja Azure Arc ühendavad serveriruumi ja pilve.

### K5 · Haldus käsurealt ja taristu koodina

**Loeng.** Miks konsoolist ei piisa, kui masinaid on palju. AWS CLI: päringud (`--query`), sildid, skriptid. Systems Manager: Run Command, Patch Manager, inventuur, hübriidaktiveerimine serveriruumi masinatele. Taristu koodina: OpenTofu ja Terraform, CloudFormation ja Bicep. Provider, ressurss, muutujad, väljundid, olek S3-s lukustusega, moodulid. Import: `import`-plokid ja `tofu plan -generate-config-out`. Masina image koodina: Packer. Triiv. Tarne GitHub Actionsist ilma püsiva võtmeta (OIDC).

**Praktikum, CLI, SSM ja OpenTofu.** K1–K3 taristu ülevaade CLI-ga ja sildid. Käsk mitmes masinas korraga Run Commandiga. Ressursid imporditakse OpenTofu koodi, kuni `tofu plan` ütleb `No changes`. Andmebaas ja koormusjaotur kirjutatakse koodi ja luuakse uuesti. Käsitsi tehtud muudatus leitakse triivina. GitHub Actionsi tarne seadistus algab klassis ja lõpetatakse kodus.

**Iseseisev töö, 14 h.** Praktikumi lõpetamine: GitHub Actions teeb pull requestis plaani ja `main` harus rakendab, ilma püsiva võtmeta (4 h). Kodutöö: K4 Azure'i veebiserver OpenTofu koodina (`azurerm`), `tofu validate` õnnestub (3 h). Lambda, mis õhtul peatab masinad sildiga `Keskkond=test` (2 h). Cloud Practitioner Essentials ülejäänud moodulid (3 h). Loengu lugemine (2 h).

??? abstract "Õpiväljundid"
    - leiad ja muudad ressursse AWS CLI-ga ja käivitad käsu mitmes masinas korraga ilma SSH-ta;
    - impordid käsitsi loodud ressursid OpenTofu koodi ja oleku;
    - muudad taristut koodiga, loed `tofu plan` väljundit ning leiad triivi;
    - seadistad koodi tarne GitHub Actionsist AWS-i ajutiste õigustega.

### K6 · Opereerimine, kulu ja pakkuja valik

**Loeng.** CloudWatchi mõõdikud, logid ja alarmid, CloudTrail. Intsidendi käsitlus. Varundus 3-2-1, AWS Backup, RPO ja RTO, taaste teise regiooni. Kulu: Budgets, Cost Explorer, sildid, õige suurus, hinnamudelid. Vastavus: GDPR, andmete asukoht. Kolme pakkuja võrdlus ja algtaseme sertifikaadid.

**Praktikum.** Alarm CPU ja lehe kättesaadavuse kohta, teavitus e-postile SNS-iga. Vea leidmine logidest. Rikkeharjutus: kogu taristu luuakse koodist teise regiooni ja andmebaas taastatakse varukoopiast, aeg mõõdetakse. Lõpus `tofu destroy` ja kontroll, et kontole ei jäänud midagi.

**Iseseisev töö, 14 h.** Lõpuülesanne (6 h). Sertifikaadi proovieksam ja kordamine: Cloud Practitioner, AZ-900 või Cloud Digital Leader (6 h). Konto koristus ja kontroll, et midagi ei maksa (1 h). Eneseanalüüs (1 h).

??? abstract "Õpiväljundid"
    - seadistad mõõdikud, logid ja alarmi ning leiad logidest vea põhjuse;
    - taastad rakenduse koodist ja varukoopiast ning mõõdad taasteaega;
    - arvutad rakenduse kuukulu kolmes pilves ja leiad kokkuhoiu võimalused;
    - põhjendad pakkuja valikut tehniliste ja mittetehniliste kriteeriumide järgi.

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

