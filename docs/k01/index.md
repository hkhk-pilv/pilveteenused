# K1 · Pilv ja esimene server

Esimesel kohtumisel saad teada, mis on pilv ja mille eest seal makstakse, ning ehitad AWS-is veebiserveri, mis töötab kahes tsoonis koormusjaoturi taga.

???+ abstract "Õpiväljundid"
    - selgitad joonise põhjal, mille eest vastutab pakkuja ja mille eest klient EC2 masina puhul;
    - lood veebikonsoolis EC2 masina, mille turvagrupp lubab sisse ainult pordi 80;
    - ühendud masinaga Session Manageriga ilma SSH-võtme ja avatud pordita 22;
    - seadistad kahe tsooni serverite ette koormusjaoturi ja põhjendad, miks rakendus vajab mitut tsooni;
    - arvutad, mis maksab sama masina puhul, kui see töötab, seisab või on kustutatud.

## Materjalid

Tee selles järjekorras:

1. [Loeng 1 · Mis on pilv](loeng.md)
2. [Praktikum 1 · Esimene masin](lab.md)
3. [Loeng 2 · EC2 ja IAM](loeng-ec2.md)
4. [Praktikum 2 · Session Manager ja veebiserver](lab-ssm.md)
5. [Kodutöö](kodutoo.md)

## Klassis, 185 minutit

| Tegevus | Minutit |
|---|---|
| Loeng 1, osad 1, 3, 5 ja 8 | 50 |
| Loeng 2 | 15 |
| Paus | 10 |
| Praktikum 1 | 55 |
| Praktikum 2 kuni koormusjaoturini | 45 |
| Kokkuvõte | 10 |

## Mida teed

- **Loeng 1:** mis on pilv, IaaS, PaaS ja SaaS, jagatud vastutus, regioonid ja tsoonid, kulu.
- **Loeng 2:** millest EC2 masin koosneb, IAM-roll, Session Manager.
- **Praktikum 1:** seadistad konto, lood masina `veeb-1`, jälgid seda, muudad suurust, lisad lisaketta ja taastamise alarmi.
- **Praktikum 2:** leiad, miks Session Manager ei tööta, ja parandad selle rolliga. Paigaldad nginxi ja võtad kasutusele lisaketta. Teed mallist teise serveri teise tsooni, paned mõlema ette koormusjaoturi ja proovid ühe serveri riket.

## Iseseisev töö, 13 tundi

| Töö | Tunde |
|---|---|
| Praktikum 2 lõpetamine: koormusjaotur, rikkekatse, snapshot, koristus | 2 |
| Loengu 1 kodused osad 2, 4, 6, 7 ja 9–12 | 3 |
| [AWS Cloud Practitioner Essentials](https://skillbuilder.aws/), moodulid 1–3 | 4 |
| Google Skillsi labor Compute Engine'iga ja Microsoft Learni pilve põhimõistete moodul | 2 |
| [Kodutöö](kodutoo.md): projekt `status` siltidega ja konto ülevaatus | 2 |
