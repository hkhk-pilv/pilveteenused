---
tags:
  - AWS
  - EC2
  - IAM
  - Systems Manager
---

# Praktikum: roll, Session Manager ja varukoopia

Esimeses praktikumis tegid konsoolis masina `veeb-1`, aga masinasse sisse ei pääsenud. Nüüd lisad masinale IAM-rolli ja avad terminali Session Manageriga, ilma SSH-võtme ja avatud pordita 22. Terminalis paigaldad veebiserveri ja võtad kasutusele lisaketta. Siis teed serverist malli, mallist teise serveri teise tsooni ja paned mõlema ette koormusjaoturi. Lõpus teed varukoopia ja koristad.

Kõik teed konsoolis piirkonnas `eu-north-1` (Stockholm).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 232" role="img" aria-label="Brauser avab Session Manageri kaudu terminali masinas veeb-1, mille SSM Agent ühendub ise välja ja mille õigused annab veeb-roll; masina kettast tehakse snapshot" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<g transform="translate(20,40) scale(1.2)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="22" height="15" rx="1"/><path d="M5 30 h30 l-3-5 h-24z"/></g>
<text class="b" x="45" y="105" text-anchor="middle">Brauser</text>
<text class="s" x="45" y="121" text-anchor="middle">konsool</text>
<line class="a" x1="75" y1="65" x2="160" y2="65" marker-end="url(#lxa)"/>
<text class="s" x="117" y="58" text-anchor="middle">Connect</text>
<g transform="translate(175,40) scale(1.2)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="b" x="200" y="105" text-anchor="middle">Systems Manager</text>
<text class="s" x="200" y="121" text-anchor="middle">Session Manager</text>
<line class="a" x1="330" y1="65" x2="240" y2="65" marker-end="url(#lxa)"/>
<text class="s" x="287" y="58" text-anchor="middle">HTTPS välja</text>
<rect class="ok" x="335" y="20" width="200" height="120" rx="10" style="fill-opacity:.08"/>
<text class="b" x="435" y="40" text-anchor="middle">veeb-1</text>
<g transform="translate(355,50) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="24" height="8" rx="1"/><rect x="8" y="16" width="24" height="8" rx="1"/><rect x="8" y="26" width="24" height="8" rx="1"/><path d="M12 10 h2 M12 20 h2 M12 30 h2"/></g>
<text class="s" x="375" y="105" text-anchor="middle">SSM Agent</text>
<g transform="translate(455,50) scale(1)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="18" width="20" height="15" rx="2"/><path d="M14 18 v-5 a6 6 0 0 1 12 0 v5"/><circle cx="20" cy="25" r="2"/></g>
<text class="s" x="475" y="105" text-anchor="middle">veeb-roll</text>
<rect class="bad" x="345" y="150" width="180" height="40" rx="6"/><text class="b" x="435.0" y="167.0" text-anchor="middle">veeb-sg</text><text class="s" x="435.0" y="183.0" text-anchor="middle">sisse ainult port 80, 22 kinni</text>
<g transform="translate(590,40) scale(1.2)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="28" height="18" rx="2"/><circle cx="20" cy="21" r="5"/><path d="M14 12 l2-4 h8 l2 4"/></g>
<text class="b" x="615" y="105" text-anchor="middle">Snapshot</text>
<text class="s" x="615" y="121" text-anchor="middle">veeb-1-k1</text>
<line class="a" x1="537" y1="80" x2="585" y2="70" marker-end="url(#lxa)"/>
<text class="s" x="345" y="220" text-anchor="middle">SSH-võtit ega avatud porti 22 pole. Terminal tuleb agendi enda ühenduse kaudu.</text>
</svg>
<figcaption>Joonis 1. Mida praktikumis ehitad (Talvik, 2026).</figcaption>
</figure>

## Algseis ja tulemus

Masin `veeb-1` ja turvagrupp `veeb-sg` on esimesest praktikumist olemas.

Sinu ülesanne:

- leida, miks Session Manager ei tööta, ja parandada see IAM-rolliga;
- paigaldada terminalis nginx ja võtta kasutusele lisaketas;
- teha `veeb-1`-st mall ja mallist `veeb-2` teise tsooni;
- panna mõlema ette koormusjaotur ja proovida, et leht töötab ühe serveri rikkel;
- teha snapshot, koristada ja esitada `logid/02-ssm.txt`.

