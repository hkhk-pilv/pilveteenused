---
tags:
  - AWS
  - EC2
  - Praktikum
---

# Praktikum: esimene server pilves

Täna teed AWS-i konsoolis veebiserveri `veeb-1`. Masin paigaldab esimesel käivitusel nginx'i ja näitab lehte, kus on masina ID ja käideldavustsoon. See masin jääb alles: järgmises praktikumis lisad sellele rolli ja Session Manageri, K2-s andmebaasi ja K3-s oma võrgu.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 195" role="img" aria-label="Brauser jõuab turvagrupi kaudu pordile 80 masinas veeb-1" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="60" width="140" height="56" rx="6"/><text class="b" x="80.0" y="85.0" text-anchor="middle">Sinu brauser</text><text class="s" x="80.0" y="101.0" text-anchor="middle">http://<avalik IP></text>
<line class="a" x1="150" y1="88" x2="218" y2="88" marker-end="url(#lxa)"/><text class="s" x="184.0" y="82.0" text-anchor="middle">HTTP</text>
<rect class="box" x="220" y="10" width="460" height="170" rx="10"/>
<text class="t" x="240" y="32" text-anchor="start">AWS · eu-north-1</text>
<rect class="bad" x="245" y="60" width="165" height="56" rx="6"/><text class="b" x="327.5" y="85.0" text-anchor="middle">turvagrupp veeb-sg</text><text class="s" x="327.5" y="101.0" text-anchor="middle">sisse ainult port 80</text>
<line class="a" x1="410" y1="88" x2="468" y2="88" marker-end="url(#lxa)"/>
<rect class="ok" x="470" y="50" width="190" height="76" rx="6"/><text class="b" x="565.0" y="85.0" text-anchor="middle">EC2 veeb-1</text><text class="s" x="565.0" y="101.0" text-anchor="middle">user data → nginx</text>
<text class="s" x="450" y="165" text-anchor="middle">Masin jääb alles: järgmises praktikumis lisad rolli,</text>
<text class="s" x="450" y="182" text-anchor="middle">K2-s andmebaasi ja K3-s võrgu.</text>
</svg>
<figcaption>Joonis 1. Mida praktikumis ehitad (Talvik, 2026).</figcaption>
</figure>

## Algseis ja tulemus

Sul on AWS-i konto Free planiga ja brauser. Midagi ei pea oma arvutisse paigaldama.

Sinu ülesanne:

- teha konto valmis: MFA, IAM-kasutaja `admin`, eelarvehäired ja regioon;
- luua konsoolis veebiserver `veeb-1` ja turvagrupp `veeb-sg`;
- salvestada leht CloudShellis faili `logid/01-leht.txt`;
- laadida kaust `logid` oma repositooriumisse.

Faili kontrollib GitHubis automaatkontroll.

??? abstract "Õpiväljundid"
    1. Seadistad AWS-i konto nii, et igapäevane töö ei käi root-kasutajaga ja kulu on jälgitav.
    2. Lood konsoolis EC2 masina, mis seadistab end esimesel käivitusel ise.
    3. Selgitad, mida teevad turvagrupp ja user data.
    4. Leiad masina süsteemilogist, kas käivitusskript töötas.

Proovi iga samm kõigepealt ise. Lahenduse ja oodatava tulemuse ava vajaduse korral.

## Abi ja taastamine

Küsi õpetajalt. Lisa küsimusele veateade tekstina. Enne saatmist eemalda konto number, võtmed ja paroolid.

Kui masin ei tööta ja põhjust ei leia, kustuta see (**Instance state → Terminate instance**) ja tee uuesti sama nimega. Uus masin on minutiga valmis.

