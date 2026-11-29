# K1 · Pilv ja esimene server

[Loeng 1](loeng.md), [praktikum 1](lab.md), [loeng 2](loeng-ec2.md), [praktikum 2](lab-ssm.md), [kodutöö](kodutoo.md)

Klassis 180 minutit: loeng 50, praktikum 1 60, loeng 2 20, praktikum 2 algus 40, kokkuvõte 10.

**Loeng.** Pilve omadused, oma serveriruum ja pilv, IaaS, PaaS ja SaaS, jagatud vastutus, kolm pakkujat, regioonid ja tsoonid, andmekeskused ja riigipilv Eestis, hinnamudelid. Veebirakenduse osad pilves: DNS, koormusjaotur, tulemüür, server, andmebaas, failid, jälgimine. EC2 osad, IAM-kasutaja, roll ja poliitika, Session Manager SSH asemel.

**Praktikum 1, konsoolis hiirega.** Konto turvamine, regioonid ja masina tüübid, masin `veeb-1` ja turvagrupp, sildid, jälgimine, seiskamine ja Elastic IP, teine masin teises tsoonis. **Praktikum 2.** Session Manager ei tööta, põhjuse leidmine ja IAM-roll, terminalis veebiserver nginx, ketta snapshot, õpetaja kutsumine meeskonda. Masin jääb alles ja seisatakse.

**Iseseisev töö, 13 h.** Praktikum 2 lõpetamine (2 h). Loengu osad 4–7 lugemine (3 h). Joonis oma kontost (1 h). AWS Cloud Practitioner Essentials moodulid 1–3 (4 h). Google Skillsi labor Compute Engine'iga ja Microsoft Learni pilve põhimõistete moodul (2 h). Konto ülevaatus: MFA, kuluhoiatus, kustutamata ressursid (1 h).

??? abstract "Õpiväljundid"
    - selgitad joonise põhjal, mille eest vastutab pakkuja ja mille eest klient EC2 masina puhul;
    - lood konsoolis EC2 masina, mille turvagrupp lubab sisse ainult pordi 80;
    - ühendud masinaga Session Manageriga ilma SSH-võtme ja avatud pordita 22;
    - arvutad, mis maksab sama masina puhul, kui see töötab, seisab või on kustutatud.