??? abstract "Õpiväljundid"
    - leiad, miks Session Manager masinat ei näe, ja parandad selle IAM-rolliga;
    - kontrollid Linuxi serveris teenust, logi ja kettaruumi;
    - võtad masinas kasutusele lisaketta;
    - lood masinast malli ja mallist samasuguse masina teise tsooni;
    - seadistad koormusjaoturi, mis jätab peatatud serveri välja.

## Abi ja taastamine

Kui Session Manager masinat ei näe, kontrolli rolli (samm 1.2) ja taaskäivita masin. Kui masin on katki, lülita välja kustutamise kaitse, kustuta masin, tee esimese praktikumi järgi uus `veeb-1` ja jätka sammust 1.2.

## Osa 1 · Roll ja Session Manager

### 1.0 Proovi ühenduda

Vali `veeb-1`, vajuta **Connect** ja ava vaheleht **Session Manager**.

??? success "Oodatav tulemus"
    Nupp **Connect** on hall ja all on teade, et SSM Agent ei ole ühendatud või masinal puudub vajalik roll.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 130" role="img" aria-label="Ilma rollita on Session Manageri Connect nupp hall, pärast veeb-roll lisamist avaneb terminal" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="170" y="22" text-anchor="middle">Enne: roll puudub</text>
<text class="t" x="520" y="22" text-anchor="middle">Pärast: roll on masinal</text>
<rect class="box" x="20" y="40" width="130" height="50" rx="6"/><text class="b" x="85.0" y="62.0" text-anchor="middle">Konsool</text><text class="s" x="85.0" y="78.0" text-anchor="middle">Connect</text>
<line class="a" x1="150" y1="65" x2="198" y2="65" marker-end="url(#lxa)"/>
<rect class="bad" x="200" y="40" width="130" height="50" rx="6"/><text class="b" x="265.0" y="62.0" text-anchor="middle">veeb-1</text><text class="s" x="265.0" y="78.0" text-anchor="middle">SSM Agent: õigus puudub</text>
<text class="s" x="170" y="115" text-anchor="middle">Connect nupp on hall</text>
<rect class="box" x="370" y="40" width="130" height="50" rx="6"/><text class="b" x="435.0" y="62.0" text-anchor="middle">Konsool</text><text class="s" x="435.0" y="78.0" text-anchor="middle">Connect</text>
<line class="a" x1="500" y1="65" x2="548" y2="65" marker-end="url(#lxa)"/>
<rect class="ok" x="550" y="40" width="130" height="50" rx="6"/><text class="b" x="615.0" y="62.0" text-anchor="middle">veeb-1</text><text class="s" x="615.0" y="78.0" text-anchor="middle">veeb-roll</text>
<text class="s" x="520" y="115" text-anchor="middle">terminal avaneb brauseris</text>
</svg>
<figcaption>Joonis 1.1. Sama masin enne ja pärast rolli lisamist (Talvik, 2026).</figcaption>
</figure>

Masinas töötab SSM Agent, aga ta ei saa Systems Manageriga rääkida, sest tal pole õigust. Õigus tuleb IAM-rollist, mida masinal veel pole. Seda viga näed töökohas sageli: masin on üleval, aga Session Manager seda ei näe.

??? question "Leia põhjus"
    Ava masina vaheleht **Security**. Mis on väljal **IAM Role**? Ava ka [Session Manageri veaotsingu juhend](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-troubleshooting.html) ja leia, mis on masina jaoks kolm eeldust.

    ??? success "Vastus"
        **IAM Role** on tühi. Eeldused on: masinas töötab SSM Agent (Amazon Linux 2023-s on see olemas), masinal on roll poliitikaga `AmazonSSMManagedInstanceCore` ja masin saab väljuva HTTPS-ühenduse Systems Manageri teenusesse. Puudu on teine.

### 1.1 IAM-roll

Masin vajab õigust Systems Manageriga suhelda. Õiguse annab roll, mida EC2 tohib kasutada.

1. Ava **IAM → Roles → Create role**.
2. **Trusted entity type**: **AWS service**, **Use case**: **EC2**. Vajuta **Next**.
3. Otsi poliitika `AmazonSSMManagedInstanceCore`, märgi see ja vajuta **Next**.
4. **Role name**: `veeb-roll`. Vajuta **Create role**.

