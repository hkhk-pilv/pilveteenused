# K2 · Salvestus, andmebaasid ja saladused

???+ abstract "Õpiväljundid"
    - põhjendad etteantud andmete jaoks valikut S3, EBS ja RDS vahel;
    - taastad S3 versioonide abil kustutatud faili;
    - ühendad rakenduse RDS-i andmebaasiga nii, et parool on Parameter Store'is, mitte koodis;
    - taastad andmebaasi varasemasse ajapunkti.

## Materjalid

1. [Loeng](loeng.md)
2. [Praktikum](lab.md)
3. [Kodutöö](kodutoo.md)

## Klassis, 180 minutit

| Tegevus | Minutit |
|---|---|
| Loeng | 50 |
| Praktikum | 120 |
| Kokkuvõte | 10 |

## Mida teed

- **Loeng.** Ketas, failisüsteem ja objekt (EBS, EFS, S3). S3 ämber, versioonid, salvestusklassid, elutsükli reeglid, ämbri poliitika ja avaliku ligipääsu blokeering. Hallatud andmebaas (RDS) ja masinasse paigaldatud andmebaas: kes uuendab, kes varundab. Relatsiooniline ja NoSQL (DynamoDB). Saladused: Parameter Store, Secrets Manager, KMS. Serverita: Lambda, mis käivitub S3 sündmusest, ja API Gateway.
- **Praktikum, konsoolis.** S3 ämber rakenduse failidele ja varukoopiatele, versioonid, kustutatud faili taastamine, elutsükli reegel. RDS PostgreSQL, veebiserver ühendub sellega, parool Parameter Store'is, masina roll saab seda lugeda. Andmebaasi snapshot ja kustutamine tunni lõpus. Lambda, mis teeb ämbrisse laaditud pildist pisipildi.

## Iseseisev töö, 13 tundi

| Töö | Tunde |
|---|---|
| Praktikumi lõpetamine | 2 |
| Loengu lugemine ning Azure'i ja Google Cloudi salvestuse vasted | 3 |
| Kodutöö: varundusskript, mis laadib logid S3-sse, ja elutsükli reegel | 4 |
| Cloud Practitioner Essentials moodulid 4–5 | 4 |
