# K3 · Võrk ja kõrge käideldavus

[Loeng](loeng.md), [praktikum](lab.md), [kodutöö](kodutoo.md)

Klassis 180 minutit: loeng 50, praktikum 120, kokkuvõte 10.

**Loeng.** VPC, alamvõrgud kahes tsoonis, avalik ja privaatne alamvõrk, internetivärav, NAT ja VPC lõpp-punktid ning nende kulu, turvagrupp ja võrgu ACL. Koormusjaotur, tervisekontroll, Auto Scaling. DNS (Route 53) ja sisuedastusvõrk (CloudFront), servavõrgu pakkuja Cloudflare: vahemälu, DDoS-kaitse ja WAF.

**Praktikum, konsoolis.** Oma VPC kahe tsooniga. Veebiserver kolib uude VPC-sse, teine server teise tsooni, mõlemad Session Manageriga. Application Load Balancer ja tervisekontroll. Ühe serveri peatamise katse: leht töötab edasi. Koormusjaotur kustutatakse tunni lõpus.

**Iseseisev töö, 13 h.** Praktikumi lõpetamine (2 h). Loengu lugemine ning Azure'i ja Google Cloudi võrgu vasted (3 h). Kodutöö: võrgu joonis ja turvagruppide tabel K3 rakendusele (3 h). Google Skillsi labor VPC võrguga (2 h). Cloud Practitioner Essentials moodulid 6–7 (3 h).

??? abstract "Õpiväljundid"
    - joonistad kahe tsooniga VPC, kus andmebaas on privaatses alamvõrgus;
    - lood turvagrupid, mis lubavad andmebaasi ühendusi ainult veebiserveritelt;
    - seadistad koormusjaoturi, mis jätab katkise serveri tervisekontrolliga välja;
    - demonstreerid, et leht töötab edasi, kui üks server peatatakse.