Juhend piltidega: [IAM-roll AWS-i teenusele](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-service.html).

??? success "Oodatav tulemus"
    Rollide loendis on `veeb-roll`. Rolli lehel **Permissions** on poliitika `AmazonSSMManagedInstanceCore` ja **Trust relationships** all teenus `ec2.amazonaws.com`.

Konsool lõi koos rolliga samanimelise instance profile'i. Instance profile on ümbris, mille kaudu roll masinale antakse.

### 1.2 Roll masinale

Vali **EC2 → Instances** masin `veeb-1` ja **Actions → Security → Modify IAM role**. Vali `veeb-roll` ja vajuta **Update IAM role**.

Masinas töötav SSM Agent märkab rolli mõne minuti jooksul. Kui pärast 5 minutit masinat Session Manageris pole, taaskäivita masin (**Instance state → Reboot instance**).

??? question "Kontrolli ennast"
    Masinal ei ole võtit ja turvagrupp lubab sisse ainult porti 80. Kuidas sa masinasse sisse saad?

    ??? success "Vastus"
        SSM Agent masinas ühendub ise väljapoole Systems Manageri teenusesse HTTPS-iga. Seanss tuleb sama ühenduse kaudu, sissetulevat porti pole vaja.

### 1.3 Terminal brauseris

Vali masin, vajuta **Connect**, vahelehel **Session Manager** vajuta **Connect**. Avaneb Linuxi terminal brauseris. See on sama Linuxi terminal nagu SSH-ga, ainult võtit ja avatud porti pole vaja.

Vaata kõigepealt, kes sa oled ja mis masinas töötab:

```bash
whoami
cat /etc/os-release | head -2
sudo systemctl status amazon-ssm-agent --no-pager | head -3
df -h /
```

??? success "Oodatav tulemus"
    Kasutaja on `ssm-user`, süsteem Amazon Linux 2023, teenus `amazon-ssm-agent` on olekus `active (running)` ja ketas on 8 GB.

??? warning "Kui Connect nupp on hall või näitab viga"
    - Oota veel 2–3 minutit ja proovi uuesti.
    - Kontrolli masina vahelehel **Security**, et **IAM Role** on `veeb-roll`.
    - Masin vajab väljaminevat ühendust internetti. Turvagrupi **Outbound rules** peab lubama kõike (vaikimisi lubab).

### 1.4 Veebiserver

Nüüd teed masinast veebiserveri. Amazon Linux kasutab paketihaldurit `dnf` nagu AlmaLinux.

```bash
sudo dnf install -y nginx
echo "<h1>Tere pilvest!</h1><p>$(hostname)</p>" | sudo tee /usr/share/nginx/html/index.html
sudo systemctl enable --now nginx
sudo systemctl status nginx --no-pager | head -3
sudo journalctl -u nginx --no-pager | tail -5
curl -s localhost
```

??? success "Oodatav tulemus"
    nginx on olekus `active (running)` ja `curl` näitab lehte, kus on „Tere pilvest!“ ja masina hostinimi.

Ava brauseris `http://<avalik-IP>`. Turvagrupp `veeb-sg` lubab porti 80 juba esimesest praktikumist.

??? success "Oodatav tulemus"
    Brauseris on sama leht.

Pane aadress oma repositooriumi, siis näeb laboritahvel, kas su leht vastab. Ava repositoorium, vali **Add file → Create new file**, nimeks `url.txt` ja sisuks üks rida: `http://<avalik-IP>`. Vajuta **Commit changes**. Kui avalik IP muutub, muuda ka see rida.

??? warning "Kui leht ei avane"
    Mõtle enne vihjete avamist: päring läbib brauseri, turvagrupi ja masina. Kus neist võib see peatuda?

    ??? tip "Vihjed"
        - Brauser asendas `http://` väärtusega `https://`. Kirjuta aadressi algusesse `http://`.
        - Avalik IP muutus, kui masin oli vahepeal seisatud. Vaata uus aadress vahelehelt **Details**.
        - Vahelehel **Security** peab grupis olema reegel `HTTP`, port 80, allikas `0.0.0.0/0`.

