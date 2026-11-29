---
tags:
  - AWS
  - EC2
  - IAM
  - Systems Manager
---

# Loeng: EC2 lähemalt, IAM-roll ja Session Manager

Esimeses praktikumis tegid konsoolis masina. Masinasse sisse ei saanud, sest SSH-võtit ega avatud porti 22 ei olnud. Täna saad masinasse sisse ilma SSH-ta: masin saab IAM-rolli kaudu õiguse ühenduda AWS Systems Manageriga ja sina avad terminali brauserist või CloudShellist.

??? abstract "Õpiväljundid"
    Pärast loengut ja praktikumi:

    - valid masina tüübi ja arvutad, mis selle masina juures maksab;
    - eristad tabelis IAM-kasutajat, IAM-rolli ja poliitikat;
    - annad masinale õigused rolliga, ilma pääsuvõtmeta;
    - põhjendad, miks Session Manager on turvalisem kui SSH;
    - põhjendad, millal luua masin konsoolis, CLI-ga või koodina.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 135" role="img" aria-label="Sama masin kolmel viisil: konsoolis, AWS CLI-ga ja OpenTofuga" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="30" width="200" height="60" rx="6"/><text class="b" x="110.0" y="57.0" text-anchor="middle">1 · Konsool</text><text class="s" x="110.0" y="73.0" text-anchor="middle">näed kõiki valikuid</text>
<line class="a" x1="210" y1="60" x2="238" y2="60" marker-end="url(#lxa)"/>
<rect class="box" x="240" y="30" width="200" height="60" rx="6"/><text class="b" x="340.0" y="57.0" text-anchor="middle">2 · AWS CLI</text><text class="s" x="340.0" y="73.0" text-anchor="middle">käsud, skript</text>
<line class="a" x1="440" y1="60" x2="468" y2="60" marker-end="url(#lxa)"/>
<rect class="hi" x="470" y="30" width="210" height="60" rx="6"/><text class="b" x="575.0" y="57.0" text-anchor="middle">3 · OpenTofu</text><text class="s" x="575.0" y="73.0" text-anchor="middle">kood Gitis, plaan, olek</text>
<text class="s" x="345" y="120" text-anchor="middle">Sama tulemus kolm korda. Iga samm on eelmisest korratavam.</text>
</svg>
<figcaption>Joonis 1.1. Sama masin kolmel viisil (Talvik, 2026).</figcaption>
</figure>

## 1. EC2 masina osad

