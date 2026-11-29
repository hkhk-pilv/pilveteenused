# Pilveteenused

Kursus tutvustab kolme suurimat avaliku pilve pakkujat: Amazon Web Services (AWS), Microsoft Azure ja Google Cloud. Mõisted ja teenused õpid kõigi kolme kohta. Käega töötad AWS-is, sest seal saab uue konto ilma krediitkaardita.

DevOps Lite kursusel automatiseerisid oma virtuaalmasinaid Ansible'i, konteinerite ja GitHub Actionsiga. Siin kasutad samu oskusi pilves. Fookus on teenustel ja nende haldamisel: mida valida, kuidas seadistada turvaliselt, kuidas jälgida, varundada ja kulu kontrolli all hoida. Need on asjad, mida süsteemiadministraator pilves igapäevaselt teeb.

??? abstract "Kursuse õpiväljundid"
    Kursuse lõpuks oskad:

    - selgitada pilvandmetöötluse mõisteid, teenusemudeleid (IaaS, PaaS, SaaS) ja jagatud vastutuse mudelit;
    - valida ülesande jaoks sobiva arvutus-, salvestus-, andmebaasi- ja võrguteenuse ning põhjendada valikut;
    - luua ja hallata pilveressursse konsoolis, käsureal ja koodina ning koristada need pärast tööd;
    - seadistada ligipääsu ja turvalisuse põhiasjad: IAM-rollid, vähim õigus, saladused, võrgu reeglid, logid;
    - jälgida teenuseid, varundada andmeid ja plaanida taastet;
    - hinnata kulu ja võrrelda AWS-i, Azure'i ja Google Cloudi teenuseid.

## Teemad kohtumiste kaupa

Kursuse jooksul ehitad ühe veebirakenduse taristu ja haldad seda kolmel viisil, nagu töökohas tavaliselt juhtub. Kõigepealt teed kõik käsitsi konsoolis, et näha, millest rakendus koosneb (K1–K3). Siis haldad sama taristut AWS CLI ja Systems Manageriga (K4). Lõpuks impordid selle OpenTofu koodi ja edasi muudad seda ainult koodiga (K5–K6).

Igas kohtumises on 4 akadeemilist tundi: lühike loeng (45–60 min) ja praktikum AWS-is (umbes 2 tundi). Kohtumiste vahel on umbes 13 tundi iseseisvat tööd. Iga teema juures vaatad, kuidas sama asi on lahendatud Azure'is ja Google Cloudis ([Kolm pilve kõrvuti](kolm-pilve.md)).

??? note "Tabel 1. Mis ressursid kursuse jooksul tekivad ja kuidas neid hallatakse"
    | Ressurss | Lood | Haldad CLI ja SSM-iga | Impordid koodi |
    |---|---|---|---|
    | IAM-roll ja instance profile | K1 konsoolis | K4 | K5 |
    | Veebiserver EC2, turvagrupp | K1 konsoolis | K4 | K5 |
    | S3 ämber, Parameter Store | K2 konsoolis | K4 | K5 |
    | Andmebaas RDS | K2 konsoolis, kustutad tunni lõpus | K4 taastad snapshot'ist | K5 kirjutad koodi |
    | VPC, alamvõrgud, marsruudid | K3 konsoolis | K4 | K5 |
    | Koormusjaotur | K3 konsoolis, kustutad tunni lõpus | | K5 kirjutad koodi |

    Masinad, ämber, VPC ja rollid jäävad kohtumiste vahel alles, masin on seisatud. Andmebaas ja koormusjaotur maksavad iga tunni eest, seepärast kustutad need tunni lõpus ja teed hiljem uuesti.

### K1 · Pilv ja esimene server

**Loeng.** Pilve omadused, oma serveriruum ja pilv, IaaS, PaaS ja SaaS, jagatud vastutus, kolm pakkujat, regioonid ja tsoonid, andmekeskused ja riigipilv Eestis, hinnamudelid. Veebirakenduse osad pilves: DNS, koormusjaotur, tulemüür, server, andmebaas, failid, jälgimine. EC2 osad, IAM-kasutaja, roll ja poliitika, Session Manager SSH asemel.

**Praktikum, konsoolis.** Konto turvamine: MFA, IAM-administraator, kuluhoiatus. Veebiserver user data skriptiga, turvagrupp pordiga 80, IAM-roll ja Session Manager ilma SSH-võtmeta. Ketta snapshot. Masin jääb alles ja seisatakse.

**Iseseisev töö.** Joonista, mis su kontol praegu on ja kuidas osad on seotud. AWS Cloud Practitioner Essentials moodulid 1–3. Google Skillsis tasuta labor, kus teed Compute Engine'i masina ajutises Google Cloudi projektis, ja Microsoft Learnis Azure'i põhimõistete moodul. Lõputöö: vali rakendus, mille arhitektuuri kursuse jooksul kirjeldad.

??? abstract "Õpiväljundid"
    - selgitad pilve omadusi, teenusemudeleid ja jagatud vastutust;
    - nimetad veebirakenduse osad pilves ja nende ülesande;
    - lood konsoolis masina, turvagrupi ja IAM-rolli ning avad terminali Session Manageriga;
    - selgitad, mille eest maksad töötava ja seisatud masina puhul.