### 1.5 Lisaketas kasutusele

Esimeses praktikumis lisasid masinale 2 GiB ketta `veeb-andmed`. Linux näeb seda, aga sellel pole veel failisüsteemi ([ketta kasutusele võtmine](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html)).

```bash
lsblk
sudo mkfs -t xfs /dev/nvme1n1
sudo mkdir -p /andmed
sudo mount /dev/nvme1n1 /andmed
echo "/dev/nvme1n1 /andmed xfs defaults,nofail 0 2" | sudo tee -a /etc/fstab
df -h /andmed
```

??? success "Oodatav tulemus"
    `lsblk` näitab kahte ketast: `nvme0n1` (8G, süsteem) ja `nvme1n1` (2G). Lõpus on `/andmed` umbes 2 GB suurune.

??? warning "Kui ketta nimi on teine"
    Vaata `lsblk` väljundist 2G ketta nime ja kasuta seda. `mkfs` kustutab kettalt kõik, seega ära kasuta seda 8G ketta peal.

??? question "Kontrolli ennast"
    Milleks on rida failis `/etc/fstab`?

    ??? success "Vastus"
        Ilma selleta ei ühendata ketast pärast taaskäivitust uuesti. `nofail` hoiab ära, et masin ei käivitu, kui ketas puudub.

### 1.6 Kes masinas käis

Ava **Systems Manager → Session Manager → Session history**. Seal on sinu seanss, kasutaja ja aeg. Sama info on CloudTrailis, mis salvestab kõik AWS-i API kutsed.

??? question "Olukord: töötaja lahkus"
    Ettevõttes on 30 serverit. Töötaja, kes lahkus, oli kõigisse SSH-võtmega sisse loginud. Mida tuleb teha SSH puhul ja mida Session Manageri puhul?

    ??? success "Vastus"
        SSH puhul tuleb töötaja võti eemaldada kõigi 30 serveri failist `authorized_keys`. Session Manageri puhul eemaldatakse tema IAM-kasutaja või õigused ühest kohast ja ligipääs kaob kõigisse serveritesse korraga.

### 1.7 Õpetajale ligipääs

Õpetaja peab nägema sinu masinaid, kui vajad abi või kui tööd kontrollitakse. Kutsu õpetaja oma AWS-i meeskonda. Meeskonna liige saab arendaja õigused sinu projektis, aga ei saa muuta arveldust ega kontot. Õpetaja ainult vaatab, kui vajad abi.

1. Ava konsooli avalehel **Manage team** (või aadress `settings.aws.com/team`).
2. Vajuta **Invite new team member**.
3. Kirjuta väljale **Email** õpetaja kooli e-posti aadress ja vali oma projekt.
4. Vajuta **Send invitation**.

??? success "Oodatav tulemus"
    Vahelehel **Manage invitations** on õpetaja kutse olekus ootel.

Ligipääsu saad igal ajal ära võtta: vali õpetaja loendist ja vajuta **Remove**.

## Osa 2 · Kaks serverit ja koormusjaotur

### 2.1 Mall

Nüüd on `veeb-1` töötav veebiserver. Teed sellest malli ehk oma **AMI**, mallist teise serveri teise tsooni ja paned mõlema ette koormusjaoturi. Mallist saab teha kümme ühesugust masinat, kus on kõik sama tarkvara ja seadistus ([AMI loomine](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html)).

1. Vali `veeb-1` ja **Actions → Image and templates → Create image**. Nimi `veeb-mall`, märgi **Reboot instance**. Vajuta **Create image**.
2. Ava **EC2 → AMIs** ja oota, kuni olek on **Available**, see võtab paar minutit.

??? success "Oodatav tulemus"
    Loendis on `veeb-mall`. Selle juurde tekkis kaks snapshot'i (**EC2 → Snapshots**), sest mall sisaldab ka lisaketast `veeb-andmed`.

### 2.2 Teine server teises tsoonis

Vali `veeb-mall` ja **Launch instance from AMI**. Täida:

- **Name**: `veeb-2`, **Instance type** `t3.micro`, **Key pair** ilma võtmeta;
- **Network settings → Edit → Subnet**: vali ise alamvõrk, mille tsoon erineb `veeb-1` tsoonist. **Select existing security group**: `veeb-sg`.