EC2 masin koosneb mitmest eraldi ressursist. **Masina tüüp** määrab protsessori ja mälu, näiteks `t3.micro` on 2 vCPU ja 1 GB mälu. **AMI** (Amazon Machine Image) on mall, millest masin luuakse: operatsioonisüsteem ja eelpaigaldatud tarkvara. **EBS-ketas** on masina ketas, mis on masinast eraldi ressurss ja jääb seisatud masina juures alles.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 270" role="img" aria-label="EC2 masin koosneb tüübist, AMI-st, EBS-kettast, turvagrupist, avalikust IP-st ja IAM-rollist" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="hi" x="250" y="95" width="190" height="60" rx="6"/><text class="b" x="345.0" y="122.0" text-anchor="middle">EC2 masin</text><text class="s" x="345.0" y="138.0" text-anchor="middle">veeb-1</text>
<g transform="translate(50,15) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="11" width="18" height="18"/><path d="M15 11 v-5 M20 11 v-5 M25 11 v-5 M15 29 v5 M20 29 v5 M25 29 v5 M11 15 h-5 M11 20 h-5 M11 25 h-5 M29 15 h5 M29 20 h5 M29 25 h5"/></g>
<text class="b" x="70" y="72" text-anchor="middle">Tüüp t3.micro</text>
<text class="s" x="70" y="88" text-anchor="middle">2 vCPU, 1 GB</text>
<g transform="translate(310,10) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12 h11 l3 3 h16 v17 h-30z"/></g>
<text class="b" x="330" y="66" text-anchor="middle">AMI</text>
<text class="s" x="330" y="82" text-anchor="middle">Amazon Linux 2023</text>
<g transform="translate(600,15) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="20" cy="10" rx="12" ry="4"/><path d="M8 10 v20 a12 4 0 0 0 24 0 v-20"/><path d="M8 20 a12 4 0 0 0 24 0"/></g>
<text class="b" x="620" y="72" text-anchor="middle">EBS-ketas</text>
<text class="s" x="620" y="88" text-anchor="middle">8 GB, jääb alles</text>
<g transform="translate(50,175) scale(1)" stroke="#c62828" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="28" height="24"/><path d="M6 16 h28 M6 24 h28 M15 8 v8 M25 16 v8 M15 24 v8"/></g>
<text class="b" x="70" y="232" text-anchor="middle">Turvagrupp</text>
<text class="s" x="70" y="248" text-anchor="middle">port 80</text>
<g transform="translate(310,185) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="14"/><ellipse cx="20" cy="20" rx="6" ry="14"/><path d="M6 20 h28 M9 12 h22 M9 28 h22"/></g>
<text class="b" x="330" y="242" text-anchor="middle">Avalik IP</text>
<text class="s" x="330" y="258" text-anchor="middle">muutub, Elastic IP ei</text>
<g transform="translate(600,175) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="18" width="20" height="15" rx="2"/><path d="M14 18 v-5 a6 6 0 0 1 12 0 v5"/><circle cx="20" cy="25" r="2"/></g>
<text class="b" x="620" y="232" text-anchor="middle">IAM-roll</text>
<text class="s" x="620" y="248" text-anchor="middle">õigused ilma võtmeta</text>
<line class="a" x1="110" y1="95" x2="248" y2="115" marker-end="url(#lxa)"/>
<line class="a" x1="345" y1="88" x2="345" y2="93" marker-end="url(#lxa)"/>
<line class="a" x1="580" y1="95" x2="442" y2="115" marker-end="url(#lxa)"/>
<line class="a" x1="110" y1="180" x2="248" y2="140" marker-end="url(#lxa)"/>
<line class="a" x1="345" y1="183" x2="345" y2="157" marker-end="url(#lxa)"/>
<line class="a" x1="580" y1="180" x2="442" y2="140" marker-end="url(#lxa)"/>
</svg>
<figcaption>Joonis 1.2. Millest EC2 masin koosneb (Talvik, 2026).</figcaption>
</figure>

