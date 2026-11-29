---
tags:
  - AWS
  - EC2
  - IAM
  - Systems Manager
---

# Praktikum: roll, Session Manager ja varukoopia

Esimeses praktikumis tegid veebiserveri `veeb-1`, aga masinasse sisse ei pääsenud. Nüüd lisad masinale IAM-rolli ja avad terminali Session Manageriga, ilma SSH-võtme ja avatud pordita 22. Masinas vaatad nagu tavalises Linuxi serveris, mis seal töötab. Lõpus teed kettast varukoopia ja seiskad masina järgmise kohtumiseni.

Kõik teed konsoolis piirkonnas `eu-north-1` (Stockholm).

## Algseis ja tulemus

Masin `veeb-1` ja turvagrupp `veeb-sg` on olemas ja leht avaneb.

Sinu ülesanne:

- luua IAM-roll `veeb-roll` ja lisada see masinale;
- avada Session Manageriga terminal ja salvestada käskude väljund faili `logid/02-ssm.txt`;
- teha masina kettast snapshot;
- seisata masin järgmiseks kohtumiseks.

??? abstract "Õpiväljundid"
    Pärast praktikumi oskad:

    - luua IAM-rolli ja lisada selle olemasolevale masinale;
    - avada masinas terminali Session Manageriga ja leida seansi ajaloost, kes masinas käis;
    - kontrollida Linuxi serveris teenust, logi ja kettaruumi;
    - teha EC2 kettast snapshot'i ja selgitada, millal seda vaja on.

## Abi ja taastamine

Kui Session Manager masinat ei näe, kontrolli rolli (samm 1.2) ja taaskäivita masin. Kui masin on katki, kustuta see, tee esimese praktikumi järgi uus `veeb-1` ja jätka sammust 1.2.

## Osa 1 · Roll ja Session Manager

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

Vali masin, vajuta **Connect**, vahelehel **Session Manager** vajuta **Connect**. Avanenud terminal on tavaline Linuxi kest.

```bash
whoami
sudo systemctl status nginx --no-pager | head -3
sudo systemctl status amazon-ssm-agent --no-pager | head -3
df -h /
sudo tail -5 /var/log/cloud-init-output.log
sudo tail -3 /var/log/nginx/access.log
```

??? success "Oodatav tulemus"
    Kasutaja on `ssm-user`. Teenused `nginx` ja `amazon-ssm-agent` on olekus `active (running)`. Ketas on 8 GB. cloud-init logi lõpus on rida `Cloud-init ... finished`. nginx'i logis on sinu brauseri päringud.

Kopeeri terminali väljund (vali tekst ja `Ctrl+C`) ja salvesta see oma arvutis faili `02-ssm.txt`.

??? warning "Kui Connect nupp on hall või näitab viga"
    - Oota veel 2–3 minutit ja proovi uuesti.
    - Kontrolli masina vahelehel **Security**, et **IAM Role** on `veeb-roll`.
    - Masin vajab väljaminevat ühendust internetti. Turvagrupi **Outbound rules** peab lubama kõike (vaikimisi lubab).

### 1.4 Kes masinas käis

Ava **Systems Manager → Session Manager → Session history**. Seal on sinu seanss, kasutaja ja aeg. Sama info on CloudTrailis, mis salvestab kõik AWS-i API kutsed.

??? question "Olukord: töötaja lahkus"
    Ettevõttes on 30 serverit. Töötaja, kes lahkus, oli kõigisse SSH-võtmega sisse loginud. Mida tuleb teha SSH puhul ja mida Session Manageri puhul?

    ??? success "Vastus"
        SSH puhul tuleb töötaja võti eemaldada kõigi 30 serveri failist `authorized_keys`. Session Manageri puhul eemaldatakse tema IAM-kasutaja või õigused ühest kohast ja ligipääs kaob kõigisse serveritesse korraga.

## Osa 2 · Varukoopia snapshot'iga

Masina ketas on eraldi EBS-ressurss. Snapshot on ketta koopia, millest saab hiljem uue ketta või masina luua ([EBS snapshots](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-snapshots.html)).

1. Vali masin `veeb-1`, vahelehel **Storage** klõpsa ketta ID-l (`vol-…`).
2. **Actions → Create snapshot**, kirjeldus „veeb-1 enne K2“, silt `Name` = `veeb-1-k1`. Vajuta **Create snapshot**.
3. Ava **EC2 → Snapshots** ja oota, kuni olek on **Completed**.

??? success "Oodatav tulemus"
    Snapshot `veeb-1-k1`, suurus 8 GiB, olek **Completed**. Esimene snapshot võtab mõne minuti.

??? question "Kontrolli ennast"
    Snapshot maksab gigabaidi kohta kuus. Miks on see odavam kui seisatud masin?

    ??? success "Vastus"
        Snapshot hoiab ainult kasutatud andmeid ja hoiab neid odavamas salvestuses. Seisatud masina ketas on alati täies suuruses ja kallim.

## Osa 3 · Masin seisma

Vali `veeb-1` ja **Instance state → Stop instance**. Masin, roll, turvagrupp ja snapshot jäävad alles järgmiseks kohtumiseks. Seisatud masin ei maksa tööaja eest, ainult ketta eest.

## Töö esitamine

Laadi fail `02-ssm.txt` oma repositooriumi kausta `logid` (**Add file → Upload files**).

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
    Session Manager oskab käivitada üksiku käsu, ilma et keegi terminali avaks. Seda kasutatakse skriptides ja mitme masina korraga haldamisel (K4).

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
    Konsool tegi rolli juures kolm asja: usalduspoliitikaga rolli, poliitika lisamise ja instance profile'i. Tee sama CLI-ga rolliga `veeb-roll-cli` ([IAM CLI](https://docs.aws.amazon.com/cli/latest/reference/iam/)): `create-role`, `attach-role-policy`, `create-instance-profile`, `add-role-to-instance-profile`. Kustuta pärast kõik neli sammu tagurpidi järjekorras.

??? example "4 · Masin snapshot'ist"
    Tee snapshot'ist uus ketas teises tsoonis (**Snapshots → Actions → Create volume from snapshot**) ja vaata, et suurus ja sisu on samad. Kustuta ketas pärast. Kus seda töökohas vaja läheb?

    ??? success "Vastus"
        Masina taastamisel pärast viga või kustutamist ja masina kolimisel teise tsooni või regiooni.

??? example "5 · Sama Azure'is ja Google Cloudis"
    Azure'is on Session Manageri vaste **Azure Bastion** ja Google Cloudis **Identity-Aware Proxy** (IAP). Loe [Azure Bastioni](https://learn.microsoft.com/azure/bastion/bastion-overview) ja [IAP TCP edastuse](https://cloud.google.com/iap/docs/using-tcp-forwarding) kirjeldust. Mis on sarnane ja mis erineb? Kumb neist maksab eraldi?

    ??? success "Vastus"
        Kõik kolm võimaldavad masinasse siseneda ilma avaliku SSH-pordita ja kontrollivad õigusi pilve kasutajahalduse kaudu. Azure Bastion on eraldi teenus, mis maksab tunni kaupa. Session Manager ja IAP TCP edastus on tasuta.
