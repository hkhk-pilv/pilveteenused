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

Igas kohtumises on 4 akadeemilist tundi: lühike loeng (45–60 min) ja praktikum AWS-is (umbes 2 tundi). Kohtumiste vahel on umbes 13 tundi iseseisvat tööd: praktikumi lõpetamine, kodutöö, pakkuja tasuta kursuse moodulid ja lõputöö osa. Iga teema juures vaatad, kuidas sama asi on lahendatud Azure'is ja Google Cloudis ([Kolm pilve kõrvuti](kolm-pilve.md)).

### K1 · Pilv ja esimene server

**Loeng.** Pilve omadused, oma serveriruum ja pilv, IaaS, PaaS ja SaaS, jagatud vastutus, kolm pakkujat, regioonid ja tsoonid, andmekeskused ja riigipilv Eestis, hinnamudelid. EC2 osad (tüüp, AMI, EBS), IAM-kasutaja, roll ja poliitika, Session Manager SSH asemel.

**Praktikum.** Veebiserver user data skriptiga konsoolis ja CLI-ga. Masin IAM-rolliga ilma SSH-võtme ja avatud pordita, käsud Session Manageriga, ketta snapshot, koristus.

**Iseseisev töö.** Konto turvamine (MFA, IAM-administraator, kuluhoiatus Budgetsis). Kodutöö: skript, mis loob ja kustutab masina valitud regioonis. AWS Cloud Practitioner Essentials moodulid 1–3. Lõputöö: vali rakendus, mille arhitektuuri kursuse jooksul kirjeldad.

??? abstract "Õpiväljundid"
    - selgitad pilve omadusi, teenusemudeleid ja jagatud vastutust;
    - valid regiooni ja masina tüübi ning selgitad, mille eest maksad;
    - annad masinale õigused IAM-rolliga ja avad terminali Session Manageriga;
    - lood, varundad ja kustutad masina konsoolis ja CLI-ga.

### K2 · Salvestus, andmebaasid ja saladused

**Loeng.** Ketas, failisüsteem ja objekt (EBS, EFS, S3). S3 ämber, objekt, versioonid, salvestusklassid, elutsükli reeglid, ämbri poliitika ja avaliku ligipääsu blokeering. Hallatud andmebaas (RDS) ja masinasse paigaldatud andmebaas: kes uuendab, kes varundab. Relatsiooniline ja NoSQL (DynamoDB). Saladused: Parameter Store, Secrets Manager, KMS.

**Praktikum.** Staatiline veebileht S3-s, versioonid ja kustutatud faili taastamine, elutsükli reegel. RDS PostgreSQL privaatselt, EC2 rakendus ühendub sellega, parool Parameter Store'ist rolli kaudu. Automaatne varukoopia ja taastamine ajapunkti.

**Iseseisev töö.** Kodutöö: varundusskript, mis laadib logid S3-sse ja vanad failid liiguvad odavamasse klassi. Cloud Practitioner Essentials moodulid 4–5. Lõputöö: andmete osa, kus ja kuidas andmeid hoitakse ja varundatakse.

??? abstract "Õpiväljundid"
    - valid andmete jaoks sobiva salvestusviisi ja andmebaasi;
    - seadistad S3 ämbri versioonid, elutsükli ja ligipääsu;
    - lood hallatud andmebaasi ja ühendad rakenduse ilma parooli koodi panemata;
    - taastad kustutatud faili ja andmebaasi varasemasse olekusse.

### K3 · Võrk ja kõrge käideldavus

**Loeng.** VPC, alamvõrgud kahes tsoonis, avalik ja privaatne alamvõrk, internetivärav, NAT ja VPC lõpp-punktid (ja nende kulu), security group ja võrgu ACL. Koormusjaotur, Auto Scaling, tervisekontroll. DNS (Route 53) ja CDN (CloudFront) tutvustus.

**Praktikum.** Oma VPC kahe tsooniga, rakendusserverid privaatses alamvõrgus Session Manageriga, Application Load Balancer ja Auto Scaling group. Ühe masina või tsooni kadumise katse: leht töötab edasi.

**Iseseisev töö.** Kodutöö: võrgu joonis ja security group'ide tabel oma lõputöö rakendusele. Azure'i ja Google Cloudi võrgu vasted. Lõputöö: võrgu ja käideldavuse osa.

??? abstract "Õpiväljundid"
    - joonistad ja selgitad kahe tsooniga võrgu avaliku ja privaatse osaga;
    - lood VPC, kus rakendus ja andmebaas ei ole internetist kättesaadavad;
    - seadistad koormusjaoturi ja automaatse skaleerimise;
    - selgitad, kuidas rakendus jääb tööle, kui üks tsoon ei tööta.

### K4 · Konteinerid ja serverita

**Loeng.** Kui palju tööd jääb sinu teha IaaS-i, PaaS-i ja serverita teenuse puhul. Konteineriregister (ECR) ja hallatud konteinerid (ECS Fargate, EKS). Lambda, API Gateway, sündmused ja järjekorrad (SQS, SNS, EventBridge). Vasted Azure'is ja Google Cloudis (Container Apps, Cloud Run, Functions).