??? info "Versioonid"
    Amazon Linux 2023, `t3.micro`, regioon `eu-north-1` (Stockholm).

    Dokumentatsioon: [EC2 kasutusjuhend](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/), [CloudShell](https://docs.aws.amazon.com/cloudshell/latest/userguide/).

## Osa 1 · Konto valmis

Kui tegid konto juba kodus, kontrolli siin ainult tulemust. Kui ei teinud, tee [AWS-i konto juhend](../aws-konto.md) nüüd läbi.

1. Konsooli paremas ülanurgas on `admin @ <konto number>`, mitte root-kasutaja e-posti aadress.
2. **Billing and Cost Management** näitab kaarti **Free plan** krediidi ja päevade jäägiga.
3. **Budgets** all on kaks eelarvet.
4. Regioon paremas ülanurgas on **Europe (Stockholm) eu-north-1**.

??? warning "Kui sisse logitud on root-kasutaja"
    Logi välja ja logi sisse aadressilt, mille kirjutasid üles IAM-kasutaja loomisel (**Console sign-in URL**). Kui aadress kadus, leiad selle root-kasutajana **IAM** avalehelt, rida **Sign-in URL for IAM users**.

## Osa 2 · Veebiserver konsoolis

Masina teed konsoolis. Nii näed kõiki valikuid, millest masin koosneb. Sama masin käsurealt on lisaülesanne 1.

### 2.1 Masina skript

**User data** on skript, mille masin käivitab esimesel käivitusel. Selle skriptiga paigaldab masin nginx'i ja kirjutab avalehe. Masina ID ja tsooni küsib skript masina enda metaandmete teenusest aadressil `169.254.169.254`, mis on kättesaadav ainult masina seest.

??? example "Skript: kopeeri see"
    ```bash
    #!/bin/bash
    dnf install -y nginx
    TOKEN=$(curl -s -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 300")
    AZ=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/placement/availability-zone)
    ID=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/instance-id)
    cat > /usr/share/nginx/html/index.html <<EOF
    <h1>Tere pilvest!</h1>
    <p>Masin $ID, tsoon $AZ.</p>
    EOF
    systemctl enable --now nginx
    ```

Amazon Linux 2023 kasutab paketihaldurit `dnf` nagu AlmaLinux, seega on käsud tuttavad. Esimene `curl` küsib metaandmete teenuselt lühiajalise võtme ja järgmised kasutavad seda. Seda nõuab metaandmete teenuse teine versioon ([IMDSv2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)).

### 2.2 Masina loomine

Ava **EC2**, vasakult **Instances**, ja vajuta **Launch instance**. Täida väljad nii:

- **Name**: `veeb-1`;
- **Application and OS Images**: **Amazon Linux 2023**, vaikimisi valik;
- **Instance type**: `t3.micro`;
- **Key pair**: **Proceed without a key pair**, sest SSH-d täna ei kasuta;
- **Network settings**: vajuta **Edit**, vali **Create security group**, nimi `veeb-sg`, kirjeldus „Veebiserver“. Eemalda SSH reegel ja lisa reegel **HTTP**, allikas **Anywhere**;
- **Advanced details**, väli **User data**: kleebi skript sammust 2.1.

Vajuta **Launch instance**. Juhend piltidega on AWS-i dokumentatsioonis: [EC2 masina käivitamine](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-instance-wizard.html).

??? success "Oodatav tulemus"
    Loendis **Instances** on `veeb-1`, olek **Running** ja veerus **Status check** mõne minuti pärast `3/3 checks passed`.

**Turvagrupp** (security group) on masina tulemüür AWS-i poolel. Grupp `veeb-sg` lubab porti 80 kõikjalt ja teisi porte ei luba. Nimed `veeb-1` ja `veeb-sg` on olulised, sest K4-s leiad ressursid nende järgi ja K5-s impordid need koodi.

### 2.3 Leht brauseris

Vali masin ja kopeeri allpool vahekaardilt **Details** väärtus **Public IPv4 address**. Ava brauseris `http://<aadress>`.

**Mõtle enne:** mida näitab leht, kui teed veel ühe samasuguse masina? Mis on samasugune ja mis erineb?

??? success "Oodatav tulemus"
    Lehel on „Tere pilvest!“, masina ID kujul `i-0…` ja tsoon, näiteks `eu-north-1b`. Teisel masinal on teine ID ja võib-olla teine tsoon, sest AWS valib tsooni ise, kui sa seda ei määra.

??? warning "Kui leht ei avane"
    - Brauser vahetas aadressi `https://` vastu. Kirjuta aadressi algusesse `http://`.
    - Masin käivitus alles. nginx'i paigaldus võtab pärast käivitust umbes minuti.
    - Vali masin ja **Actions → Monitor and troubleshoot → Get system log**. Logi lõpus on näha, kas skript töötas ja kas `dnf` andis vea.
    - Vahekaardil **Security** peab grupis olema reegel `HTTP`, port 80, allikas `0.0.0.0/0`.

??? question "Kontrolli ennast"
    Masinal pole SSH-võtit ja port 22 on suletud. Kuidas sai nginx masinasse?

    ??? success "Vastus"
        Masin käivitas user data skripti esimesel käivitusel ise. Masinasse sisse logima ei pidanud keegi.

## Osa 3 · Leht faili

Automaatkontroll vajab tõendit, et leht töötab. Ava konsooli ülaribalt **CloudShell** (terminali ikoon). CloudShell on brauseris töötav Linuxi terminal, kus AWS CLI on juba sisse logitud.

```bash
mkdir -p ~/k01/logid && cd ~/k01
curl -s http://<avalik IP> | tee logid/01-leht.txt
```

??? success "Oodatav tulemus"
    Väljundis ja failis on „Tere pilvest!“, masina ID ja tsoon.

Masin jääb tööle järgmiseks praktikumiks. Kui täna rohkem ei jätka, seiska see: vali masin ja **Instance state → Stop instance**. Seisatud masin ei maksa tööaja eest, ainult ketta eest.

## Töö esitamine

Vali CloudShelli paremast ülanurgast **Actions → Download file** ja kirjuta `k01/logid/01-leht.txt`. Ava oma repositoorium GitHubis, loo kaust `logid` ja laadi fail sinna (**Add file → Upload files**).

Tulemuse näed Classroom 50-s.

## Lisaülesanded

Lisaülesannetes teed sama asja teisel viisil või vaatad masina sisse.

??? example "1 · Sama server käsurealt"
    Konsoolis tegid hiirega neli asja: turvagrupi, reegli, masina ja user data. CloudShellis teed need käskudega. Võrdle pärast: mis oli konsoolis lihtsam ja mis käsureal?

    Konsoolis tegid masina kümne klõpsuga. Käsurealt teed sama nelja käsuga, mida saab salvestada, korrata ja skripti panna. Iga konsooli nupp kutsub tegelikult AWS-i API-t ja `aws` käsk kutsub sama API-t.

    **CloudShell**

    Ava CloudShell konsooli ülaribal ikoonist `>_` või otsingust. CloudShellis on `aws` käsk juba sinu kasutajaga sisse logitud ja regioon on sama, mis konsoolis. Kodukaust jääb alles ka järgmisel avamisel.

    ```bash
    aws sts get-caller-identity
    aws configure get region
    mkdir -p ~/k01/logid && cd ~/k01
    ```

    ??? success "Oodatav tulemus"
        Väljundis `Arn` lõpeb `:user/admin` ja regioon on `eu-north-1`.

    ??? warning "Kui regioon on tühi või muu"
        Vali konsooli paremas ülanurgas **Europe (Stockholm)** ja ava CloudShell uuesti. CloudShell töötab regioonis, mis oli valitud selle avamisel.

    **Skript failina**

    Sama user data skript läheb nüüd faili, sest käsk loeb selle failist.

    ```bash
    cat > user-data.sh <<'SKRIPT'
    #!/bin/bash
    dnf install -y nginx
    TOKEN=$(curl -s -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 300")
    AZ=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/placement/availability-zone)
    ID=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/instance-id)
    cat > /usr/share/nginx/html/index.html <<EOF
    <h1>Tere pilvest!</h1>
    <p>Masin $ID, tsoon $AZ.</p>
    EOF
    systemctl enable --now nginx
    SKRIPT
    head -3 user-data.sh
    ```

    Jutumärkides `'SKRIPT'` tähendab, et CloudShell ei asenda faili kirjutamisel muutujaid `$TOKEN` ja `$ID`. Need täidab masin ise käivitusel.

    **Security group**

    Konsoolis tegid grupi ja reegli ühes vaates. Käsureal on need kaks käsku. Grupi ID salvestad muutujasse, sest järgmised käsud vajavad seda.

    ```bash
    SG=$(aws ec2 create-security-group --group-name veeb-cli \
      --description "K1 veebiserver" --query GroupId --output text)
    aws ec2 authorize-security-group-ingress --group-id "$SG" \
      --protocol tcp --port 80 --cidr 0.0.0.0/0
    echo "SG=$SG" > ids.env
    ```

    ??? success "Oodatav tulemus"
        Teine käsk näitab JSON-i, kus on `"Return": true` ja reegel pordiga 80. Failis `ids.env` on rida `SG=sg-0…`.

    **Masin**

    Amazon Linux 2023 malli ehk **AMI** number on igas regioonis erinev ja muutub iga uuendusega. Seepärast küsid uusima numbri AWS-i parameetrite teenusest, mitte ei kirjuta seda käsitsi.

    ```bash
    AMI=$(aws ssm get-parameter \
      --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
      --query Parameter.Value --output text)
    ID=$(aws ec2 run-instances --image-id "$AMI" --instance-type t3.micro \
      --security-group-ids "$SG" --user-data file://user-data.sh \
      --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=veeb-cli}]' \
      --query 'Instances[0].InstanceId' --output text)
    echo "ID=$ID" >> ids.env
    aws ec2 wait instance-running --instance-ids "$ID"
    IP=$(aws ec2 describe-instances --instance-ids "$ID" \
      --query 'Reservations[0].Instances[0].PublicIpAddress' --output text)
    echo "$IP"
    ```

    Võti `--query` valib JSON-vastusest ühe välja ja `--output text` annab selle ilma jutumärkideta. Käsk `aws ec2 wait` ootab, kuni masin on olekus `running`.

    ??? success "Oodatav tulemus"
        Viimane rida on avalik IP-aadress, näiteks `13.48.x.x`. Konsooli **Instances** loendis on nüüd kaks masinat: `veeb-1` ja `veeb-cli`.

    ??? warning "Kui run-instances annab vea"
        - `InvalidParameterValue` ja `user-data`: failinimi peab olema kujul `file://user-data.sh` ja käsk tuleb käivitada kaustas `~/k01`.
        - `InvalidGroup.NotFound`: muutuja `SG` on tühi, sest CloudShell avati vahepeal uuesti. Loe ID-d tagasi käsuga `source ids.env`.
        - `VcpuLimitExceeded` või `Unsupported`: Free plan lubab ainult väikesi masinatüüpe. Kontrolli, et tüüp on `t3.micro`.

    **Leht ja masinate loend**

    nginx'i paigaldus võtab pärast käivitust umbes minuti. `curl` proovib uuesti iga kümne sekundi järel, kuni leht vastab.

    ```bash
    curl -s --retry 12 --retry-delay 10 --retry-all-errors "http://$IP" | tee logid/01-leht.txt
    aws ec2 describe-instances --filters "Name=tag:Name,Values=veeb-*" \
      --query 'Reservations[].Instances[].[Tags[?Key==`Name`]|[0].Value,InstanceId,State.Name,Placement.AvailabilityZone,PublicIpAddress]' \
      --output table | tee logid/02-masinad.txt
    ```

    ??? success "Oodatav tulemus"
        Esimene käsk näitab HTML-i lehest „Tere pilvest!“. Tabelis on kaks masinat olekus `running`, mõlemal tsoon ja avalik IP-aadress.

    ??? question "Kontrolli ennast"
        Konsoolis ja käsureal lõid sama masina. Kumb viis sobib, kui sul on vaja homme luua kümme sellist masinat?

        ??? success "Vastus"
            Käsurida. Käsud on kirjas ja neid saab korrata või skripti panna. Konsoolis peaks iga masina jaoks samad väljad uuesti täitma ja eksimise võimalus on iga kord olemas.

    Kustuta pärast masin `veeb-cli` ja selle turvagrupp, `veeb-1` jääb alles.

??? example "2 · Mis masina sees juhtus"
    Vali masin ja **Actions → Monitor and troubleshoot → Get system log**. Leia logist read, kus `dnf` paigaldab nginx'i ja `cloud-init` lõpetab. Mitu sekundit võttis käivitusskript?

    ??? success "Vastus"
        cloud-init kirjutab lõpus rea `Cloud-init ... finished at ... Up N seconds`. Käivitusskripti väljund on ka masinas failis `/var/log/cloud-init-output.log`, mida loed järgmises praktikumis Session Manageriga.

??? example "3 · Seiskamine või kustutamine"
    Seiska `veeb-1` ja käivita uuesti. Ava leht. Mis muutus? Ava **EC2 → Volumes**: mis jäi alles seiskamise ajal?

    ??? success "Vastus"
        Avalik IP-aadress muutus, sest seiskamisel see vabastatakse. Ketas jäi alles ja maksab edasi. nginx käivitus ise, sest skript lülitas selle käsuga `systemctl enable` sisse. User data skripti teist korda ei käivitatud.

??? example "4 · Hind enne masinat"
    Ava [AWS Pricing Calculator](https://calculator.aws/), vali EC2, regioon `eu-north-1`, tüüp `t3.micro` ja kasutus 24 tundi päevas terve kuu. Lisa avalik IPv4-aadress ja 8 GB ketas. Võrdle sama masinaga Azure'i ([kalkulaator](https://azure.microsoft.com/pricing/calculator/), `B1s`) ja Google Cloudi ([kalkulaator](https://cloud.google.com/products/calculator), `e2-micro`) Rootsi või Soome regioonis.

??? example "5 · Sama server Azure'is või Google Cloudis"
    Kui sul on Azure'i või Google Cloudi konto, loo sama masin seal. Azure'is on turvagrupi vaste **Network security group** ja user data vaste **Custom data**, Google Cloudis **firewall rule** ja **startup script**. Kustuta masin pärast lehe kontrollimist.