Masina tüübi nimi ei ole juhuslik. Selle järgi saab aru, milleks masin on mõeldud ja kui suur see on.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 225" role="img" aria-label="Masina tüübi nimi t3.micro: t on perekond, 3 on põlvkond, micro on suurus" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text x="345" y="70" text-anchor="middle" style="font-size:44px;font-weight:700;fill:var(--md-default-fg-color);font-family:var(--md-code-font-family,monospace)"><tspan fill="#2e7d32">t</tspan><tspan fill="var(--md-primary-fg-color)">3</tspan><tspan fill="var(--md-default-fg-color--light)">.</tspan><tspan fill="#c62828">micro</tspan></text>
<rect class="ok" x="30" y="110" width="190" height="70" rx="6"/><text class="b" x="125.0" y="142.0" text-anchor="middle">t = perekond</text><text class="s" x="125.0" y="158.0" text-anchor="middle">üldotstarbeline, CPU laenab</text>
<rect class="hi" x="250" y="110" width="190" height="70" rx="6"/><text class="b" x="345.0" y="142.0" text-anchor="middle">3 = põlvkond</text><text class="s" x="345.0" y="158.0" text-anchor="middle">suurem on uuem ja odavam</text>
<rect class="bad" x="470" y="110" width="190" height="70" rx="6"/><text class="b" x="565.0" y="142.0" text-anchor="middle">micro = suurus</text><text class="s" x="565.0" y="158.0" text-anchor="middle">nano, micro, small … xlarge</text>
<line class="a" x1="262" y1="76" x2="125" y2="108" marker-end="url(#lxa)"/>
<line class="a" x1="300" y1="76" x2="345" y2="108" marker-end="url(#lxa)"/>
<line class="a" x1="390" y1="76" x2="565" y2="108" marker-end="url(#lxa)"/>
<text class="s" x="345" y="210" text-anchor="middle">Teised perekonnad: m üldine, c arvutus, r mälu, g graafikaprotsessor. Täht g lõpus (t4g) = ARM-protsessor.</text>
</svg>
<figcaption>Joonis 1.3. Masina tüübi nimi (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 1.1. EC2 masina osad ja vasted"
    | Osa | Mida määrab | Kas maksab eraldi | Dokumentatsioon |
    |---|---|---|---|
    | Masina tüüp | vCPU, mälu, võrgu kiirus | jah, töötamise ajal | [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) |
    | AMI | operatsioonisüsteem ja tarkvara | AWS-i AMI-d ei, Marketplace'i osa jah | [AMIs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html) |
    | EBS-ketas | ketta suurus ja kiirus | jah, ka seisatud masina juures | [EBS](https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html) |
    | Snapshot | ketta varukoopia S3-s | jah, gigabaidi kohta | [EBS snapshots](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-snapshots.html) |
    | Elastic IP | püsiv avalik aadress | jah, kui see on reserveeritud | [Elastic IP](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html) |
    | Key pair | SSH-võti sisselogimiseks | ei | [Key pairs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html) |

Masin saab tavaliselt iga käivitusega uue avaliku IP-aadressi. Kui aadress peab jääma samaks, näiteks DNS-kirje jaoks, seotakse masinaga **Elastic IP**. Varukoopia jaoks tehakse kettast snapshot või kogu masinast oma AMI, millest saab hiljem samasuguse masina luua.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 182" role="img" aria-label="Snapshotid nädala jooksul: esimene 8 GB, järgmised ainult muudatused" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<line class="a" x1="30" y1="80" x2="670" y2="80" marker-end="url(#lxa)"/>
<g transform="translate(60,25) scale(1)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="28" height="18" rx="2"/><circle cx="20" cy="21" r="5"/><path d="M14 12 l2-4 h8 l2 4"/></g>
<circle cx="80" cy="80" r="5" fill="var(--md-primary-fg-color)"/>
<text class="b" x="80" y="105" text-anchor="middle">E</text>
<text class="s" x="80" y="122" text-anchor="middle">esimene</text>
<text class="c" x="80" y="138" text-anchor="middle">8 GB</text>
<g transform="translate(190,25) scale(1)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="28" height="18" rx="2"/><circle cx="20" cy="21" r="5"/><path d="M14 12 l2-4 h8 l2 4"/></g>
<circle cx="210" cy="80" r="5" fill="var(--md-primary-fg-color)"/>
<text class="b" x="210" y="105" text-anchor="middle">T</text>
<text class="s" x="210" y="122" text-anchor="middle">muutused</text>
<text class="c" x="210" y="138" text-anchor="middle">0,3 GB</text>
<g transform="translate(320,25) scale(1)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="28" height="18" rx="2"/><circle cx="20" cy="21" r="5"/><path d="M14 12 l2-4 h8 l2 4"/></g>
<circle cx="340" cy="80" r="5" fill="var(--md-primary-fg-color)"/>
<text class="b" x="340" y="105" text-anchor="middle">K</text>
<text class="s" x="340" y="122" text-anchor="middle">muutused</text>
<text class="c" x="340" y="138" text-anchor="middle">0,1 GB</text>
<g transform="translate(450,25) scale(1)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="28" height="18" rx="2"/><circle cx="20" cy="21" r="5"/><path d="M14 12 l2-4 h8 l2 4"/></g>
<circle cx="470" cy="80" r="5" fill="var(--md-primary-fg-color)"/>
<text class="b" x="470" y="105" text-anchor="middle">N</text>
<text class="s" x="470" y="122" text-anchor="middle">muutused</text>
<text class="c" x="470" y="138" text-anchor="middle">0,5 GB</text>
<g transform="translate(580,25) scale(1)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="12" width="28" height="18" rx="2"/><circle cx="20" cy="21" r="5"/><path d="M14 12 l2-4 h8 l2 4"/></g>
<circle cx="600" cy="80" r="5" fill="var(--md-primary-fg-color)"/>
<text class="b" x="600" y="105" text-anchor="middle">R</text>
<text class="s" x="600" y="122" text-anchor="middle">muutused</text>
<text class="c" x="600" y="138" text-anchor="middle">0,2 GB</text>
<text class="s" x="345" y="170" text-anchor="middle">Esimene snapshot on terve ketas, järgmised ainult muudetud plokid. Maksad ainult nende eest.</text>
</svg>
<figcaption>Joonis 1.4. Snapshot salvestab muudatused (Talvik, 2026).</figcaption>
</figure>

??? question "Kontrolli ennast"
    Seiskad masina õhtul ja käivitad hommikul uuesti. Mis on teistsugune ja mis jääb samaks?

    ??? success "Vastus"
        Ketas ja selle sisu jäävad samaks. Avalik IP-aadress on uus, kui masinal pole Elastic IP-d. Seiskamise ajal maksab ainult ketas.

??? question "Kontrolli ennast: masina tüübi nimi"
    Mida ütleb tüübi nimi `t4g.small`?

    ??? success "Vastus"
        `t` on üldotstarbeline perekond, kus protsessor võib lühiajaliselt rohkem anda, `4` on põlvkond, `g` tähendab ARM-protsessorit ja `small` on suurus.

??? question "Kontrolli ennast: mis maksab eraldi?"
    Millised neist maksavad: Amazon Linuxi AMI, EBS-ketas, key pair, snapshot?

    ??? success "Vastus"
        EBS-ketas maksab, ka seisatud masina juures, ja snapshot maksab gigabaidi kohta. AWS-i enda AMI ja key pair on tasuta. Marketplace'i AMI eest võib tulla lisatasu.

??? question "Kontrolli ennast: palju snapshot'id ruumi võtavad?"
    Ketas on 8 GB. Teed viis päeva järjest snapshot'i ja muutusi on vahepeal 0,3, 0,1, 0,5 ja 0,2 GB. Palju salvestust kokku kasutatakse?

    ??? success "Vastus"
        Umbes 9,1 GB: esimene snapshot on terve ketas ja järgmised salvestavad ainult muudetud plokid (joonis 1.4).

## 2. IAM-kasutaja, roll ja poliitika

**IAM-kasutaja** on inimene või programm, kellel on püsiv parool või püsivad võtmed. **Poliitika** on JSON-dokument, mis ütleb, milliseid toiminguid millistel ressurssidel tohib teha. **IAM-roll** on õiguste komplekt, millel ei ole püsivat parooli ega võtit. Rolli võtab ajutiselt kasutusele keegi teine: masin, teine teenus või inimene teisest kontost.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 140" role="img" aria-label="Poliitika on lisatud IAM-rollile, roll on instance profile sees ja see on masina küljes" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="40" width="170" height="56" rx="6"/><text class="b" x="95.0" y="65.0" text-anchor="middle">Poliitika</text><text class="s" x="95.0" y="81.0" text-anchor="middle">AmazonSSMManaged…</text>
<line class="a" x1="180" y1="68" x2="228" y2="68" marker-end="url(#lxa)"/><text class="s" x="204.0" y="62.0" text-anchor="middle">lisatud</text>
<rect class="hi" x="230" y="40" width="150" height="56" rx="6"/><text class="b" x="305.0" y="65.0" text-anchor="middle">IAM-roll</text><text class="s" x="305.0" y="81.0" text-anchor="middle">veeb-roll</text>
<line class="a" x1="380" y1="68" x2="428" y2="68" marker-end="url(#lxa)"/><text class="s" x="404.0" y="62.0" text-anchor="middle">sees</text>
<rect class="box" x="430" y="40" width="120" height="56" rx="6"/><text class="b" x="490.0" y="73.0" text-anchor="middle">Instance profile</text>
<line class="a" x1="550" y1="68" x2="588" y2="68" marker-end="url(#lxa)"/>
<rect class="ok" x="590" y="40" width="90" height="56" rx="6"/><text class="b" x="635.0" y="73.0" text-anchor="middle">EC2</text>
<text class="s" x="345" y="128" text-anchor="middle">Masin saab rolli kaudu ajutised võtmed. Kettal ega koodis võtmeid ei ole.</text>
</svg>
<figcaption>Joonis 2.1. Kuidas masin saab õigused (Talvik, 2026).</figcaption>
</figure>

Masin saab rolli **instance profile** kaudu. Masinas töötav tarkvara küsib metaandmete teenuselt ajutised võtmed, mis vahetuvad ise iga paari tunni järel. Koodi ega kettale võtmeid kirjutada ei ole vaja ja neid ei saa ka kogemata Giti panna ([IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html), [instance profiles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html)).

??? example "Näide: rolli usaldus ja õigused"
    Rollil on kaks poolt. Usalduspoliitika ütleb, kes tohib rolli võtta, siin EC2 teenus:

    ```json
    {
      "Version": "2012-10-17",
      "Statement": [{
        "Effect": "Allow",
        "Principal": { "Service": "ec2.amazonaws.com" },
        "Action": "sts:AssumeRole"
      }]
    }
    ```

    Õiguste poliitika ütleb, mida rolliga teha tohib. Session Manageri jaoks on AWS-il valmis poliitika [AmazonSSMManagedInstanceCore](https://docs.aws.amazon.com/aws-managed-policy/latest/reference/AmazonSSMManagedInstanceCore.html).

??? question "Kontrolli ennast"
    Masinas töötav skript peab S3-st faile lugema. Miks on parem anda masinale roll kui panna skripti IAM-kasutaja võtmed?

    ??? success "Vastus"
        Rolli võtmed on ajutised ja vahetuvad ise. Püsivad võtmed võivad lekkida koodist, logist või varukoopiast ja kehtivad seni, kuni keegi need käsitsi tühistab.

??? question "Kontrolli ennast: kasutaja, roll või poliitika?"
    1. Inimene, kellel on püsiv parool.
    2. EC2 masin, mis peab lugema faile S3-st.
    3. JSON-dokument, mis ütleb, mida ja millel tohib teha.

    ??? success "Vastus"
        1. IAM-kasutaja.
        2. IAM-roll, mille masin saab instance profile'i kaudu.
        3. Poliitika.

??? question "Kontrolli ennast: rolli kaks poolt"
    Kumb poliitika ütleb, kes tohib rolli võtta, ja kumb, mida rolliga teha tohib?

    ??? success "Vastus"
        Usalduspoliitika ütleb, kes tohib rolli võtta, siin EC2 teenus. Õiguste poliitika ütleb, mida tohib teha, Session Manageri jaoks `AmazonSSMManagedInstanceCore`.

## 3. SSH ja Session Manager

SSH-ga sisselogimiseks peab masinal olema avatud port 22 ja igal administraatoril privaatvõti. Port on internetis nähtav ja seda proovitakse pidevalt. Võtmeid tuleb jagada, hoida ja töölt lahkunud inimese võti eemaldada kõigist masinatest.

**Session Manager** on AWS Systems Manageri osa. Masinas töötab **SSM Agent**, mis ühendub ise HTTPS-iga Systems Manageri teenusesse. Sina avad seansi konsoolist või käsuga `aws ssm start-session` ning seanss jõuab masinani sama ühenduse kaudu. Sissetulevat porti ei ole vaja ([Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 240" role="img" aria-label="SSH vajab avatud porti 22 ja võtit, Session Manageris ühendub agent ise välja ja sisse ei ole avatud ühtegi porti" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="170" y="22" text-anchor="middle">SSH</text>
<text class="t" x="520" y="22" text-anchor="middle">Session Manager</text>
<rect class="box" x="20" y="40" width="140" height="50" rx="6"/><text class="b" x="90.0" y="62.0" text-anchor="middle">Sinu arvuti</text><text class="s" x="90.0" y="78.0" text-anchor="middle">privaatvõti</text>
<line class="a" x1="160" y1="65" x2="228" y2="65" marker-end="url(#lxa)"/><text class="s" x="194.0" y="59.0" text-anchor="middle">port 22 sisse</text>
<rect class="bad" x="230" y="40" width="110" height="50" rx="6"/><text class="b" x="285.0" y="62.0" text-anchor="middle">EC2</text><text class="s" x="285.0" y="78.0" text-anchor="middle">port 22 lahti</text>
<text class="s" x="170" y="120" text-anchor="middle">võti tuleb hoida ja jagada, port on internetile avatud</text>
<rect class="box" x="370" y="40" width="120" height="50" rx="6"/><text class="b" x="430.0" y="62.0" text-anchor="middle">CloudShell</text><text class="s" x="430.0" y="78.0" text-anchor="middle">aws ssm</text>
<line class="a" x1="490" y1="65" x2="528" y2="65" marker-end="url(#lxa)"/>
<rect class="hi" x="530" y="40" width="140" height="50" rx="6"/><text class="b" x="600.0" y="62.0" text-anchor="middle">Systems Manager</text><text class="s" x="600.0" y="78.0" text-anchor="middle">AWS-i teenus</text>
<rect class="ok" x="530" y="150" width="140" height="50" rx="6"/><text class="b" x="600.0" y="172.0" text-anchor="middle">EC2 + SSM Agent</text><text class="s" x="600.0" y="188.0" text-anchor="middle">sisse ühtegi porti</text>
<line class="a" x1="600" y1="148" x2="600" y2="92" marker-end="url(#lxa)"/><text class="s" x="600.0" y="124" text-anchor="middle">HTTPS välja</text>
<text class="s" x="520" y="225" text-anchor="middle">agent ühendub ise välja, õigused annab IAM-roll</text>
</svg>
<figcaption>Joonis 3.1. SSH ja Session Manager (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 3.1. SSH ja Session Manager"
    | | SSH | Session Manager |
    |---|---|---|
    | Avatud port | 22 sisse | ei ole |
    | Ligipääs | privaatvõti | IAM-õigus `ssm:StartSession` |
    | Kes tohib | kõik, kellel on võti | määratakse IAM-is, saab kohe ära võtta |
    | Logi | masina enda logis | CloudTrailis ja soovi korral S3-s ([auditeerimine](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-auditing.html)) |
    | Masinal on vaja | SSH-serverit ja avalikku aadressi | SSM Agenti, IAM-rolli ja väljaminevat HTTPS-ühendust |

Amazon Linux 2023 AMI-s on SSM Agent juba paigaldatud ([eelpaigaldatud agent](https://docs.aws.amazon.com/systems-manager/latest/userguide/ami-preinstalled-agent.html)). Masin vajab ainult rolli. Ilma avaliku aadressita masin saab Session Manageriga ühenduda VPC lõpp-punktide kaudu ([PrivateLink](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started-privatelink.html)), seda vaatad K3-s.

??? question "Olukord: töötaja lahkus"
    Ettevõttes on 30 serverit. Töötaja, kes lahkus, oli kõigisse SSH-võtmega sisse loginud. Mida tuleb teha SSH puhul ja mida Session Manageri puhul?

    ??? success "Vastus"
        SSH puhul tuleb töötaja avalik võti eemaldada kõigi 30 serveri failist `authorized_keys` ja kontrollida, et ta ei jätnud oma võtit kuhugi mujale. Session Manageri puhul eemaldatakse töötaja IAM-kasutaja või tema õigused ühest kohast ja ligipääs kaob kõigisse serveritesse korraga.

??? question "Kontrolli ennast: Connect on endiselt hall"
    Masinal on roll olemas, aga Session Manageri **Connect** on hall. Mida kontrollid järgmisena?

    ??? success "Vastus"
        Kolmest eeldusest on roll korras. Kontrolli, et SSM Agent töötab ja et masin pääseb HTTPS-iga väljapoole: turvagrupi väljuvad reeglid ning alamvõrgu marsruut internetti või VPC lõpp-punkt.

??? question "Kontrolli ennast: kust näed, kes masinas käis?"
    Kus näed seda Session Manageri puhul ja kus SSH puhul?

    ??? success "Vastus"
        Session Manageri seansid on Session Manageri ajaloos ja CloudTrailis, soovi korral ka käsud S3-s või CloudWatchis. SSH puhul ainult masina enda logis, mille sissetungija võib ära kustutada.

## 4. Kolm viisi sama masina jaoks

Konsoolis näed kõiki valikuid ja saad aru, millest masin koosneb. CLI käsud saab salvestada ja skripti panna. Kui aga skripti teist korda käivitada, loob see teise masina, sest skript ei tea, mis on juba olemas.

**OpenTofu** kirjeldab soovitud olekut ja peab olekufaili. Teisel käivitusel võrdleb see koodi, olekufaili ja tegelikku olukorda ning muudab ainult erinevust. Kood on Gitis, muudatus käib plaani kaudu ja kustutamine on üks käsk. AWS-il on ka oma vahend **CloudFormation**, mis kirjeldab ressursse YAML-is ([CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html)). OpenTofu ja Terraform töötavad lisaks AWS-ile ka Azure'is, Google Cloudis ja Proxmoxis.

??? note "Tabel 4.1. Konsool, CLI ja OpenTofu"
    | | Konsool | AWS CLI | OpenTofu |
    |---|---|---|---|
    | Korratav | ei | jah, aga teine käivitus loob uue masina | jah, teine käivitus ei muuda midagi |
    | Näeb ette, mis muutub | ei | ei | jah, `tofu plan` |
    | Kustutamine | iga ressurss eraldi | iga ressurss eraldi käsuga | `tofu destroy` |
    | Gitis | ei | skript | kood ja muudatuste ajalugu |
    | Sobib | õppimiseks ja vaatamiseks | ühekordseteks ülesanneteks | püsiva taristu jaoks |

K5-s kirjeldad kogu taristu OpenTofu koodina. AWS-i provider ja ressursi kirjeldused on [OpenTofu registris](https://search.opentofu.org/provider/hashicorp/aws/latest/docs/resources/instance).

??? question "Kontrolli ennast: konsool, CLI või OpenTofu?"
    1. Tahad näha kõiki valikuid ja õppida.
    2. Ühekordne ülesanne, näiteks kõigi masinate loend.
    3. Taristu, mida mitu inimest aastaid muudab.
    4. Käivitad masina loomise CLI skripti teist korda. Mis juhtub? Mis juhtuks OpenTofuga?

    ??? success "Vastus"
        1. Konsool.
        2. CLI.
        3. OpenTofu, sest kood on Gitis, muudatus käib plaani kaudu ja ajalugu on näha.
        4. CLI skript loob teise masina, sest ei tea, mis on juba olemas. OpenTofu võrdleb koodi, olekufaili ja tegelikku olukorda ega muuda midagi, kui kõik klapib.

??? abstract "Kokkuvõte"
    | Mõiste | Lühidalt |
    |---|---|
    | Masina tüüp, AMI, EBS | protsessor ja mälu, mall, ketas, mis jääb seisatud masina juures alles |
    | Tüübi nimi | `t4g.small`: perekond, põlvkond, `g` tähendab ARM-i, suurus |
    | Avalik IP | muutub igal käivitusel, kasutajale antakse nimi või koormusjaoturi aadress |
    | Snapshot | esimene on terve ketas, järgmised ainult muudetud plokid |
    | IAM-kasutaja, roll, poliitika | püsiv parool, ajutised õigused ilma võtmeta, JSON-dokument õigustega |
    | Rolli kaks poolt | usalduspoliitika ütleb, kes tohib rolli võtta, õiguste poliitika ütleb, mida tohib teha |
    | Session Manager | terminal ilma SSH-võtme ja avatud pordita, õigused IAM-ist, seansid CloudTrailis |
    | Session Manageri eeldused | SSM Agent, roll poliitikaga `AmazonSSMManagedInstanceCore`, väljuv HTTPS |
    | Konsool, CLI, OpenTofu | õppimiseks, ühekordseks tööks, püsivaks ja korratavaks taristuks |
