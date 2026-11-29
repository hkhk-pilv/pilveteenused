# Pilveteenused

Kursus tutvustab kolme suurimat avaliku pilve pakkujat: Amazon Web Services (AWS), Microsoft Azure ja Google Cloud. Mõisted ja teenused õpid kõigi kolme kohta. Käega töötad AWS-is, sest seal saab uue konto ilma krediitkaardita.

DevOps Lite kursusel automatiseerisid oma virtuaalmasinaid. Siin on fookus teenustel: millised pilveteenused on olemas, millal mida valida, kuidas neid turvaliselt kasutada ja kui palju need maksavad. Automatiseerimisoskus tuleb kasuks, aga see ei ole kursuse eesmärk.

??? abstract "Kursuse õpiväljundid"
    Kursuse lõpuks oskad:

    - selgitada pilvandmetöötluse mõisteid, teenusemudeleid (IaaS, PaaS, SaaS) ja jagatud vastutuse mudelit;
    - valida ülesande jaoks sobiva arvutus-, salvestus-, andmebaasi- ja võrguteenuse ning põhjendada valikut;
    - luua ja hallata AWS-i ressursse konsoolis ja käsureal ning koristada need pärast tööd;
    - seadistada ligipääsu ja turvalisuse põhiasjad: IAM-kasutajad ja rollid, MFA, võrgu reeglid, logid;
    - hinnata teenuste kulu ja seadistada kuluhoiatuse;
    - võrrelda AWS-i, Azure'i ja Google Cloudi vastavaid teenuseid ning põhjendada pakkuja valikut.

## Teemad kohtumiste kaupa

Igas kohtumises on loeng, praktikum AWS-is ja kodutöö. Iga teema juures vaatad, kuidas sama asi on lahendatud Azure'is ja Google Cloudis ([Kolm pilve kõrvuti](kolm-pilve.md)).

### K1 · Mis on pilv

Pilve omadused, oma serveriruum ja pilv, IaaS, PaaS ja SaaS, kolm suurt pakkujat, regioonid ja käideldavustsoonid, andmekeskused (ka Eestis), kulumudelid, konto turvamine. Praktikumis teed veebiserveri EC2-s konsoolis ja CLI-ga ning kustutad selle.

??? abstract "Õpiväljundid"
    - selgitad pilve viit omadust ja teenusemudelite erinevust;
    - nimetad, mille eest vastutab pakkuja ja mille eest klient;
    - valid regiooni ja selgitad, miks see on oluline;
    - lood ja kustutad EC2 masina konsoolis ja CLI-ga.

### K2 · Arvutusteenus ja ligipääs

EC2 masina osad (tüüp, AMI, EBS), varundus snapshot'iga, Elastic IP, IAM-kasutaja, roll ja poliitika, Session Manager SSH asemel. Lisaks näed, kuidas sama masin kirjeldatakse koodina.

??? abstract "Õpiväljundid"
    - valid masina tüübi ja selgitad, mille eest maksad ka seisatud masina puhul;
    - eristad IAM-kasutajat, rolli ja poliitikat ning annad masinale õigused rolliga;
    - avad masinas terminali Session Manageriga ilma avatud pordita;
    - teed kettast varukoopia ja selgitad, millal seda vaja on.

### K3 · Salvestus ja andmebaasid

Objektisalvestus S3: ämber, objekt, versioonid, salvestusklassid ja elutsükli reeglid, staatiline veebileht. Ketas, failisüsteem ja objekt. Hallatud andmebaas RDS võrreldes ise paigaldatud andmebaasiga, automaatne varundus. Azure'i ja Google Cloudi vasted.

??? abstract "Õpiväljundid"
    - valid andmete jaoks sobiva salvestusviisi (ketas, failisüsteem, objekt);
    - lood S3 ämbri, seadistad versioonid ja elutsükli reegli;
    - avaldad staatilise veebilehe ja piirad ligipääsu ämbrile;
    - võrdled hallatud andmebaasi ja masinasse paigaldatud andmebaasi vastutuse ja kulu järgi.

### K4 · Võrk ja turvalisus

VPC, avalik ja privaatne alamvõrk, marsruuditabel, internetivärav ja NAT, security group ja võrgu ACL. Vähima õiguse põhimõte, MFA, CloudTrail ja kes mida tegi. Jagatud vastutus praktikas.

??? abstract "Õpiväljundid"
    - joonistad ja selgitad kaheosalise võrgu (avalik ja privaatne alamvõrk);
    - lood VPC, kus andmebaas ei ole internetist kättesaadav;
    - koostad IAM-poliitika, mis lubab ainult vajalikku;
    - leiad CloudTrailist, kes ja millal ressursi muutis.

### K5 · Rakendus pilves: PaaS ja serverita

Kui palju tööd jääb sinu teha IaaS-i, PaaS-i ja serverita teenuse puhul. Lambda ja API Gateway, konteinerid hallatud teenuses, sündmused ja järjekorrad (SQS, SNS). Rakenduse paigaldus GitHub Actionsist AWS-i ilma püsiva võtmeta.

??? abstract "Õpiväljundid"
    - valid rakenduse jaoks IaaS-i, PaaS-i või serverita lahenduse ja põhjendad valikut;
    - lood Lambda funktsiooni ja avaldad selle API kaudu;
    - selgitad, milleks on sõnumijärjekord ja millal seda kasutada;
    - paigaldad rakenduse GitHub Actionsist AWS-i ajutiste õigustega.

### K6 · Kulu, jälgimine ja pakkuja valik

Hinnakalkulaator, Budgets ja Cost Explorer, sildid kulude jaotamiseks. CloudWatchi mõõdikud, logid ja alarm. Kõrge käideldavus ja taaste: mitu tsooni, varukoopia, RPO ja RTO. Kolme pakkuja võrdlus ja sertifikaadid. Lõputöö esitlus.

??? abstract "Õpiväljundid"
    - arvutad rakenduse kuukulu kolmes pilves ja võrdled tulemusi;
    - seadistad kuluhoiatuse ja CloudWatchi alarmi;
    - selgitad, kuidas rakendus jääb tööle, kui üks tsoon ei tööta;
    - põhjendad pakkuja valikut tehniliste ja mittetehniliste kriteeriumide järgi.

## Lõputöö

Lõputöös kirjeldad ühe rakenduse arhitektuuri pilves: joonis, valitud teenused ja põhjendus, turvalisus, kuukulu AWS-is, Azure'is ja Google Cloudis ning pakkuja valik. Esitled tööd K6-s.

## Iseseisev töö

Igale kohtumisele järgneb kodutöö ja pakkujate tasuta kursused: [AWS Skill Builder](https://skillbuilder.aws/), [Microsoft Learn](https://learn.microsoft.com/training/) ja [Google Skills](https://www.skills.google/). Need valmistavad ette ka algtaseme sertifikaatideks: AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals (AZ-900) ja Google Cloud Digital Leader.

## Keskkond

Igal õppijal on oma AWS-i konto Free planiga. Tee konto enne esimest kohtumist [AWS-i konto juhendi](aws-konto.md) järgi, sest kinnitamine võib võtta tunde. Free planil kaardilt raha ei võeta ja kogu kursuse töö kulutab krediidist mõne dollari.

Azure'i ja Google Cloudi kontot ei pea tegema. Mõlemad küsivad registreerimisel krediitkaarti. Kui sul on konto olemas, võid praktikumi sammud teha ka seal.
