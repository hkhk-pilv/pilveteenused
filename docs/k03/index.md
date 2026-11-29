# K3 · Võrk ja kõrge käideldavus

???+ abstract "Õpiväljundid"
    - lood kahe tsooniga VPC, kus serverid ja andmebaas on privaatsetes alamvõrkudes;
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
- **Praktikum, nõuete järgi.** Oma VPC kahe tsooniga: avalikud alamvõrgud koormusjaoturile, privaatsed serveritele ja andmebaasile. Turvagrupid ahelas: jaotur võtab porti 80 internetist, serverid ainult jaoturi turvagrupist, andmebaas ainult serverite turvagrupist. Serverid mallist privaatsetes alamvõrkudes ilma avaliku IP-ta, ligipääs Session Manageriga VPC lõpp-punktide kaudu. RDS andmebaas alamvõrgu grupis kahes tsoonis. Ühine failisüsteem EFS, mida mõlemad serverid kasutavad. Rikkekatse: üks server ja üks tsoon maas, leht töötab edasi. Koormusjaotur ja andmebaas kustutatakse tunni lõpus.

## Iseseisev töö, 13 tundi

| Töö | Tunde |
|---|---|
| Praktikumi lõpetamine | 2 |
| Loengu lugemine ning Azure'i ja Google Cloudi võrgu vasted | 3 |
| Kodutöö: veateadetega võrk. Antud VPC-s ei avane leht ja server ei jõua andmebaasini, leia ja paranda vead (marsruut, turvagrupp, võrgu ACL) | 3 |
| Google Skillsi labor VPC võrguga | 2 |
| Cloud Practitioner Essentials moodulid 6–7 | 3 |