Vajuta **Launch instance**.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 215" role="img" aria-label="Masin veeb-1 tsoonis a ja veeb-2 tsoonis b, kolmas tsoon c on vaba" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="670" height="170" rx="10"/>
<text class="t" x="28" y="32" text-anchor="start">eu-north-1</text>
<rect class="box" x="30" y="45" width="200" height="120" rx="8" style="fill-opacity:.3"/>
<text class="b" x="130" y="65" text-anchor="middle">eu-north-1a</text>
<rect class="ok" x="60" y="80" width="140" height="56" rx="6"/><text class="b" x="130.0" y="105.0" text-anchor="middle">veeb-1</text><text class="s" x="130.0" y="121.0" text-anchor="middle">t3.micro · eu-north-1a</text>
<rect class="box" x="245" y="45" width="200" height="120" rx="8" style="fill-opacity:.3"/>
<text class="b" x="345" y="65" text-anchor="middle">eu-north-1b</text>
<rect class="hi" x="275" y="80" width="140" height="56" rx="6"/><text class="b" x="345.0" y="105.0" text-anchor="middle">veeb-2</text><text class="s" x="345.0" y="121.0" text-anchor="middle">t3.micro · eu-north-1b</text>
<rect class="box" x="460" y="45" width="200" height="120" rx="8" style="fill-opacity:.3"/>
<text class="b" x="560" y="65" text-anchor="middle">eu-north-1c</text>
<text class="s" x="560" y="115" text-anchor="middle">vaba tsoon</text>
<text class="s" x="345" y="205" text-anchor="middle">Kaks samasugust masinat eri andmekeskustes. Sammus 2.4 tuleb mõlema ette koormusjaotur.</text>
</svg>
<figcaption>Joonis 2.1. Kaks masinat eri tsoonides (Talvik, 2026).</figcaption>
</figure>

??? success "Oodatav tulemus"
    Loendis on kaks masinat eri tsoonides. `veeb-2` avalik aadress näitab brauseris sama lehte, sest mallis on nginx ja leht. Lehel on `veeb-1` hostinimi, sest leht kopeeriti mallist.


### 2.3 Lehel näha, kumb server vastab

Ava `veeb-2` Session Manageriga (roll on mallist kaasas) ja kirjuta lehele selle masina nimi:

```bash
echo "<h1>Tere pilvest!</h1><p>$(hostname)</p>" | sudo tee /usr/share/nginx/html/index.html
```

### 2.4 Koormusjaotur

**Application Load Balancer** võtab päringud vastu ühel aadressil ja jagab need serverite vahel. Kui server ei vasta tervisekontrollile, jätab jaotur selle välja ([ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html), [loomise juhend](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html)).

1. **EC2 → Target Groups → Create target group**: tüüp **Instances**, nimi `veeb-tg`, protokoll HTTP 80, tervisekontroll `/`. Vali `veeb-1` ja `veeb-2`, **Include as pending below**, **Create target group**.
2. **EC2 → Load Balancers → Create load balancer → Application Load Balancer**: nimi `veeb-alb`, **Internet-facing**, vali vähemalt kaks tsooni, kus su masinad on. Turvagrupp `veeb-sg`. Kuulaja HTTP 80 suunab sihtgruppi `veeb-tg`.
3. Oota, kuni olek on **Active** (paar minutit), ja ava jaoturi **DNS name** brauseris. Värskenda lehte mitu korda.

??? success "Oodatav tulemus"
    Leht näitab vaheldumisi `veeb-1` ja `veeb-2` hostinime. **Target Groups → veeb-tg → Targets** all on mõlemad olekus **healthy**.

Lisa repositooriumi faili `url.txt` teine rida jaoturi aadressiga: `http://<jaoturi-DNS-nimi>`. Laboritahvel näitab siis, mitu serverit jaoturi taga vastab, ka rikkekatse ajal.

### 2.5 Rikkekatse

Seiska `veeb-1` ja värskenda jaoturi lehte.

??? success "Oodatav tulemus"
    Seiskamise ajal võib üks päring anda vea 502, siis vastab ainult `veeb-2`. Sihtgrupis on `veeb-1` olekus **unused** või **unhealthy**. Kasutaja jaoks leht töötab edasi. Käivita `veeb-1` uuesti.