**Praktikum.** DevOps Lite rakenduse image ECR-i ja ECS Fargate'i. Lambda funktsioon API kaudu, mis loeb S3-st. Ajastatud Lambda (EventBridge), mis peatab õhtul sildiga masinad.

**Iseseisev töö.** Kodutöö: sama rakenduse kulu võrdlus EC2-l, Fargate'il ja Lambdal. Google Skillsi labor Cloud Runiga. Lõputöö: arvutusteenuse valik ja põhjendus.

??? abstract "Õpiväljundid"
    - valid rakenduse jaoks EC2, konteineri või serverita lahenduse ja põhjendad valikut;
    - käivitad konteineri hallatud teenuses;
    - lood Lambda funktsiooni, mille käivitab API või ajastus;
    - selgitad, milleks on sõnumijärjekord.

### K5 · Taristu koodina ja automaatne tarne

**Loeng.** Taristu koodina pilves: OpenTofu ja Terraform, CloudFormation. Provider, ressurss, muutujad, väljundid, olek S3-s lukustusega, moodulid, triiv. Tarne GitHub Actionsist AWS-i ilma püsiva võtmeta (OIDC ja IAM-roll). Kontrollid enne tarnet: `tofu plan` pull requestis, Checkov ja Trivy.

**Praktikum.** K3 võrk ja rakendus OpenTofu koodina, olek S3-s. GitHub Actions teeb pull requestis plaani ja `main` harus rakendab. Masinasse käsitsi tehtud muudatus ja triivi leidmine.

**Iseseisev töö.** Kodutöö: moodul, mis loob ühe veebirakenduse keskkonna, ja sama moodul kahe keskkonnaga (test ja toodang). Lõputöö: taristu kood või selle olulisim osa.

??? abstract "Õpiväljundid"
    - kirjeldad pilve taristu koodina ja hoiad olekut turvaliselt;
    - seadistad GitHub Actionsi tarne AWS-i ajutiste õigustega;
    - leiad koodi ja tegeliku oleku erinevuse;
    - selgitad, millal valida OpenTofu ja millal pakkuja oma tööriista.

### K6 · Opereerimine, kulu ja pakkuja valik

**Loeng.** CloudWatchi mõõdikud, logid ja alarmid, CloudTrail ja kes mida tegi. Intsidendi käsitlus. Varundus 3-2-1, AWS Backup, RPO ja RTO, taaste teise regiooni. Kulu: Budgets, Cost Explorer, sildid, õige suurus, hinnamudelid. Vastavus: GDPR, andmete asukoht. Kolme pakkuja võrdlus ja algtaseme sertifikaadid.

**Praktikum.** Alarm CPU ja veebilehe kättesaadavuse kohta, teavitus e-postile SNS-iga. Logidest vea leidmine. Rikkeharjutus: andmebaas taastatakse varukoopiast ja mõõdetakse aeg. Lõputöö esitlus.

**Iseseisev töö.** Lõputöö valmimine. Sertifikaadi proovieksam (Cloud Practitioner, AZ-900 või Cloud Digital Leader).

??? abstract "Õpiväljundid"
    - seadistad mõõdikud, logid ja alarmi ning leiad logidest vea põhjuse;
    - koostad varundus- ja taasteplaani ning testid seda;
    - arvutad rakenduse kuukulu kolmes pilves ja leiad kokkuhoiu võimalused;
    - põhjendad pakkuja valikut tehniliste ja mittetehniliste kriteeriumide järgi.

## Lõputöö

Lõputöös kirjeldad ühe rakenduse arhitektuuri pilves. Iga kohtumise järel lisad ühe osa:

1. rakendus ja nõuded (K1);
2. andmed ja varundus (K2);
3. võrk ja käideldavus (K3);
4. arvutusteenuse valik (K4);
5. taristu kood (K5);
6. jälgimine, taasteplaan, kuukulu AWS-is, Azure'is ja Google Cloudis ning pakkuja valik (K6).

Esitled tööd K6-s.

## Iseseisev töö

Kursusel on 80 tundi iseseisvat tööd, umbes 13 tundi kohtumise kohta. Pakkujate tasuta kursused: [AWS Skill Builder](https://skillbuilder.aws/), [Microsoft Learn](https://learn.microsoft.com/training/) ja [Google Skills](https://www.skills.google/). Need valmistavad ette algtaseme sertifikaatideks: AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals (AZ-900) ja Google Cloud Digital Leader.

## Keskkond

Igal õppijal on oma AWS-i konto Free planiga. Tee konto enne esimest kohtumist [AWS-i konto juhendi](aws-konto.md) järgi, sest kinnitamine võib võtta tunde. Free planil kaardilt raha ei võeta. Koormusjaotur, NAT ja andmebaas kulutavad krediiti tunni kaupa, seepärast koristad iga praktikumi lõpus kõik ära.

Azure'i ja Google Cloudi kontot ei pea tegema. Mõlemad küsivad registreerimisel krediitkaarti. Kui sul on konto olemas, võid praktikumi sammud teha ka seal.