### K2 · Salvestus, andmebaasid ja saladused

**Loeng.** Ketas, failisüsteem ja objekt (EBS, EFS, S3). S3 ämber, versioonid, salvestusklassid, elutsükli reeglid, ämbri poliitika ja avaliku ligipääsu blokeering. Hallatud andmebaas (RDS) ja masinasse paigaldatud andmebaas: kes uuendab, kes varundab. Relatsiooniline ja NoSQL (DynamoDB). Saladused: Parameter Store, Secrets Manager, KMS.

**Praktikum, konsoolis.** S3 ämber rakenduse failidele ja varukoopiatele, versioonid, kustutatud faili taastamine, elutsükli reegel. RDS PostgreSQL, veebiserver ühendub sellega, parool Parameter Store'is, masina roll saab seda lugeda. Andmebaasi snapshot ja kustutamine tunni lõpus.

**Iseseisev töö.** Cloud Practitioner Essentials moodulid 4–5. Azure'i ja Google Cloudi salvestuse vasted. Lõputöö: andmete osa, kus ja kuidas andmeid hoitakse ja varundatakse.

??? abstract "Õpiväljundid"
    - valid andmete jaoks sobiva salvestusviisi ja andmebaasi;
    - seadistad S3 ämbri versioonid, elutsükli ja ligipääsu;
    - lood hallatud andmebaasi ja ühendad rakenduse ilma parooli koodi panemata;
    - taastad kustutatud faili ja selgitad andmebaasi varundust.

### K3 · Võrk ja kõrge käideldavus

**Loeng.** VPC, alamvõrgud kahes tsoonis, avalik ja privaatne alamvõrk, internetivärav, NAT ja VPC lõpp-punktid ning nende kulu, turvagrupp ja võrgu ACL. Koormusjaotur, tervisekontroll, Auto Scaling. DNS (Route 53) ja CDN (CloudFront).

**Praktikum, konsoolis.** Oma VPC kahe tsooniga. Veebiserver kolib uude VPC-sse, teine server teise tsooni, mõlemad Session Manageriga. Application Load Balancer ja tervisekontroll. Ühe serveri peatamise katse: leht töötab edasi. Koormusjaotur kustutatakse tunni lõpus.

**Iseseisev töö.** Võrgu joonis ja turvagruppide tabel oma lõputöö rakendusele. Azure'i ja Google Cloudi võrgu vasted. Lõputöö: võrgu ja käideldavuse osa.

??? abstract "Õpiväljundid"
    - joonistad ja selgitad kahe tsooniga võrgu avaliku ja privaatse osaga;
    - lood VPC ja turvagrupid, kus andmebaas ei ole internetist kättesaadav;
    - seadistad koormusjaoturi ja tervisekontrolli;
    - selgitad, kuidas rakendus jääb tööle, kui üks tsoon ei tööta.

### K4 · Haldus CLI ja Systems Manageriga

**Loeng.** Miks konsoolist ei piisa, kui masinaid on palju. AWS CLI: päringud (`--query`), sildid, ootamine, skriptid. Systems Manager: Fleet Manager, Run Command, State Manager, Patch Manager, inventuur, Parameter Store. Ansible SSM-i kaudu ilma SSH-ta. Hübriidhaldus: serveriruumi masin Systems Manageri alla, Azure Arc, kasutajad Active Directoryst Entra ID kaudu ja ühekordne sisselogimine AWS-i. Lambda ja EventBridge ajastatud tööde jaoks.

**Praktikum, CLI ja SSM.** K1–K3 taristu ülevaade CLI-ga ja siltide lisamine. Käsk mitmes masinas korraga Run Commandiga, paigad Patch Manageriga, logid S3-sse. Andmebaas taastatakse snapshot'ist CLI-ga. Lambda, mis õhtul peatab kõik masinad sildiga `Keskkond=test`.

**Iseseisev töö.** Kodutöö: skript, mis näitab kõik töötavad ressursid ja nende hinnangulise kuukulu. Lõputöö: kuidas rakendust igapäevaselt hallatakse.

??? abstract "Õpiväljundid"
    - leiad ja muudad ressursse AWS CLI-ga ning kirjutad selle kohta skripti;
    - käivitad käsu ja paigad mitmes masinas korraga ilma SSH-ta;
    - taastad andmebaasi snapshot'ist;
    - ajastad korduva töö Lambda ja EventBridge'iga.

### K5 · Olemasolev taristu koodi

**Loeng.** Miks käsitsi tehtud taristu tuleb koodi viia: korratavus, ülevaatus, ajalugu. OpenTofu ja Terraform, CloudFormation. Provider, ressurss, muutujad, väljundid, olek S3-s lukustusega, moodulid. Import: `import`-plokid ja `tofu plan -generate-config-out`. Triiv. Tarne GitHub Actionsist ilma püsiva võtmeta (OIDC).

