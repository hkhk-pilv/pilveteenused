# Pilveteenused

Kursus tutvustab kolme suurimat avaliku pilve pakkujat: Amazon Web Services (AWS), Microsoft Azure ja Google Cloud. Mõisted ja teenused õpid kõigi kolme kohta. Käega töötad AWS-is, sest seal saab uue konto ilma krediitkaardita.

DevOps Lite kursusel seadistasid Ansible'i, konteinerite ja CI/CD-ga kooli virtuaalmasinaid. Siin teed sama asja pilves: kõigepealt ühe korra konsoolis käsitsi, siis käsurealt või koodiga.

## Teemad kohtumiste kaupa

Iga teema teed kolm korda: kõigepealt konsoolis hiirega, et näha kõiki valikuid, siis AWS CLI käskudega ja lõpuks OpenTofu koodina, mida saab Gitis hoida ja korrata.

| Kohtumine | Teema | Konsool → CLI → OpenTofu |
|---|---|---|
| K1 | Mis on pilv: oma serveriruum ja pilv, IaaS, PaaS ja SaaS, kolm suurt pakkujat, regioonid, konto ja kulu | Veebiserver EC2-s konsoolis ja CLI-ga, koristus |
| K2 | EC2 lähemalt ja turvaline ligipääs: IAM-roll, Session Manager (SSM) ilma SSH-võtmeta, varundus | Sama server kolmel viisil, esimene OpenTofu kood |
| K3 | Salvestus ja andmebaas: S3, elutsükli reeglid, RDS, Azure'i ja Google Cloudi vasted | S3 ja RDS konsoolis, CLI-ga ja OpenTofuga |
| K4 | Võrk: VPC, avalik ja privaatne alamvõrk, security group | Kogu võrk OpenTofuga, Azure'i ja GCP vasted |
| K5 | Rakendus pilves ja automaatne tarne: GitHub Actions paigaldab AWS-i ilma püsiva võtmeta | OpenTofu konveieris |
| K6 | Kulu, jälgimine (CloudWatch), kolm pilve kõrvuti, sertifikaadid | Lõputöö kaitsmine |

## Iseseisev töö

Igale kohtumisele järgneb kodutöö ja pakkujate tasuta kursused: [AWS Skill Builder](https://skillbuilder.aws/), [Microsoft Learn](https://learn.microsoft.com/training/) ja [Google Skills](https://www.skills.google/). Lõputöös kirjeldad ühe rakenduse arhitektuuri kolmes pilves, võrdled hindu ja põhjendad, millise pakkuja valiksid.

## Keskkond

Igal õppijal on oma AWS-i konto Free planiga. Tee konto enne esimest kohtumist [AWS-i konto juhendi](aws-konto.md) järgi, sest kinnitamine võib võtta tunde. Free planil kaardilt raha ei võeta ja kogu kursuse töö kulutab krediidist mõne dollari.

Azure'i ja Google Cloudi kontot ei pea tegema. Mõlemad küsivad registreerimisel krediitkaarti. Kui sul on konto olemas, võid praktikumi sammud teha ka seal.
