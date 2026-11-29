# K3 · Võrk ja kõrge käideldavus

???+ abstract "Õpiväljundid"
    - joonistad kahe tsooniga VPC, kus andmebaas on privaatses alamvõrgus;
    - lood turvagrupid, mis lubavad andmebaasi ühendusi ainult veebiserveritelt;
    - seadistad koormusjaoturi, mis jätab katkise serveri tervisekontrolliga välja;
    - demonstreerid, et leht töötab edasi, kui üks server peatatakse.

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

- **Loeng.** VPC, alamvõrgud kahes tsoonis, avalik ja privaatne alamvõrk, internetivärav, NAT ja VPC lõpp-punktid ning nende kulu, turvagrupp ja võrgu ACL. Koormusjaotur, tervisekontroll, Auto Scaling. DNS (Route 53) ja sisuedastusvõrk (CloudFront), servavõrgu pakkuja Cloudflare: vahemälu, DDoS-kaitse ja WAF.
- **Praktikum, konsoolis.** Oma VPC kahe tsooniga. Veebiserver kolib uude VPC-sse, teine server teise tsooni, mõlemad Session Manageriga. Application Load Balancer ja tervisekontroll. Ühe serveri peatamise katse: leht töötab edasi. Koormusjaotur kustutatakse tunni lõpus.

## Iseseisev töö, 13 tundi

| Töö | Tunde |
|---|---|
| Praktikumi lõpetamine | 2 |
| Loengu lugemine ning Azure'i ja Google Cloudi võrgu vasted | 3 |
| Kodutöö: võrgu joonis ja turvagruppide tabel K3 rakendusele | 3 |
| Google Skillsi labor VPC võrguga | 2 |
| Cloud Practitioner Essentials moodulid 6–7 | 3 |