**Praktikum, OpenTofu.** K1–K3 ressursid imporditakse koodi, kuni `tofu plan` ütleb `No changes`. Andmebaas ja koormusjaotur kirjutatakse koodi ja luuakse uuesti. Muudatus tehakse koodis, käsitsi tehtud muudatus leitakse triivina. GitHub Actions teeb pull requestis plaani ja `main` harus rakendab.

**Iseseisev töö.** Kodutöö: sama veebiserver OpenTofu koodina Azure'is (`azurerm`) ja Google Cloudis (`google`): võrk, tulemüür, masin ja käivitusskript, `tofu validate` õnnestub. Kui sul on Azure'i või Google Cloudi ligipääs (Azure for Students, Google Skillsi labor), rakenda kood seal ja kustuta. Lõputöö: taristu kood või selle olulisim osa.

??? abstract "Õpiväljundid"
    - impordid käsitsi loodud ressursid OpenTofu koodi ja oleku;
    - muudad taristut koodiga ja loed `tofu plan` väljundit;
    - leiad ja parandad triivi;
    - seadistad koodi tarne GitHub Actionsist AWS-i ajutiste õigustega.

### K6 · Opereerimine, kulu ja pakkuja valik

**Loeng.** CloudWatchi mõõdikud, logid ja alarmid, CloudTrail. Intsidendi käsitlus. Varundus 3-2-1, AWS Backup, RPO ja RTO, taaste teise regiooni. Kulu: Budgets, Cost Explorer, sildid, õige suurus, hinnamudelid. Vastavus: GDPR, andmete asukoht. Kolme pakkuja võrdlus ja algtaseme sertifikaadid.

**Praktikum.** Alarm CPU ja lehe kättesaadavuse kohta, teavitus e-postile SNS-iga. Vea leidmine logidest. Rikkeharjutus: kogu taristu luuakse koodist teise regiooni ja andmebaas taastatakse varukoopiast, aeg mõõdetakse. Lõpus `tofu destroy` ja kontroll, et kontole ei jäänud midagi. Lõputöö esitlus.

**Iseseisev töö.** Lõputöö valmimine. Sertifikaadi proovieksam (Cloud Practitioner, AZ-900 või Cloud Digital Leader).

??? abstract "Õpiväljundid"
    - seadistad mõõdikud, logid ja alarmi ning leiad logidest vea põhjuse;
    - taastad rakenduse koodist ja varukoopiast ning mõõdad taasteaega;
    - arvutad rakenduse kuukulu kolmes pilves ja leiad kokkuhoiu võimalused;
    - põhjendad pakkuja valikut tehniliste ja mittetehniliste kriteeriumide järgi.

## Lõputöö

Lõputöös kirjeldad ühe rakenduse arhitektuuri pilves. Iga kohtumise järel lisad ühe osa:

1. rakendus ja nõuded (K1);
2. andmed ja varundus (K2);
3. võrk ja käideldavus (K3);
4. igapäevane haldus (K4);
5. taristu kood (K5);
6. jälgimine, taasteplaan, kuukulu AWS-is, Azure'is ja Google Cloudis ning pakkuja valik (K6).

Esitled tööd K6-s.

## Iseseisev töö

Kursusel on 80 tundi iseseisvat tööd, umbes 13 tundi kohtumise kohta. Pakkujate tasuta kursused: [AWS Skill Builder](https://skillbuilder.aws/), [Microsoft Learn](https://learn.microsoft.com/training/) ja [Google Skills](https://www.skills.google/). Need valmistavad ette algtaseme sertifikaatideks: AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals (AZ-900) ja Google Cloud Digital Leader.

## Keskkond

Igal õppijal on oma AWS-i konto Free planiga. Tee konto enne esimest kohtumist [AWS-i konto juhendi](aws-konto.md) järgi, sest kinnitamine võib võtta tunde. Free planil kaardilt raha ei võeta. Andmebaas ja koormusjaotur kulutavad krediiti tunni kaupa, seepärast kustutad need tunni lõpus. Masin on kohtumiste vahel seisatud. Kuluhoiatus annab teada, kui kulu ületab 10 dollarit.

Azure'i ja Google Cloudi kontot ei pea tegema, sest mõlemad küsivad registreerimisel krediit- või deebetkaarti. Raha kaardilt ei võeta, kaardile tehakse ainult ajutine kuni 1-dollariline broneering. Kui sul on kaart ja tahad proovida, tee konto:

- **Azure:** [Azure'i tasuta konto](https://azure.microsoft.com/pricing/purchase-options/azure-account), 200 dollarit krediiti 30 päevaks ja osa teenuseid tasuta 12 kuud;
- **Google Cloud:** [Free Trial](https://docs.cloud.google.com/free/docs/free-cloud-features), 300 dollarit krediiti 90 päevaks. Tasuta e2-micro masin on ainult USA regioonides.

Siis saad iga praktikumi lisaülesandes teha sama asja ka Azure'is või Google Cloudis. Kui krediit või aeg lõpeb, peatab pakkuja ressursid ise ja raha ei võeta, kui sa ise tasulisele kontole üle ei lähe. Ilma kaardita saad Google Cloudi konsooli proovida [Google Skillsi](https://www.skills.google/) laborites, mis annavad ajutise projekti.
