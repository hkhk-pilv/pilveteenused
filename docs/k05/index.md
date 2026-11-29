# K5 · Haldus käsurealt ja taristu koodina

Selle kohtumise loeng ja praktikum on veel koostamisel. Allpool on kohtumise kava.

**Loeng.** Miks konsoolist ei piisa, kui masinaid on palju. AWS CLI: päringud (`--query`), sildid, skriptid. Systems Manager: Run Command, Patch Manager, inventuur, hübriidaktiveerimine serveriruumi masinatele. Taristu koodina: OpenTofu ja Terraform, CloudFormation ja Bicep. Provider, ressurss, muutujad, väljundid, olek S3-s lukustusega, moodulid. Import: `import`-plokid ja `tofu plan -generate-config-out`. Masina image koodina: Packer. Triiv. Tarne GitHub Actionsist ilma püsiva võtmeta (OIDC).

**Praktikum, CLI, SSM ja OpenTofu.** K1–K3 taristu ülevaade CLI-ga ja sildid. Käsk mitmes masinas korraga Run Commandiga. Ressursid imporditakse OpenTofu koodi, kuni `tofu plan` ütleb `No changes`. Andmebaas ja koormusjaotur kirjutatakse koodi ja luuakse uuesti. Käsitsi tehtud muudatus leitakse triivina. GitHub Actionsi tarne seadistus algab klassis ja lõpetatakse kodus.

**Iseseisev töö, 14 h.** Praktikumi lõpetamine: GitHub Actions teeb pull requestis plaani ja `main` harus rakendab, ilma püsiva võtmeta (4 h). Kodutöö: K4 Azure'i veebiserver OpenTofu koodina (`azurerm`), `tofu validate` õnnestub (3 h). Lambda, mis õhtul peatab masinad sildiga `Keskkond=test` (2 h). Cloud Practitioner Essentials ülejäänud moodulid (3 h). Loengu lugemine (2 h).

??? abstract "Õpiväljundid"
    - leiad ja muudad ressursse AWS CLI-ga ja käivitad käsu mitmes masinas korraga ilma SSH-ta;
    - impordid käsitsi loodud ressursid OpenTofu koodi ja oleku;
    - muudad taristut koodiga, loed `tofu plan` väljundit ning leiad triivi;
    - seadistad koodi tarne GitHub Actionsist AWS-i ajutiste õigustega.
