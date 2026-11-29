# K5 · Haldus käsurealt ja taristu koodina

???+ abstract "Õpiväljundid"
    - käivitad Run Commandiga käsu kõigis sildiga masinates korraga;
    - impordid käsitsi loodud ressursid OpenTofu olekusse, kuni `tofu plan` ei näita muudatusi;
    - leiad `tofu plan` väljundist käsitsi tehtud muudatuse (triivi);
    - seadistad GitHub Actionsi tarne AWS-i ilma püsiva pääsuvõtmeta.

## Materjalid

1. [Loeng](loeng.md)
2. [Praktikum](lab.md)
3. [Kodutöö](kodutoo.md)

## Klassis, 180 minutit

| Tegevus | Minutit |
|---|---|
| Loeng | 45 |
| Praktikum | 125 |
| Kokkuvõte | 10 |

## Mida teed

- **Loeng.** Miks konsoolist ei piisa, kui masinaid on palju. AWS CLI: päringud (`--query`), sildid, skriptid. Systems Manager: Run Command, Patch Manager, inventuur, hübriidaktiveerimine serveriruumi masinatele. Taristu koodina: OpenTofu ja Terraform, CloudFormation ja Bicep. Provider, ressurss, muutujad, väljundid, olek S3-s lukustusega, moodulid. Import: `import`-plokid ja `tofu plan -generate-config-out`. Masina image koodina: Packer. Triiv. Tarne GitHub Actionsist ilma püsiva võtmeta (OIDC).
- **Praktikum, CLI, SSM ja OpenTofu.** K1–K3 taristu ülevaade CLI-ga ja sildid. Käsk mitmes masinas korraga Run Commandiga. Ressursid imporditakse OpenTofu koodi, kuni `tofu plan` ütleb `No changes`. Andmebaas ja koormusjaotur kirjutatakse koodi ja luuakse uuesti. Käsitsi tehtud muudatus leitakse triivina. GitHub Actionsi tarne seadistus algab klassis ja lõpetatakse kodus.

## Iseseisev töö, 14 tundi

| Töö | Tunde |
|---|---|
| Praktikumi lõpetamine: GitHub Actions teeb pull requestis plaani ja `main` harus rakendab, ilma püsiva võtmeta | 4 |
| Kodutöö: K4 Azure'i veebiserver OpenTofu koodina (`azurerm`), `tofu validate` õnnestub | 3 |
| Lambda, mis õhtul peatab masinad sildiga `Keskkond=test` | 2 |
| Cloud Practitioner Essentials ülejäänud moodulid | 3 |
| Loengu lugemine | 2 |