??? question "Kontrolli ennast"
    Kumb on parem: üks suur masin või kaks väikest eri tsoonides koormusjaoturi taga? Millal on ikkagi mõistlik üks masin?

    ??? success "Vastus"
        Kaks masinat eri tsoonides talub masina ja tsooni riket ning masinaid saab ükshaaval uuendada. Üks masin on odavam ja lihtsam, see sobib testimiseks või süsteemile, mille katkestus ei ole kriitiline.

### 2.6 Tõend

Tõend tehakse ühe korraga, enne koristust, kui jaotur veel töötab. Ava `veeb-1` terminal (**Connect → Session Manager**). Kirjuta esimesele reale oma jaoturi DNS-nimi ja käivita kogu plokk:

```bash
ALB=<jaoturi-DNS-nimi>
whoami
systemctl status nginx --no-pager | head -3
curl -s localhost
df -h /andmed
for i in 1 2 3 4; do curl -s http://$ALB; echo; done
```

Märgi terminalis kogu väljund hiirega, kopeeri see ja salvesta oma arvutis faili `02-ssm.txt`.

??? success "Oodatav tulemus"
    `ssm-user`, nginx `active (running)`, leht „Tere pilvest!“, `/andmed` umbes 2 GB ja jaoturi päringutes kaks erinevat hostinime `ip-…`.

??? warning "Kui `/andmed` puudub"
    Pärast rikkekatset käivitus masin uuesti. Kui ketas ei ühendunud, on rida failis `/etc/fstab` vigane. Vaata osa 1.5 ja tee `sudo mount -a`.

!!! warning "Tähelepanu: koormusjaotur maksab tunni kaupa"
    Kustuta lõpus `veeb-alb`, sihtgrupp `veeb-tg` ja masin `veeb-2`. Mall `veeb-mall` ja `veeb-1` jäävad alles, K3-s ehitad sama taristu oma võrku.

## Osa 3 · Varukoopia snapshot'iga

Masina ketas on eraldi EBS-ressurss. Snapshot on ketta koopia, millest saab hiljem uue ketta või masina luua ([EBS snapshots](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-snapshots.html)).

1. Vali masin `veeb-1`, vahelehel **Storage** klõpsa ketta ID-l (`vol-…`).
2. **Actions → Create snapshot**, kirjeldus „veeb-1 enne K2“, silt `Name` = `veeb-1-k1`. Vajuta **Create snapshot**.
3. Ava **EC2 → Snapshots** ja oota, kuni olek on **Completed**.

??? success "Oodatav tulemus"
    Snapshot `veeb-1-k1`, suurus 8 GiB, olek **Completed**. Esimene snapshot võtab mõne minuti.

??? question "Kontrolli ennast"
    Snapshot maksab gigabaidi kohta kuus. Miks on see odavam kui seisatud masin?

    ??? success "Vastus"
        Snapshot hoiab ainult kasutatud ja muutunud andmeid, seega on see tavaliselt odavam. Seisatud masina ketas maksab alati täies suuruses.

## Osa 4 · Koristus ja masin seisma

Kustuta `veeb-alb`, siis `veeb-tg` (sihtgrupi saab kustutada alles siis, kui jaotur on kadunud) ja `veeb-2`. Mallist tehtud masina lisaketas ei kustu koos masinaga: ava **EC2 → Volumes**, leia olekus **Available** 2 GiB ketas ja kustuta see. Siis vali `veeb-1` ja **Instance state → Stop instance**. Masin, roll, turvagrupp, mall ja snapshot jäävad alles järgmiseks kohtumiseks. Seisatud masin ei maksa tööaja eest, ainult ketta eest.

## Töö esitamine

Enne esitamist kontrolli:

- [ ] `veeb-1`-l on roll `veeb-roll` ja Session Manager töötab;
- [ ] snapshot `veeb-1-k1` on olekus **Completed**, mall `veeb-mall` on **Available**;
- [ ] `veeb-alb`, `veeb-tg` ja `veeb-2` on kustutatud, `veeb-1` on **Stopped**.

Laadi fail `02-ssm.txt` oma repositooriumi kausta `logid`: **Add file → Upload files**, vaata [Töö esitamine](../esitamine.md). Kui laadid hiljem parandatud faili, kirjutab see vana üle.

Praktikum 2 annab 40 punkti 60-st. Automaatkontroll otsib failist:

| Kontroll | Punktid | Käsk | Osa |
|---|---|---|---|
| `ssm-user` | 10 | `whoami` | 2.6 |
| nginx `active (running)` | 10 | `systemctl status nginx` | 2.6 |
| „Tere pilvest“ | 10 | `curl -s localhost` | 2.6 |
| `/andmed` | 5 | `df -h /andmed` | 2.6 |
| kaks erinevat hostinime, mis algavad `ip-` | 5 | jaoturi `curl` tsükkel | 2.6 |

Laboritahvlil on praktikum 2 vahelehel **P2**. Seal on ka kontroll, kas su leht vastab aadressil, mille kirjutasid faili `url.txt`.

Tulemuse näed Classroom 50-s.

## Lisaülesanded

Lisaülesannetes teed sama asja teisel viisil.

??? example "1 · Seanss CloudShellist"
    Session Manageri seansi saab avada ka käsurealt. CloudShellis on vajalik plugin olemas ([plugin](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-install-plugin.html)).

    ```bash
    ID=$(aws ec2 describe-instances --filters "Name=tag:Name,Values=veeb-1" "Name=instance-state-name,Values=running" \
      --query 'Reservations[0].Instances[0].InstanceId' --output text)
    aws ssm start-session --target "$ID"
    ```

    Seansist väljud käsuga `exit`.

??? example "2 · Käsk ilma terminalita"
    Session Manager oskab käivitada üksiku käsu, ilma et keegi terminali avaks. Seda kasutatakse skriptides ja mitme masina korraga haldamisel (K5).

    ```bash
    CMD=$(aws ssm send-command --instance-ids "$ID" --document-name AWS-RunShellScript \
      --parameters 'commands=["hostname","uptime","df -h /"]' --query Command.CommandId --output text)
    sleep 5
    aws ssm get-command-invocation --command-id "$CMD" --instance-id "$ID" \
      --query '[Status,StandardOutputContent]' --output text
    ```

    Miks on kasutaja siin `root`, aga brauseri seansis `ssm-user`?

    ??? success "Vastus"
        `send-command` käivitab käsu agendi nimel, agent töötab administraatori õigustes. Interaktiivne seanss avatakse eraldi kasutajana `ssm-user`, kellel on `sudo` õigus.

??? example "3 · Roll ja instance profile käsurealt"
    Rolli loomisel tegi konsool korraga usalduspoliitikaga rolli, lisas poliitika ja lõi instance profile'i. Tee sama CLI-ga rolliga `veeb-roll-cli` ([IAM CLI](https://docs.aws.amazon.com/cli/latest/reference/iam/)): `create-role`, `attach-role-policy`, `create-instance-profile`, `add-role-to-instance-profile`. Kustuta pärast tagurpidi järjekorras: `remove-role-from-instance-profile`, `delete-instance-profile`, `detach-role-policy`, `delete-role`.

??? example "4 · Masin snapshot'ist"
    Tee snapshot'ist uus ketas teises tsoonis (**Snapshots → Actions → Create volume from snapshot**) ja vaata, et suurus ja sisu on samad. Kustuta ketas pärast. Kus seda töökohas vaja läheb?

    ??? success "Vastus"
        Masina taastamisel pärast viga või kustutamist ja masina kolimisel teise tsooni või regiooni.

??? example "5 · Sama Azure'is ja Google Cloudis"
    Azure'is on Session Manageri vaste **Azure Bastion** ja Google Cloudis **Identity-Aware Proxy** (IAP). Loe [Azure Bastioni](https://learn.microsoft.com/azure/bastion/bastion-overview) ja [IAP TCP edastuse](https://cloud.google.com/iap/docs/using-tcp-forwarding) kirjeldust. Mis on sarnane ja mis erineb? Kumb neist maksab eraldi?

    ??? success "Vastus"
        Kõik kolm võimaldavad masinasse siseneda ilma avaliku SSH-pordita ja kontrollivad õigusi pilve kasutajahalduse kaudu. Azure Bastion on eraldi teenus, mis maksab tunni kaupa. Session Manager ja IAP TCP edastus on tasuta.
