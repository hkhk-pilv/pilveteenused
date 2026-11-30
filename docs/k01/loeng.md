---
tags:
  - Pilv
  - AWS
---

# Loeng: mis on pilv

Töökohas küsitakse süsteemiadministraatorilt sageli: kas kolime oma serverid pilve, mis see maksab ja kas see on turvaline? Vastamiseks tuleb teada, mis pilv on, mille eest seal makstakse ja mille eest vastutab pakkuja. Selle loengu järel oskad seda selgitada.

Kooli või ettevõtte serveriruumis teeb virtuaalmasina tavaliselt administraator ja sina saad selle valmis kujul. Pilves teed masina ise mõne minutiga, maksad ainult töötatud aja eest ja kustutad selle, kui seda enam vaja ei ole. Täna vaatad, mis teeb teenusest pilve, mille poolest pilv erineb oma serveriruumist ja kes on kolm suurt pakkujat.

??? abstract "Õpiväljundid"
    Pärast loengut ja praktikumi:

    - selgitad pilve viie omaduse abil, miks etteantud teenus on või ei ole pilv;
    - võrdled oma serveriruumi ja pilve kulu, vastutuse ja kontrolli järgi;
    - selgitad näite varal, mille eest vastutab klient IaaS-, PaaS- ja SaaS-teenuse puhul;
    - valid rakendusele regiooni ja põhjendad, miks masinad jagatakse mitmesse tsooni;
    - arvutad, mis maksab sama masina puhul, kui see töötab, seisab või on kustutatud.

!!! info "Ülevaade"
    Selles loengus vaatame viit pilve omadust, kolme teenusemudelit, viit pilve tüüpi, kolme pakkujat, regioonid ja tsoonid, mis maksab, veebirakenduse osad pilves ning kodus lugemiseks Well-Architected, kolimine pilve ja GDPR.

!!! tip "Klassis ja kodus"
    Klassis räägime osad 1, 3, 5 ja 8. Osad 2, 4, 6, 7 ja 9–12 loe kodus enne järgmist kohtumist.

## 1. Mis on pilv ja mis ei ole


**Põhiidee.** Pilv on andmekeskuse võimsus, mille võtad ise ja mille eest maksad kasutuse järgi.

Sõna „pilv“ on suuresti turundus. Selle taga on **andmekeskused**: hooned, kus on tuhandeid serveririiuleid, igas riiulis kümneid servereid, ning oma vool, jahutus ja võrk. Server on tavaline arvuti, mis on tehtud lamedaks, et seda saaks riiulisse paigaldada. Seda hallatakse võrgu kaudu ilma ekraanita.

Pilve juures on uus see, et kindlat serverit ei rendi. Rendid arvutusvõimsust ja salvestusruumi ning ei tea, milline füüsiline server sinu päringule vastab. Kui ketas või server läheb katki, vahetab pakkuja selle välja. Sinu masin käivitub vahepeal teises serveris (joonis 1.1).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 230" role="img" aria-label="Andmekeskuse füüsilised serverid jagatakse hüperviisori abil virtuaalmasinateks, mida kasutavad eri kliendid; klient näeb ainult oma masinat" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="150" width="670" height="70" rx="8"/>
<text class="s" x="28" y="170" text-anchor="start">Andmekeskus: tuhanded füüsilised serverid</text>
<rect class="box" x="30" y="180" width="66" height="28" rx="3"/>
<rect class="box" x="110" y="180" width="66" height="28" rx="3"/>
<rect class="box" x="190" y="180" width="66" height="28" rx="3"/>
<rect class="box" x="270" y="180" width="66" height="28" rx="3"/>
<rect class="box" x="350" y="180" width="66" height="28" rx="3"/>
<rect class="box" x="430" y="180" width="66" height="28" rx="3"/>
<rect class="box" x="510" y="180" width="66" height="28" rx="3"/>
<rect class="box" x="590" y="180" width="66" height="28" rx="3"/>
<rect class="hi" x="10" y="95" width="670" height="40" rx="6"/><text class="b" x="345.0" y="112.0" text-anchor="middle">Hüperviisor ja pilve haldustarkvara</text><text class="s" x="345.0" y="128.0" text-anchor="middle">jagab serverid virtuaalmasinateks, jälgib ja vahetab katkised välja</text>
<line class="a" x1="345" y1="135" x2="345" y2="148" marker-end="url(#lxa)"/>
<rect class="ok" x="10" y="30" width="125" height="50" rx="6"/><text class="b" x="72.5" y="52.0" text-anchor="middle">Sinu masin</text><text class="s" x="72.5" y="68.0" text-anchor="middle">klient A</text>
<line class="a" x1="72" y1="80" x2="72" y2="93" marker-end="url(#lxa)"/>
<rect class="box" x="146" y="30" width="125" height="50" rx="6"/><text class="b" x="208.5" y="52.0" text-anchor="middle">Masin</text><text class="s" x="208.5" y="68.0" text-anchor="middle">klient B</text>
<line class="a" x1="208" y1="80" x2="208" y2="93" marker-end="url(#lxa)"/>
<rect class="box" x="282" y="30" width="125" height="50" rx="6"/><text class="b" x="344.5" y="52.0" text-anchor="middle">Andmebaas</text><text class="s" x="344.5" y="68.0" text-anchor="middle">klient C</text>
<line class="a" x1="344" y1="80" x2="344" y2="93" marker-end="url(#lxa)"/>
<rect class="ok" x="418" y="30" width="125" height="50" rx="6"/><text class="b" x="480.5" y="52.0" text-anchor="middle">Sinu ketas</text><text class="s" x="480.5" y="68.0" text-anchor="middle">klient A</text>
<line class="a" x1="480" y1="80" x2="480" y2="93" marker-end="url(#lxa)"/>
<rect class="box" x="554" y="30" width="125" height="50" rx="6"/><text class="b" x="616.5" y="52.0" text-anchor="middle">Masin</text><text class="s" x="616.5" y="68.0" text-anchor="middle">klient D</text>
<line class="a" x1="616" y1="80" x2="616" y2="93" marker-end="url(#lxa)"/>
<text class="s" x="345" y="18" text-anchor="middle">Sina näed ainult oma masinat. Millises füüsilises serveris see on, ei tea sa ega pea teadma.</text>
</svg>
<figcaption>Joonis 1.1. Pilve taga on andmekeskus (Talvik, 2026).</figcaption>
</figure>

Kui küsid pilvest masinat, ei helista sa kellelegi ega oota tarnet. Konsool või käsk saadab päringu pilve haldustarkvarale, mis teeb kõik ülejäänu sekunditega ise.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 150" role="img" aria-label="Kuidas pilv töötab: sina küsid masinat, pilve haldus kontrollib õigused, leiab vaba serveri ja masin töötab, arve iga sekundi eest" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<g transform="translate(40,20) scale(1.1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="12" r="6"/><path d="M8 34 c0-12 24-12 24 0"/></g>
<text class="b" x="62" y="85" text-anchor="middle">1 · Sina küsid</text>
<text class="s" x="62" y="102" text-anchor="middle">konsool, CLI, API</text>
<line class="a" x1="100" y1="45" x2="175" y2="45" marker-end="url(#lxa)"/>
<g transform="translate(195,20) scale(1.1)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="b" x="217" y="85" text-anchor="middle">2 · Pilve haldus</text>
<text class="s" x="217" y="102" text-anchor="middle">kontrollib õigused</text>
<line class="a" x1="255" y1="45" x2="350" y2="45" marker-end="url(#lxa)"/>
<g transform="translate(370,20) scale(1.1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="24" height="8" rx="1"/><rect x="8" y="16" width="24" height="8" rx="1"/><rect x="8" y="26" width="24" height="8" rx="1"/><path d="M12 10 h2 M12 20 h2 M12 30 h2"/></g>
<text class="b" x="392" y="85" text-anchor="middle">3 · Leiab koha</text>
<text class="s" x="392" y="102" text-anchor="middle">vaba server, tsoon</text>
<line class="a" x1="430" y1="45" x2="525" y2="45" marker-end="url(#lxa)"/>
<g transform="translate(545,20) scale(1.1)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4 l-12 18 h9 l-3 14 l12-18 h-9z"/></g>
<text class="b" x="567" y="85" text-anchor="middle">4 · Töötab</text>
<text class="s" x="567" y="102" text-anchor="middle">arve iga sekundi eest</text>
<text class="s" x="345" y="140" text-anchor="middle">Kõik neli sammu on automaatsed ja võtavad sekundeid. Inimene vahele ei tule.</text>
</svg>
<figcaption>Joonis 1.2. Mis juhtub, kui küsid pilvest masinat (Talvik, 2026).</figcaption>
</figure>

### Lühike ajalugu

Mõte jagada ühte suurt arvutit paljude kasutajate vahel on vana. 1960. aastatel olid **suurarvutid** nii kallid, et ülikoolid ja ettevõtted rentisid nende arvutusaega ja maksid kasutatud minutite eest. See on sama põhimõte, mida pilv kasutab praegu.

Aastatuhande lõpus tulid kaks olulist asja. **Virtualiseerimine** (VMware 1999) võimaldas ühes füüsilises serveris käitada mitut virtuaalmasinat. **Salesforce** hakkas samal aastal müüma kliendihaldustarkvara veebis kuutasuga, ilma paigaldamata: see oli esimene suur SaaS-teenus.

Enne pilve oli oma server kallis ja aeglane. Ettevõte pidi ostma riistvara tuhandete eurode eest, ootama tarnet nädalaid, rentima ruumi ja palkama inimese, kes seda hooldaks. Väikesel ettevõttel või üksikul arendajal polnud selleks raha.

Pilv muutis selle odavaks. Pakkuja ostab riistvara suurtes kogustes ja jagab seda tuhandete klientide vahel, nii et ühe kliendi osa on väike. Serveri hind langes tuhandetelt eurodelt mõnele sendile tunnis ja ostu asemel sai maksta ainult kasutatud aja eest. Kui hind langes, hakkasid pilve kasutama kõik: idufirmad, koolid ja lõpuks ka pangad ja riigiasutused.

2006 avas Amazon S3 ja EC2 ning igaüks sai krediitkaardiga mõne minutiga serveri. 2008 tuli Google App Engine ja 2010 Microsoft Azure. 2011 avaldas NIST pilve definitsiooni, mida kasutatakse siiani. 2014 tõid Lambda ja Kubernetes serverita teenused ja konteinerid. Viimastel aastatel on pilve kasvu põhjus tehisaru, mille treenimiseks ja kasutamiseks rendivad ettevõtted pilvest graafikaprotsessoreid.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 230" role="img" aria-label="Pilve ajalugu: 1960 suurarvutite ajajagamine, 1999 Salesforce ja VMware, 2006 AWS, 2008 Google App Engine, 2010 Azure, 2011 NIST definitsioon, 2014 Lambda ja Kubernetes, 2023 tehisaru" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<line class="a" x1="20" y1="120" x2="680" y2="120" marker-end="url(#lxa)"/>
<circle cx="45" cy="120" r="5" fill="var(--md-default-fg-color--light)"/>
<g transform="translate(29,30) scale(0.8)" stroke="var(--md-default-fg-color--light)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="28" height="28" rx="2"/><path d="M10 12 h20 M10 17 h20 M10 22 h12"/><circle cx="27" cy="28" r="2"/></g>
<text class="s" x="45" y="78" text-anchor="middle"></text>
<text class="b" x="45" y="24" text-anchor="middle">1960</text>
<text class="s" x="45" y="76" text-anchor="middle">Suurarvuti</text>
<text class="s" x="45" y="90" text-anchor="middle">aja jagamine</text>
<circle cx="111" cy="120" r="5" fill="var(--md-default-fg-color--light)"/>
<g transform="translate(95,140) scale(0.8)" stroke="var(--md-default-fg-color--light)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="11" width="28" height="19" rx="2"/><path d="M6 13 l14 10 l14-10"/></g>
<text class="s" x="111" y="188" text-anchor="middle"></text>
<text class="b" x="111" y="186" text-anchor="middle">1999</text>
<text class="s" x="111" y="202" text-anchor="middle">Salesforce</text>
<text class="s" x="111" y="216" text-anchor="middle">esimene suur SaaS</text>
<circle cx="177" cy="120" r="5" fill="var(--md-default-fg-color--light)"/>
<g transform="translate(161,30) scale(0.8)" stroke="var(--md-default-fg-color--light)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="24" height="8" rx="1"/><rect x="8" y="16" width="24" height="8" rx="1"/><rect x="8" y="26" width="24" height="8" rx="1"/><path d="M12 10 h2 M12 20 h2 M12 30 h2"/></g>
<text class="s" x="177" y="78" text-anchor="middle"></text>
<text class="b" x="177" y="24" text-anchor="middle">1999</text>
<text class="s" x="177" y="76" text-anchor="middle">VMware</text>
<text class="s" x="177" y="90" text-anchor="middle">virtualiseerimine</text>
<circle cx="243" cy="120" r="5" fill="#2e7d32"/>
<g transform="translate(227,140) scale(0.8)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="s" x="243" y="188" text-anchor="middle"></text>
<text class="b" x="243" y="186" text-anchor="middle">2006</text>
<text class="s" x="243" y="202" text-anchor="middle">AWS</text>
<text class="s" x="243" y="216" text-anchor="middle">S3 ja EC2</text>
<circle cx="309" cy="120" r="5" fill="var(--md-primary-fg-color)"/>
<g transform="translate(293,30) scale(0.8)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 12 l-8 8 l8 8 M26 12 l8 8 l-8 8 M22 9 l-4 22"/></g>
<text class="s" x="309" y="78" text-anchor="middle"></text>
<text class="b" x="309" y="24" text-anchor="middle">2008</text>
<text class="s" x="309" y="76" text-anchor="middle">Google</text>
<text class="s" x="309" y="90" text-anchor="middle">App Engine</text>
<circle cx="375" cy="120" r="5" fill="var(--md-primary-fg-color)"/>
<g transform="translate(359,140) scale(0.8)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="s" x="375" y="188" text-anchor="middle"></text>
<text class="b" x="375" y="186" text-anchor="middle">2010</text>
<text class="s" x="375" y="202" text-anchor="middle">Azure</text>
<text class="s" x="375" y="216" text-anchor="middle">Microsofti pilv</text>
<circle cx="441" cy="120" r="5" fill="var(--md-default-fg-color--light)"/>
<g transform="translate(425,30) scale(0.8)" stroke="var(--md-default-fg-color--light)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="18" width="20" height="15" rx="2"/><path d="M14 18 v-5 a6 6 0 0 1 12 0 v5"/><circle cx="20" cy="25" r="2"/></g>
<text class="s" x="441" y="78" text-anchor="middle"></text>
<text class="b" x="441" y="24" text-anchor="middle">2011</text>
<text class="s" x="441" y="76" text-anchor="middle">NIST</text>
<text class="s" x="441" y="90" text-anchor="middle">pilve definitsioon</text>
<circle cx="507" cy="120" r="5" fill="#2e7d32"/>
<g transform="translate(491,140) scale(0.8)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4 l-12 18 h9 l-3 14 l12-18 h-9z"/></g>
<text class="s" x="507" y="188" text-anchor="middle"></text>
<text class="b" x="507" y="186" text-anchor="middle">2014</text>
<text class="s" x="507" y="202" text-anchor="middle">Lambda</text>
<text class="s" x="507" y="216" text-anchor="middle">serverita</text>
<circle cx="573" cy="120" r="5" fill="var(--md-primary-fg-color)"/>
<g transform="translate(557,30) scale(0.8)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="11" width="18" height="18"/><path d="M15 11 v-5 M20 11 v-5 M25 11 v-5 M15 29 v5 M20 29 v5 M25 29 v5 M11 15 h-5 M11 20 h-5 M11 25 h-5 M29 15 h5 M29 20 h5 M29 25 h5"/></g>
<text class="s" x="573" y="78" text-anchor="middle"></text>
<text class="b" x="573" y="24" text-anchor="middle">2014</text>
<text class="s" x="573" y="76" text-anchor="middle">Kubernetes</text>
<text class="s" x="573" y="90" text-anchor="middle">konteinerid</text>
<circle cx="639" cy="120" r="5" fill="#c62828"/>
<g transform="translate(623,140) scale(0.8)" stroke="#c62828" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="13"/><path d="M14 26 l4-12 l4 12 M15.5 22 h5 M26 14 v12"/></g>
<text class="s" x="639" y="188" text-anchor="middle"></text>
<text class="b" x="639" y="186" text-anchor="middle">2023</text>
<text class="s" x="639" y="202" text-anchor="middle">Tehisaru</text>
<text class="s" x="639" y="216" text-anchor="middle">GPU pilves</text>
</svg>
<figcaption>Joonis 1.3. Pilve lühike ajalugu (Talvik, 2026).</figcaption>
</figure>

USA standardiinstituudi NIST definitsiooni järgi on **pilvandmetöötlus** mudel, kus arvutusressursid on võrgu kaudu kättesaadavad ühisest varust ning neid saab kiiresti võtta ja vabastada ([NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final)). Definitsioonis on viis omadust ja pilveks loetakse teenust, millel on kõik viis.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 120" role="img" aria-label="NIST-i viis pilve omadust: iseteenindus, ligipääs võrgu kaudu, ühine varu, kiire elastsus, mõõdetud kasutus" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="hi" x="10" y="20" width="125" height="60" rx="6"/><text class="b" x="72.5" y="47.0" text-anchor="middle">Iseteenindus</text><text class="s" x="72.5" y="63.0" text-anchor="middle">ilma kirjata</text>
<rect class="box" x="146" y="20" width="125" height="60" rx="6"/><text class="b" x="208.5" y="47.0" text-anchor="middle">Võrgu kaudu</text><text class="s" x="208.5" y="63.0" text-anchor="middle">brauser, API</text>
<rect class="box" x="282" y="20" width="125" height="60" rx="6"/><text class="b" x="344.5" y="47.0" text-anchor="middle">Ühine varu</text><text class="s" x="344.5" y="63.0" text-anchor="middle">jagatud riistvara</text>
<rect class="hi" x="418" y="20" width="125" height="60" rx="6"/><text class="b" x="480.5" y="47.0" text-anchor="middle">Elastsus</text><text class="s" x="480.5" y="63.0" text-anchor="middle">minutitega</text>
<rect class="hi" x="554" y="20" width="125" height="60" rx="6"/><text class="b" x="616.5" y="47.0" text-anchor="middle">Mõõdetud</text><text class="s" x="616.5" y="63.0" text-anchor="middle">maksad kasutuse eest</text>
<text class="s" x="345" y="108" text-anchor="middle">Kui üks neist puudub, ei ole see pilv, vaid tavaline serveri rent või virtualiseerimine.</text>
</svg>
<figcaption>Joonis 1.4. Pilve viis omadust (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 1.1. Pilve viis omadust"
    | Omadus | Mida see tähendab | Näide AWS-is |
    |---|---|---|
    | Iseteenindus | Ressursi võtad ise, keegi ei pea sinu tellimust käsitsi täitma | Vajutad **Launch instance** ja masin on minuti pärast olemas |
    | Ligipääs võrgu kaudu | Teenust kasutad brauserist, käsurealt või programmist | Konsool, `aws` käsk, Pythoni teek boto3 |
    | Ühine ressursivaru | Sama riistvara jagavad paljud kliendid, kes üksteist ei näe | Sinu masin töötab füüsilises serveris koos teiste klientide masinatega |
    | Kiire elastsus | Ressurssi saab kiiresti juurde võtta ja ära anda | Kümme masinat tunniks ja siis jälle üks |
    | Mõõdetud kasutus | Kasutust mõõdetakse ja arvestatakse sekundi või gigabaidi kaupa | Arvel on masina tunnid ja salvestatud gigabaidid |

Kõik, mis on „internetis“, ei ole pilv. Kui rendid serveriruumist füüsilise serveri ja selle paigaldamine võtab nädala, pole iseteenindust ega elastsust. Kooli Proxmox vastab enamikule omadustest: masina saab luua veebiliidesest ja API kaudu. Mõõdetud kasutust ja arveldamist seal aga ei ole, ja varu on piiratud kooli serveritega.

NIST kirjeldab ka, kes pilves osaleb. **Tarbija** kasutab teenust, **pakkuja** haldab andmekeskusi ja teenuseid, **audiitor** kontrollib turvet ja privaatsust, **vahendaja** koondab mitme pakkuja teenused ja **sideoperaator** viib liikluse kohale ([NIST pilve viitearhitektuur](https://www.nist.gov/publications/nist-cloud-computing-reference-architecture)). Eesti ettevõtte jaoks võib vahendaja olla näiteks partner, kes müüb ja haldab Microsoft 365 litsentse.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 250" role="img" aria-label="NIST-i pilve rollid: pilvepakkuja teenuste, riistvara, halduse ja turbega; tarbija, audiitor, vahendaja ja sideoperaator" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="170" y="10" width="350" height="230" rx="10"/>
<text class="t" x="345" y="32" text-anchor="middle">Pilvepakkuja</text>
<rect class="hi" x="185" y="45" width="160" height="120" rx="6"/><text class="b" x="265.0" y="110.0" text-anchor="middle"></text>
<text class="b" x="265" y="65" text-anchor="middle">Teenused</text>
<rect class="ok" x="200" y="75" width="130" height="24" rx="6"/><text class="b" x="265.0" y="92.0" text-anchor="middle">SaaS</text>
<rect class="ok" x="200" y="103" width="130" height="24" rx="6"/><text class="b" x="265.0" y="120.0" text-anchor="middle">PaaS</text>
<rect class="ok" x="200" y="131" width="130" height="24" rx="6"/><text class="b" x="265.0" y="148.0" text-anchor="middle">IaaS</text>
<rect class="box" x="185" y="175" width="160" height="50" rx="6"/><text class="b" x="265.0" y="197.0" text-anchor="middle">Riistvara ja hooned</text><text class="s" x="265.0" y="213.0" text-anchor="middle">andmekeskused</text>
<rect class="box" x="355" y="45" width="150" height="55" rx="6"/><text class="b" x="430.0" y="69.5" text-anchor="middle">Teenuse haldus</text><text class="s" x="430.0" y="85.5" text-anchor="middle">arve, loomine, tugi</text>
<rect class="bad" x="355" y="110" width="150" height="55" rx="6"/><text class="b" x="430.0" y="134.5" text-anchor="middle">Turve ja privaatsus</text><text class="s" x="430.0" y="150.5" text-anchor="middle">kõigis kihtides</text>
<rect class="box" x="355" y="175" width="150" height="50" rx="6"/><text class="b" x="430.0" y="197.0" text-anchor="middle">Ülekantavus</text><text class="s" x="430.0" y="213.0" text-anchor="middle">API, standardid</text>
<g transform="translate(35,30) scale(1.2)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="4"/><circle cx="28" cy="13" r="4"/><circle cx="20" cy="11" r="4.5"/><path d="M4 32 c0-8 16-8 16 0 M20 32 c0-8 16-8 16 0 M11 30 c0-9 18-9 18 0"/></g>
<text class="b" x="60" y="95" text-anchor="middle">Pilve tarbija</text>
<text class="s" x="60" y="112" text-anchor="middle">ettevõte, sina</text>
<g transform="translate(35,145) scale(1.2)" stroke="#c62828" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="18" width="20" height="15" rx="2"/><path d="M14 18 v-5 a6 6 0 0 1 12 0 v5"/><circle cx="20" cy="25" r="2"/></g>
<text class="b" x="60" y="210" text-anchor="middle">Audiitor</text>
<text class="s" x="60" y="227" text-anchor="middle">turve, privaatsus</text>
<g transform="translate(590,30) scale(1.2)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12 h11 l3 3 h16 v17 h-30z"/></g>
<text class="b" x="620" y="95" text-anchor="middle">Vahendaja</text>
<text class="s" x="620" y="112" text-anchor="middle">koondab teenused</text>
<g transform="translate(590,145) scale(1.2)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="14"/><ellipse cx="20" cy="20" rx="6" ry="14"/><path d="M6 20 h28 M9 12 h22 M9 28 h22"/></g>
<text class="b" x="620" y="210" text-anchor="middle">Sideoperaator</text>
<text class="s" x="620" y="227" text-anchor="middle">võrk, internet</text>
<line class="a" x1="110" y1="60" x2="168" y2="80" marker-end="url(#lxa)"/>
<line class="a" x1="110" y1="180" x2="168" y2="170" marker-end="url(#lxa)"/>
<line class="a" x1="575" y1="60" x2="522" y2="80" marker-end="url(#lxa)"/>
<line class="a" x1="575" y1="180" x2="522" y2="170" marker-end="url(#lxa)"/>
</svg>
<figcaption>Joonis 1.5. Kes pilves osaleb, NIST-i järgi (Talvik, 2026).</figcaption>
</figure>

??? question "Kontrolli ennast"
    Ettevõte rendib veebimajutusest serveri kuutasuga. Serveri suurendamiseks tuleb saata e-kiri ja oodata kaks päeva. Milline pilve omadus puudub?

    ??? success "Vastus"
        Puuduvad iseteenindus ja kiire elastsus. Ressurssi ei saa ise juurde võtta ja muudatus võtab päevi.

??? question "Kontrolli ennast: kas kooli Proxmox on pilv?"
    Kooli Proxmoxis saab masina luua veebiliidesest ja API kaudu. Arvet kasutuse järgi ei tehta ja ressursse on piiratud hulk.

    ??? success "Vastus"
        Osaliselt. Iseteenindus ja ligipääs võrgu kaudu on olemas. Mõõdetud kasutus puudub ning ühine varu ja elastsus on piiratud kooli serveritega. Seega on see privaatne virtualiseerimiskeskkond, mis on pilvele lähedal, aga mitte avalik pilv.

**Kokkuvõte.** Kui teenusel puudub üks viiest omadusest, ei ole see pilv, vaid tavaline serveri rent.

## 2. Oma serveriruum ja pilv


**Põhiidee.** Oma serveriruumis ostad võimsuse ette, pilves maksad selle eest, mida parasjagu kasutad.

Oma serveriruumis ostab ettevõte serverid ette, tavaliselt viieks kuni seitsmeks aastaks. Raha kulub enne, kui teenus tööle läheb, ja serverid tuleb osta suurima koormuse jaoks. Pilves makstakse kasutuse eest ja võimsust saab juurde võtta siis, kui seda on vaja.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 255" role="img" aria-label="Oma serveriruumis ostetakse võimsust trepiti ette ja see on kas kasutamata või ei piisa; pilves järgib võimsus tegelikku koormust" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<line class="a" x1="60" y1="210" x2="670" y2="210"/>
<line class="a" x1="60" y1="210" x2="60" y2="20"/>
<text class="s" x="52" y="30" text-anchor="end">võimsus</text>
<text class="s" x="670" y="228" text-anchor="end">aeg</text>
<path d="M60,150 L115,140 L171,145 L226,120 L282,90 L337,110 L393,60 L448,80 L504,100 L559,50 L615,35 L670,70" fill="none" stroke="var(--md-default-fg-color)" stroke-width="2.5"/>
<path d="M60,100 L393,100 L393,20 L670,20 L670,20" fill="none" stroke="#c62828" stroke-width="2.5" stroke-dasharray="6 4"/>
<path d="M60,138 L115,128 L171,133 L226,108 L282,78 L337,98 L393,48 L448,68 L504,88 L559,38 L615,23 L670,58" fill="none" stroke="#2e7d32" stroke-width="2.5"/>
<text class="s" x="70" y="125" text-anchor="start">ostetud, aga kasutamata</text>
<text class="s" x="250" y="40" text-anchor="start">koormus ületab serverid: teenus aeglane</text>
<rect x="80" y="235" width="22" height="4" fill="#c62828"/>
<text class="s" x="108" y="241" text-anchor="start">oma serveriruum</text>
<rect x="260" y="235" width="22" height="4" fill="#2e7d32"/>
<text class="s" x="288" y="241" text-anchor="start">pilv järgib koormust</text>
<rect x="460" y="235" width="22" height="4" fill="var(--md-default-fg-color)"/>
<text class="s" x="488" y="241" text-anchor="start">tegelik koormus</text>
</svg>
<figcaption>Joonis 2.1. Võimsus oma serveriruumis ja pilves (Talvik, 2026).</figcaption>
</figure>

Kulu erinevust näitavad joonised 2.1 ja 2.3. Teine suur erinevus on see, kes riistvara kasutab (joonis 2.2). Oma serveriruumis on üks omanik ja ligipääs käib ettevõtte võrgu kaudu, kodust VPN-iga. Pilves on sama riistvara peal palju kliente ehk **rentnikke** (tenant). Seda nimetatakse mitmerentnikuks arhitektuuriks (multi-tenancy), nende andmed ja võrgud on üksteisest eraldatud ning ligipääs käib interneti kaudu igast seadmest.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 295" role="img" aria-label="Oma serveriruumis on serverid ja töötajad ühes kontoris tulemüüri taga ja kodust tullakse VPN-iga; pilves jõuavad mitu ettevõtet interneti kaudu samale riistvarale, kus nende andmed on eraldatud" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<line class="a d" x1="345" y1="10" x2="345" y2="290"/>
<text class="t" x="172" y="26" text-anchor="middle">Oma serveriruum</text>
<text class="t" x="517" y="26" text-anchor="middle">Pilv</text>
<rect class="box" x="20" y="40" width="300" height="150" rx="10"/>
<text class="s" x="35" y="60" text-anchor="start">Ettevõtte kontor</text>
<g transform="translate(40,70) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="24" height="8" rx="1"/><rect x="8" y="16" width="24" height="8" rx="1"/><rect x="8" y="26" width="24" height="8" rx="1"/><path d="M12 10 h2 M12 20 h2 M12 30 h2"/></g>
<text class="s" x="60" y="128" text-anchor="middle">serverid</text>
<g transform="translate(150,70) scale(1)" stroke="#c62828" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="28" height="24"/><path d="M6 16 h28 M6 24 h28 M15 8 v8 M25 16 v8 M15 24 v8"/></g>
<text class="s" x="170" y="128" text-anchor="middle">tulemüür</text>
<g transform="translate(250,70) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="22" height="15" rx="1"/><path d="M5 30 h30 l-3-5 h-24z"/></g>
<text class="s" x="270" y="128" text-anchor="middle">töötaja</text>
<text class="s" x="170" y="170" text-anchor="middle">üks omanik, kõik on ühes majas</text>
<g transform="translate(150,215) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="22" height="15" rx="1"/><path d="M5 30 h30 l-3-5 h-24z"/></g>
<text class="s" x="170" y="272" text-anchor="middle">kodus: VPN-iga sisse</text>
<line class="a" x1="170" y1="212" x2="170" y2="192" marker-end="url(#lxa)"/>
<g transform="translate(380,45) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="22" height="15" rx="1"/><path d="M5 30 h30 l-3-5 h-24z"/></g>
<text class="s" x="400" y="102" text-anchor="middle">ettevõte A</text>
<g transform="translate(470,45) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="22" height="15" rx="1"/><path d="M5 30 h30 l-3-5 h-24z"/></g>
<text class="s" x="490" y="102" text-anchor="middle">ettevõte B</text>
<g transform="translate(560,45) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="12" r="6"/><path d="M8 34 c0-12 24-12 24 0"/></g>
<text class="s" x="580" y="102" text-anchor="middle">sina kodus</text>
<line class="a" x1="400" y1="108" x2="490" y2="135" marker-end="url(#lxa)"/>
<line class="a" x1="490" y1="108" x2="505" y2="135" marker-end="url(#lxa)"/>
<line class="a" x1="580" y1="108" x2="520" y2="135" marker-end="url(#lxa)"/>
<g transform="translate(492,138) scale(0.8)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="14"/><ellipse cx="20" cy="20" rx="6" ry="14"/><path d="M6 20 h28 M9 12 h22 M9 28 h22"/></g>
<text class="s" x="560" y="158" text-anchor="start">internet</text>
<line class="a" x1="508" y1="172" x2="508" y2="190" marker-end="url(#lxa)"/>
<rect class="ok" x="370" y="192" width="290" height="70" rx="10" style="fill-opacity:.08"/>
<rect class="box" x="385" y="205" width="120" height="44" rx="6"/><text class="b" x="445.0" y="224.0" text-anchor="middle">A andmed</text><text class="s" x="445.0" y="240.0" text-anchor="middle">eraldatud</text>
<rect class="box" x="525" y="205" width="120" height="44" rx="6"/><text class="b" x="585.0" y="224.0" text-anchor="middle">B andmed</text><text class="s" x="585.0" y="240.0" text-anchor="middle">eraldatud</text>
<text class="s" x="517" y="280" text-anchor="middle">sama riistvara, mitu rentnikku</text>
</svg>
<figcaption>Joonis 2.2. Üks omanik või mitu rentnikku (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 2.1. Oma serveriruum ja pilv"
    | | Oma serveriruum | Pilv |
    |---|---|---|
    | Kulu | Kapitalikulu (CapEx): suur ostukulu ette, siis elekter, jahutus ja hooldus | Tegevuskulu (OpEx): igakuine arve kasutuse järgi |
    | Kasutajad | Üks omanik | Palju rentnikke samal riistvaral, andmed eraldatud |
    | Ligipääs | Ettevõtte võrgust, kodust VPN-iga | Interneti kaudu igast seadmest, õigused IAM-iga |
    | Võimsus | Ostetakse suurima koormuse jaoks, enamiku ajast osa seisab | Võetakse juurde ja antakse ära vastavalt koormusele |
    | Uus server | Nädalad: tellimine, tarne, paigaldus | Minutid |
    | Vastutus | Kõik on sinu: riistvara, võrk, ruum, varundus | Jagatud: pakkuja vastutab riistvara ja andmekeskuse eest |
    | Kontroll | Täielik: tead, kus andmed on ja mis riistvara see on | Väiksem: valid regiooni, aga riistvara ei näe |
    | Turve | Kõik turvameetmed teed ise | Pakkujal on krüpteerimine, kasutajahaldus ja logid valmis, aga need tuleb õigesti seadistada |
    | Sõltuvus | Riistvaratootjast | Pakkuja teenustest, teise pakkuja juurde kolimine võtab aega |

Serveriruumi kulu on nagu jäämägi: serverite ost on näha, aga suurem osa kulust on peidus. Pilves on kuuarve suurem osa, peidus on vähem.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 260" role="img" aria-label="Jäämägi: oma serveriruumis on nähtav serverite ost ja litsentsid, peidus elekter, jahutus, inimesed, paigad, varundus ja riistvara vahetus; pilves on nähtav kuuarve ja peidus vähem: seadistus ja oskused" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<line class="a d" x1="10" y1="121" x2="680" y2="121"/>
<text class="s" x="20" y="116" text-anchor="start">nähtav</text>
<text class="s" x="20" y="138" text-anchor="start">peidus</text>
<text class="t" x="190" y="22" text-anchor="middle">Oma serveriruum</text>
<polygon points="130,120 165,60 190,75 215,55 250,120" fill="var(--md-default-fg-color)" fill-opacity=".15" stroke="var(--md-default-fg-color--light)"/><polygon points="120,122 260,122 230,242 190,257 145,242" fill="#c62828" fill-opacity=".3" stroke="#c62828"/>
<text class="s" x="300" y="80" text-anchor="start">serverite ost</text>
<text class="s" x="300" y="96" text-anchor="start">litsentsid</text>
<text class="s" x="300" y="150" text-anchor="start">elekter, jahutus, ruum</text>
<text class="s" x="300" y="168" text-anchor="start">inimesed, valve öösel</text>
<text class="s" x="300" y="186" text-anchor="start">paigad, uuendused</text>
<text class="s" x="300" y="204" text-anchor="start">varundus, tulekahju</text>
<text class="s" x="300" y="222" text-anchor="start">riistvara vahetus</text>
<text class="t" x="540" y="22" text-anchor="middle">Pilv</text>
<polygon points="480,120 515,45 540,60 565,40 600,120" fill="var(--md-default-fg-color)" fill-opacity=".15" stroke="var(--md-default-fg-color--light)"/><polygon points="470,122 610,122 580,167 540,182 495,167" fill="#2e7d32" fill-opacity=".3" stroke="#2e7d32"/>
<text class="s" x="620" y="70" text-anchor="start">kuuarve</text>
<text class="s" x="620" y="150" text-anchor="start">seadistus</text>
<text class="s" x="620" y="168" text-anchor="start">oskused</text>
</svg>
<figcaption>Joonis 2.3. Mis kulu on näha ja mis peidus (Talvik, 2026).</figcaption>
</figure>

Pilv ei ole alati odavam. Pidevalt sama koormusega süsteem võib oma serveris maksta vähem, eriti kui serverid ja oskused on juba olemas. Pilv võidab siis, kui koormus kõigub, teenus peab kiiresti valmima või ettevõttel pole serveriruumi hoidmiseks inimesi. Paljud ettevõtted kasutavad mõlemat korraga, sellest täpsemalt alaosas [Pilve tüübid](#pilve-tuubid). Hübriidpilves on kasutajad ja serverid ühiselt hallatud: serveriruumi Active Directory kasutajad logivad pilve sisse sama parooliga ja serveriruumi servereid hallatakse pilve konsoolist ([Hübriidpilv ja kasutajahaldus](../kolm-pilve.md#hubriidpilv-ja-kasutajahaldus)). Pakkujate selgitused: [AWS: What is cloud computing?](https://aws.amazon.com/what-is-cloud-computing/), [Microsoft: What is cloud computing?](https://azure.microsoft.com/resources/cloud-computing-dictionary/what-is-cloud-computing), [Google: What is cloud computing?](https://cloud.google.com/learn/what-is-cloud-computing).

### Pilve tüübid

Pilved jagatakse selle järgi, kellele taristu kuulub ja kes seda kasutab. Kolm põhitüüpi on joonisel 2.4, kõik viis tabelis 2.2. **Avalikus pilves** jagavad kõik kliendid sama pakkuja taristut, igaüks näeb ainult oma ressursse. **Privaatpilv** on ühe organisatsiooni oma: riistvara on tema serveriruumis või renditud, aga sellel on pilve omadused nagu iseteenindus ja API. Eesti riigipilv on privaatpilv. Kooli Proxmox on pilvele lähedane virtualiseerimiskeskkond, millel puudub mõõdetud kasutus.

**Hübriidpilv** ühendab serveriruumi ja avaliku pilve ühtseks keskkonnaks: võrk on ühendatud, kasutajad ja haldus on ühised. **Multipilv** tähendab mitme avaliku pilve kasutamist korraga, näiteks rakendus AWS-is, kasutajad ja e-post Microsofti pilves ning andmeanalüüs Google Cloudis. **Suveräänne pilv** on avalik pilv, mille andmed ja haldus on kindlalt ELi sees ja ELi inimeste käes. **Kogukonnapilv** on mitme sarnase organisatsiooni ühine pilv, näiteks ülikoolide või haiglate oma. Seda nõuavad avalik sektor ja reguleeritud valdkonnad ([AWS: digitaalne suveräänsus Euroopas](https://aws.amazon.com/compliance/europe-digital-sovereignty/)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 280" role="img" aria-label="Avalik pilv: paljud kliendid interneti kaudu pakkuja pilve; privaatpilv: ettevõte tulemüüri taga oma pilve; hübriidpilv: serveriruum ja avalik pilv vahetavad andmeid" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect x="10" y="10" width="670" height="80" rx="10" fill="#2e7d32" fill-opacity=".08" stroke="#2e7d32"/>
<g transform="translate(50,22) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="4"/><circle cx="28" cy="13" r="4"/><circle cx="20" cy="11" r="4.5"/><path d="M4 32 c0-8 16-8 16 0 M20 32 c0-8 16-8 16 0 M11 30 c0-9 18-9 18 0"/></g>
<text class="s" x="70" y="80" text-anchor="middle">paljud kliendid</text>
<line class="a d" x1="105" y1="42" x2="225" y2="42" marker-end="url(#lxa)"/>
<g transform="translate(250,22) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="14"/><ellipse cx="20" cy="20" rx="6" ry="14"/><path d="M6 20 h28 M9 12 h22 M9 28 h22"/></g>
<text class="s" x="270" y="80" text-anchor="middle">internet</text>
<line class="a d" x1="305" y1="42" x2="425" y2="42" marker-end="url(#lxa)"/>
<g transform="translate(450,22) scale(1)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="s" x="470" y="80" text-anchor="middle">AWS, Azure, Google</text>
<text class="b" x="600" y="40" text-anchor="middle">Avalik pilv</text>
<text class="s" x="600" y="58" text-anchor="middle">jagatud</text>
<text class="s" x="600" y="74" text-anchor="middle">maksad kasutuse eest</text>
<rect x="10" y="100" width="670" height="80" rx="10" fill="#c62828" fill-opacity=".08" stroke="#c62828"/>
<g transform="translate(50,112) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="6" width="22" height="28"/><path d="M14 12 h3 M23 12 h3 M14 18 h3 M23 18 h3 M14 24 h3 M23 24 h3 M18 34 v-5 h4 v5"/></g>
<text class="s" x="70" y="170" text-anchor="middle">sinu ettevõte</text>
<line class="a d" x1="105" y1="132" x2="225" y2="132" marker-end="url(#lxa)"/>
<g transform="translate(250,112) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="28" height="24"/><path d="M6 16 h28 M6 24 h28 M15 8 v8 M25 16 v8 M15 24 v8"/></g>
<text class="s" x="270" y="170" text-anchor="middle">tulemüür</text>
<line class="a d" x1="305" y1="132" x2="425" y2="132" marker-end="url(#lxa)"/>
<g transform="translate(450,112) scale(1)" stroke="#c62828" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="18" width="20" height="15" rx="2"/><path d="M14 18 v-5 a6 6 0 0 1 12 0 v5"/><circle cx="20" cy="25" r="2"/></g>
<text class="s" x="470" y="170" text-anchor="middle">privaatpilv</text>
<text class="b" x="600" y="130" text-anchor="middle">Privaatpilv</text>
<text class="s" x="600" y="148" text-anchor="middle">üks omanik</text>
<text class="s" x="600" y="164" text-anchor="middle">täielik kontroll</text>
<rect x="10" y="190" width="670" height="80" rx="10" fill="var(--md-primary-fg-color)" fill-opacity=".08" stroke="var(--md-primary-fg-color)"/>
<g transform="translate(50,202) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="24" height="8" rx="1"/><rect x="8" y="16" width="24" height="8" rx="1"/><rect x="8" y="26" width="24" height="8" rx="1"/><path d="M12 10 h2 M12 20 h2 M12 30 h2"/></g>
<text class="s" x="70" y="260" text-anchor="middle">serveriruum</text>
<line class="a d" x1="105" y1="222" x2="225" y2="222" marker-end="url(#lxa)"/>
<g transform="translate(250,202) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12 h11 l3 3 h16 v17 h-30z"/></g>
<text class="s" x="270" y="260" text-anchor="middle">andmed ja rakendused</text>
<line class="a d" x1="305" y1="222" x2="425" y2="222" marker-end="url(#lxa)"/>
<g transform="translate(450,202) scale(1)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="s" x="470" y="260" text-anchor="middle">avalik pilv</text>
<text class="b" x="600" y="220" text-anchor="middle">Hübriidpilv</text>
<text class="s" x="600" y="238" text-anchor="middle">mõlemad koos</text>
<text class="s" x="600" y="254" text-anchor="middle">ühine haldus</text>
<line class="a d" x1="425" y1="230" x2="305" y2="230" marker-end="url(#lxa)"/>
</svg>
<figcaption>Joonis 2.4. Avalik, privaatne ja hübriidpilv (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 2.2. Pilve tüübid"
    | Tüüp | Kes kasutab | Plussid | Miinused | Näide |
    |---|---|---|---|---|
    | Avalik pilv | kõik kliendid jagavad pakkuja taristut | ostukulu pole, kiire, palju teenuseid | andmed teise ettevõtte käes, arve kasvab kasutusega | AWS, Azure, Google Cloud |
    | Privaatpilv | üks organisatsioon | täielik kontroll, andmed oma majas | riistvara ja inimesed on vaja ise, vähem teenuseid | riigipilv, OpenStack ettevõtte serveriruumis |
    | Hübriidpilv | serveriruum ja avalik pilv koos | kolida saab järk-järgult | keerulisem võrk ja haldus | andmebaas serveriruumis, veebileht pilves |
    | Multipilv | mitu avalikku pilve | iga töö jaoks parim teenus, ei sõltu ühest pakkujast | mitu konsooli, oskust ja arvet | rakendus AWS-is, Microsoft 365, BigQuery |
    | Suveräänne pilv | avalik sektor, pangad, tervishoid | andmed ja haldus ELis | vähem teenuseid, kallim | AWS European Sovereign Cloud |

Pakkujate selgitused: [AWS: pilve tüübid](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html), [Microsoft: hübriidpilv](https://azure.microsoft.com/resources/cloud-computing-dictionary/what-is-hybrid-cloud-computing), [Google: multipilv](https://cloud.google.com/learn/what-is-multicloud).

??? question "Olukord: uued serverid või pilv"
    Ettevõtte serverid on kümme aastat vanad ja muutuvad aeglaseks. Juhtkond arutab, kas osta uued serveririiulid või kolida pilve. Mis argumendid räägivad pilve poolt ja mis vastu?

    ??? success "Mõned argumendid"
        **Poolt:** suurt ostukulu ei ole, riistvara vahetamine on pakkuja mure, võimsust saab koormuse järgi muuta, uue teenuse saab käivitada päevadega.

        **Vastu:** igakuine arve kasvab koos kasutusega, kolimine võtab aega ja vajab uusi oskusi, andmed on teise ettevõtte andmekeskuses, mõne teenuse juurest on raske teise pakkuja juurde liikuda.

        Sageli on vastus hübriid: mis kõigub või vajab kiirust, läheb pilve, mis on stabiilne ja tundlik, jääb esialgu oma serverisse.

### Kogukulu

Pilve hinda võrreldakse sageli ainult serveri hinnaga, aga see on vaid osa kulust. **Kogukulu** (TCO, total cost of ownership) arvestab kõike, mis teenuse pidamiseks vaja: riistvara, elekter ja jahutus, litsentsid, hooldus, varundus, riistvara vahetus ja inimesed, kes seda haldavad. Pilves kaob suur osa riistvara kuludest, aga inimesi on endiselt vaja, sest pilve tuleb seadistada, jälgida ja kulu kontrollida.

Pilve arve kasvab tavaliselt viiel põhjusel:

- **liiga suured masinad**, sest „igaks juhuks“ valitakse suurem tüüp, kui vaja;
- **masinad töötavad öösel ja nädalavahetusel**, kuigi neid kasutatakse ainult tööajal;
- **keegi ei tea, mis kontol on**, sest ressurssidel pole silte ja omanikku;
- **andmete väljaviimine** internetti või teise regiooni maksab iga gigabaidi eest;
- **unustatud ressursid**: ketas, snapshot või koormusjaotur jääb pärast katset alles.

Abinõud on vastavalt õige suurus mõõdikute järgi, ajastatud seiskamine, sildid koos kuluhoiatusega, vahemälu kasutaja lähedal (CDN) ja koristus. Pideva koormuse eest saab pikema lubadusega maksta vähem (Savings Plans, osa 6).

Pilve kasutamisel tekib ka uusi probleeme. Iseteenindus tähendab, et töötajad saavad ise masinaid luua, ja kui keegi neid ei jälgi, tekivad unustatud ressursid ja ootamatud arved. Mida rohkem teenuseid, seda raskem on ülevaadet hoida ja seda suurem on rünnatav pind. Sellepärast on sildid, kuluhoiatused ja koristus kursusel igas praktikumis.

??? note "Tabel 2.3. Avalik pilv, oma privaatpilv ja hallatud privaatpilv"
    | | Avalik pilv | Oma privaatpilv | Hallatud privaatpilv |
    |---|---|---|---|
    | Kes omab riistvara | pakkuja, jagatud | sina | pakkuja, ainult sinule |
    | Alguskulu | puudub | suur: serverid, ruum, võrk | väike |
    | Igakuine kulu | kasutuse järgi, võib kõikuda | elekter, hooldus, inimesed | kindel kuutasu |
    | Skaleerimine | minutitega | aeglane ja kallis | pakkuja kaudu, päevadega |
    | Kontroll | väiksem | täielik | keskmine |
    | Sobib | kõikuv koormus, kiire algus | ranged nõuded, suur pidev koormus | tundlikud andmed ilma oma meeskonnata |
    | Näide | AWS, Azure, Google Cloud | OpenStack oma serveriruumis | riigipilv, Telia hallatud privaatpilv |

**Kokkuvõte.** Pilv ei ole alati odavam, aga see on paindlikum. Paljud ettevõtted kasutavad mõlemat korraga.

## 3. IaaS, PaaS ja SaaS


**Põhiidee.** Mida rohkem haldab pakkuja, seda vähem on sul tööd ja seda vähem saad ise valida.

Pilveteenused jagatakse kolme mudelisse selle järgi, kui suure osa haldab pakkuja. Joonisel 3.1 on lisaks serverita mudel, mida selgitab alaosa [Serverita](#serverita). **IaaS** annab virtuaalmasina, võrgu ja ketta, operatsioonisüsteemi ja rakenduse haldad ise. **PaaS** haldab ka operatsioonisüsteemi ja käituskeskkonda, sina annad ainult rakenduse koodi. **SaaS** on valmis rakendus, mida kasutad brauseris.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 312" role="img" aria-label="Kes haldab mida viies mudelis: oma serveriruum, IaaS, PaaS, serverita ja SaaS; serverita puhul haldad ainult koodi ja andmeid" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="b" x="239.0" y="22" text-anchor="middle">Oma serveriruum</text>
<text class="b" x="335.0" y="22" text-anchor="middle">IaaS</text>
<text class="b" x="431.0" y="22" text-anchor="middle">PaaS</text>
<text class="b" x="527.0" y="22" text-anchor="middle">Serverita</text>
<text class="b" x="623.0" y="22" text-anchor="middle">SaaS</text>
<text class="s" x="185" y="52" text-anchor="end">Rakendus, kood</text>
<rect class="hi" x="195" y="34" width="88" height="24" rx="6"/><text class="b" x="239.0" y="51.0" text-anchor="middle">sina</text>
<rect class="hi" x="291" y="34" width="88" height="24" rx="6"/><text class="b" x="335.0" y="51.0" text-anchor="middle">sina</text>
<rect class="hi" x="387" y="34" width="88" height="24" rx="6"/><text class="b" x="431.0" y="51.0" text-anchor="middle">sina</text>
<rect class="hi" x="483" y="34" width="88" height="24" rx="6"/><text class="b" x="527.0" y="51.0" text-anchor="middle">sina</text>
<rect class="ok" x="579" y="34" width="88" height="24" rx="6"/><text class="b" x="623.0" y="51.0" text-anchor="middle">pakkuja</text>
<text class="s" x="185" y="82" text-anchor="end">Andmed</text>
<rect class="hi" x="195" y="64" width="88" height="24" rx="6"/><text class="b" x="239.0" y="81.0" text-anchor="middle">sina</text>
<rect class="hi" x="291" y="64" width="88" height="24" rx="6"/><text class="b" x="335.0" y="81.0" text-anchor="middle">sina</text>
<rect class="hi" x="387" y="64" width="88" height="24" rx="6"/><text class="b" x="431.0" y="81.0" text-anchor="middle">sina</text>
<rect class="hi" x="483" y="64" width="88" height="24" rx="6"/><text class="b" x="527.0" y="81.0" text-anchor="middle">sina</text>
<rect class="ok" x="579" y="64" width="88" height="24" rx="6"/><text class="b" x="623.0" y="81.0" text-anchor="middle">pakkuja</text>
<text class="s" x="185" y="112" text-anchor="end">Masina suurus, skaleerimine</text>
<rect class="hi" x="195" y="94" width="88" height="24" rx="6"/><text class="b" x="239.0" y="111.0" text-anchor="middle">sina</text>
<rect class="hi" x="291" y="94" width="88" height="24" rx="6"/><text class="b" x="335.0" y="111.0" text-anchor="middle">sina</text>
<rect class="hi" x="387" y="94" width="88" height="24" rx="6"/><text class="b" x="431.0" y="111.0" text-anchor="middle">sina</text>
<rect class="ok" x="483" y="94" width="88" height="24" rx="6"/><text class="b" x="527.0" y="111.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="579" y="94" width="88" height="24" rx="6"/><text class="b" x="623.0" y="111.0" text-anchor="middle">pakkuja</text>
<text class="s" x="185" y="142" text-anchor="end">Käituskeskkond</text>
<rect class="hi" x="195" y="124" width="88" height="24" rx="6"/><text class="b" x="239.0" y="141.0" text-anchor="middle">sina</text>
<rect class="hi" x="291" y="124" width="88" height="24" rx="6"/><text class="b" x="335.0" y="141.0" text-anchor="middle">sina</text>
<rect class="ok" x="387" y="124" width="88" height="24" rx="6"/><text class="b" x="431.0" y="141.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="483" y="124" width="88" height="24" rx="6"/><text class="b" x="527.0" y="141.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="579" y="124" width="88" height="24" rx="6"/><text class="b" x="623.0" y="141.0" text-anchor="middle">pakkuja</text>
<text class="s" x="185" y="172" text-anchor="end">Operatsioonisüsteem</text>
<rect class="hi" x="195" y="154" width="88" height="24" rx="6"/><text class="b" x="239.0" y="171.0" text-anchor="middle">sina</text>
<rect class="hi" x="291" y="154" width="88" height="24" rx="6"/><text class="b" x="335.0" y="171.0" text-anchor="middle">sina</text>
<rect class="ok" x="387" y="154" width="88" height="24" rx="6"/><text class="b" x="431.0" y="171.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="483" y="154" width="88" height="24" rx="6"/><text class="b" x="527.0" y="171.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="579" y="154" width="88" height="24" rx="6"/><text class="b" x="623.0" y="171.0" text-anchor="middle">pakkuja</text>
<text class="s" x="185" y="202" text-anchor="end">Virtualiseerimine</text>
<rect class="hi" x="195" y="184" width="88" height="24" rx="6"/><text class="b" x="239.0" y="201.0" text-anchor="middle">sina</text>
<rect class="ok" x="291" y="184" width="88" height="24" rx="6"/><text class="b" x="335.0" y="201.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="387" y="184" width="88" height="24" rx="6"/><text class="b" x="431.0" y="201.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="483" y="184" width="88" height="24" rx="6"/><text class="b" x="527.0" y="201.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="579" y="184" width="88" height="24" rx="6"/><text class="b" x="623.0" y="201.0" text-anchor="middle">pakkuja</text>
<text class="s" x="185" y="232" text-anchor="end">Serverid ja salvestus</text>
<rect class="hi" x="195" y="214" width="88" height="24" rx="6"/><text class="b" x="239.0" y="231.0" text-anchor="middle">sina</text>
<rect class="ok" x="291" y="214" width="88" height="24" rx="6"/><text class="b" x="335.0" y="231.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="387" y="214" width="88" height="24" rx="6"/><text class="b" x="431.0" y="231.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="483" y="214" width="88" height="24" rx="6"/><text class="b" x="527.0" y="231.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="579" y="214" width="88" height="24" rx="6"/><text class="b" x="623.0" y="231.0" text-anchor="middle">pakkuja</text>
<text class="s" x="185" y="262" text-anchor="end">Võrk ja hoone</text>
<rect class="hi" x="195" y="244" width="88" height="24" rx="6"/><text class="b" x="239.0" y="261.0" text-anchor="middle">sina</text>
<rect class="ok" x="291" y="244" width="88" height="24" rx="6"/><text class="b" x="335.0" y="261.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="387" y="244" width="88" height="24" rx="6"/><text class="b" x="431.0" y="261.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="483" y="244" width="88" height="24" rx="6"/><text class="b" x="527.0" y="261.0" text-anchor="middle">pakkuja</text>
<rect class="ok" x="579" y="244" width="88" height="24" rx="6"/><text class="b" x="623.0" y="261.0" text-anchor="middle">pakkuja</text>
<text class="s" x="345" y="300" text-anchor="middle">Serverita erineb PaaS-ist selle poolest, et masina suurust ja arvu ei vali sa üldse.</text>
</svg>
<figcaption>Joonis 3.1. Mida haldad ise ja mida pakkuja eri mudelites (Talvik, 2026).</figcaption>
</figure>

Sama asja saab vaadata ka teistpidi: kes teenust kasutab. Püramiidi tipus on valmis rakendused, mida kasutab iga töötaja. All on taristu, millega töötab süsteemiadministraator.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 305" role="img" aria-label="Püramiid: all IaaS masinad, võrk ja kettad süsteemiadministraatorile, keskel PaaS platvorm arendajale, üleval SaaS valmis rakendus kasutajale, igaühe juures näited" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<polygon points="345,15 465,95 225,95" fill="#2e7d32" fill-opacity=".18" stroke="#2e7d32"/>
<polygon points="225,99 465,99 545,175 145,175" fill="var(--md-primary-fg-color)" fill-opacity=".14" stroke="var(--md-primary-fg-color)"/>
<polygon points="145,179 545,179 625,255 65,255" fill="var(--md-default-fg-color)" fill-opacity=".07" stroke="var(--md-default-fg-color--light)"/>
<text class="t" x="345" y="62" text-anchor="middle">SaaS</text>
<text class="s" x="345" y="80" text-anchor="middle">valmis rakendus</text>
<text class="t" x="345" y="133" text-anchor="middle">PaaS</text>
<text class="s" x="345" y="151" text-anchor="middle">platvorm sinu koodile</text>
<text class="t" x="345" y="213" text-anchor="middle">IaaS</text>
<text class="s" x="345" y="231" text-anchor="middle">masinad, võrk ja kettad</text>
<g transform="translate(60,20) scale(0.9)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="11" width="28" height="19" rx="2"/><path d="M6 13 l14 10 l14-10"/></g>
<text class="s" x="78" y="72" text-anchor="middle">Microsoft 365, Gmail</text>
<text class="s" x="78" y="88" text-anchor="middle">Stuudium, Zoom</text>
<g transform="translate(60,100) scale(0.9)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 12 l-8 8 l8 8 M26 12 l8 8 l-8 8 M22 9 l-4 22"/></g>
<text class="s" x="78" y="152" text-anchor="middle">App Service, Heroku</text>
<g transform="translate(60,262) scale(0.9)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="24" height="8" rx="1"/><rect x="8" y="16" width="24" height="8" rx="1"/><rect x="8" y="26" width="24" height="8" rx="1"/><path d="M12 10 h2 M12 20 h2 M12 30 h2"/></g>
<text class="s" x="120" y="285" text-anchor="start">EC2, Azure VM, Compute Engine</text>
<g transform="translate(510,35) scale(0.9)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="4"/><circle cx="28" cy="13" r="4"/><circle cx="20" cy="11" r="4.5"/><path d="M4 32 c0-8 16-8 16 0 M20 32 c0-8 16-8 16 0 M11 30 c0-9 18-9 18 0"/></g>
<text class="s" x="560" y="62" text-anchor="start">kasutaja</text>
<g transform="translate(560,115) scale(0.9)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="12" r="6"/><path d="M8 34 c0-12 24-12 24 0"/></g>
<text class="s" x="560" y="168" text-anchor="start">arendaja</text>
<g transform="translate(560,195) scale(0.9)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="12" r="6"/><path d="M8 34 c0-12 24-12 24 0"/></g>
<text class="s" x="680" y="250" text-anchor="end">süsteemi-</text>
<text class="s" x="680" y="266" text-anchor="end">administraator</text>
</svg>
<figcaption>Joonis 3.2. Teenusemudelid püramiidina (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 3.1. Igapäevased näited"
    | Mida kasutad | Mudel | Näited | Mida sina ei pea tegema |
    |---|---|---|---|
    | E-post ja kontoritarkvara | SaaS | Gmail, Microsoft 365, Outlook | e-posti serverit paigaldama ja uuendama |
    | Koolisüsteem | SaaS | Stuudium, eKool, Moodle teenusena | serverit ega andmebaasi haldama |
    | Failide hoidmine ja jagamine | SaaS | Google Drive, OneDrive, Dropbox, iCloud | failiserverit ja varukoopiaid haldama |
    | Videokõne | SaaS | Teams, Zoom, Google Meet | kõneserverit üleval hoidma |
    | Oma veebirakendus ilma serverita | PaaS | Azure App Service, Heroku, Google App Engine | operatsioonisüsteemi paikama |
    | Oma server pilves | IaaS | AWS EC2, Azure VM, Google Compute Engine | riistvara ostma ja vahetama |

Mida rohkem haldab pakkuja, seda vähem on sul tööd ja seda vähem saad ise valida. IaaS-masinasse paigaldad ise uuendused ja tulemüüri, PaaS-is seda teha ei saa ega pea. Rusikareegel on lihtne: mida saad ise juhtida, selle eest vastutad ise. Turvavigade eest vastutavad pakkuja ja klient koos: AWS kaitseb andmekeskust ja riistvara, klient oma andmeid, õigusi ja masinate seadistust ([jagatud vastutuse mudel](https://aws.amazon.com/compliance/shared-responsibility-model/)). Joonisel 3.3 on see jaotus lahti kirjutatud.

Enamik ettevõtteid kasutab kõiki kolme korraga: e-post ja dokumendid on SaaS-is, oma rakendus PaaS-is ja erinõuetega süsteemid virtuaalmasinates. Mida rohkem mudel peidab, seda kiiremini saab alustada ja seda vähem saab ise muuta. Selgitus koos joonisega: [Microsoft: IaaS, PaaS ja SaaS](https://azure.microsoft.com/resources/cloud-computing-dictionary/types-of-cloud-computing), [Google Cloud: PaaS, IaaS ja SaaS](https://cloud.google.com/learn/paas-vs-iaas-vs-saas).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 265" role="img" aria-label="Jagatud vastutus: klient vastutab andmete, kasutajate, operatsioonisüsteemi ja tulemüüri eest; pakkuja andmekeskuse, riistvara, hüperviisori ja regioonide eest" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect x="10" y="10" width="670" height="105" rx="10" fill="var(--md-primary-fg-color)" fill-opacity=".1" stroke="var(--md-primary-fg-color)"/>
<g transform="translate(25,30) scale(1.2)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="12" r="6"/><path d="M8 34 c0-12 24-12 24 0"/></g>
<text class="b" x="55" y="100" text-anchor="middle">Klient</text>
<text class="t" x="400" y="30" text-anchor="middle">Turve pilve SEES</text>
<rect class="hi" x="110" y="42" width="275" height="28" rx="6"/><text class="b" x="247.5" y="61.0" text-anchor="middle">Andmed ja krüpteerimine</text>
<rect class="hi" x="395" y="42" width="275" height="28" rx="6"/><text class="b" x="532.5" y="61.0" text-anchor="middle">Kasutajad ja õigused (IAM)</text>
<rect class="hi" x="110" y="76" width="275" height="28" rx="6"/><text class="b" x="247.5" y="95.0" text-anchor="middle">Operatsioonisüsteem ja paigad</text>
<rect class="hi" x="395" y="76" width="275" height="28" rx="6"/><text class="b" x="532.5" y="95.0" text-anchor="middle">Tulemüüri reeglid</text>
<rect x="10" y="125" width="670" height="105" rx="10" fill="#2e7d32" fill-opacity=".1" stroke="#2e7d32"/>
<g transform="translate(25,145) scale(1.2)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="b" x="55" y="215" text-anchor="middle">Pakkuja</text>
<text class="t" x="400" y="145" text-anchor="middle">Pilve enda turve</text>
<rect class="ok" x="110" y="157" width="275" height="28" rx="6"/><text class="b" x="247.5" y="176.0" text-anchor="middle">Andmekeskuse uksed ja valve</text>
<rect class="ok" x="395" y="157" width="275" height="28" rx="6"/><text class="b" x="532.5" y="176.0" text-anchor="middle">Serverid, kettad, võrk</text>
<rect class="ok" x="110" y="191" width="275" height="28" rx="6"/><text class="b" x="247.5" y="210.0" text-anchor="middle">Hüperviisor ja virtualiseerimine</text>
<rect class="ok" x="395" y="191" width="275" height="28" rx="6"/><text class="b" x="532.5" y="210.0" text-anchor="middle">Regioonid ja tsoonid</text>
<text class="s" x="345" y="255" text-anchor="middle">Kõige sagedasem viga on kliendi poolel: avalik S3 ämber, nõrk parool, lahtine port.</text>
</svg>
<figcaption>Joonis 3.3. Jagatud vastutus (Talvik, 2026).</figcaption>
</figure>

??? question "Kontrolli ennast: kes vastutab?"
    1. Ettevõtte S3 ämber oli kogemata avalik ja kliendiandmed lekkisid.
    2. Stockholmi andmekeskuses põles toiteplokk ja masin taaskäivitus teises serveris.
    3. EC2 masinas oli kaks aastat paikamata operatsioonisüsteem ja see murti sisse.
    4. Microsoft 365 postkastid ei töötanud kolm tundi.

    ??? success "Vastus"
        1. Klient: ämbri ligipääsu seadistab klient.
        2. Pakkuja: riistvara ja andmekeskus on pakkuja vastutus.
        3. Klient: IaaS-is paikab operatsioonisüsteemi klient.
        4. Pakkuja: SaaS-teenuse töö on pakkuja vastutus, klient saab SLA järgi hüvitist.

??? note "Tabel 3.2. Sama mudel kolme pakkuja juures"
    | Mudel | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | IaaS: virtuaalmasin | EC2 | Virtual Machines | Compute Engine |
    | PaaS: rakendus ilma masina halduseta | Elastic Beanstalk | App Service | App Engine |
    | Serverita: funktsioon | Lambda | Functions | Cloud Run functions |
    | SaaS | Amazon WorkMail, vähe teenuseid | Microsoft 365 | Google Workspace |

PaaS teeb rohkem kui annab masina. Kui külastajaid tuleb juurde, lisab platvorm ise masinaid ja võtab need hiljem ära. Andmebaasi, vahemälu või e-posti saad teenusena, mida ei pea ise paigaldama ega uuendama. Selle eest pead rakenduse platvormi reeglitega sobitama: näiteks üleslaaditud faile ei hoita veebiserveri kettal, vaid eraldi salvestusteenuses, sest masin võib iga hetk kaduda.

Pilve teenuse kättesaadavust lubab pakkuja **SLA**-s (Service Level Agreement): näiteks 99,99% ajast kuus. Kui pakkuja lubadust ei täida, saab klient osa raha tagasi krediidina. SLA ei hoia katkestust ära, see ainult ütleb, mis siis saab ([EC2 SLA](https://aws.amazon.com/compute/sla/)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 235" role="img" aria-label="SLA protsent ja lubatud katkestus kuus: 99 protsenti 7 tundi 18 minutit, 99,9 protsenti 43 minutit, 99,95 protsenti 22 minutit, 99,99 protsenti 4 minutit" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="345" y="22" text-anchor="middle">Kui kaua võib teenus kuus maas olla</text>
<text class="b" x="90" y="62" text-anchor="end">99%</text>
<rect x="105" y="44" width="480" height="26" rx="4" fill="#c62828" fill-opacity=".5"/>
<text class="s" x="595.0" y="62" text-anchor="start">7 h 18 min</text>
<text class="b" x="90" y="104" text-anchor="end">99,9%</text>
<rect x="105" y="86" width="47" height="26" rx="4" fill="#c62828" fill-opacity=".5"/>
<text class="s" x="162.12328767123287" y="104" text-anchor="start">43 min</text>
<text class="b" x="90" y="146" text-anchor="end">99,95%</text>
<rect x="105" y="128" width="24" height="26" rx="4" fill="#c62828" fill-opacity=".5"/>
<text class="s" x="139.1095890410959" y="146" text-anchor="start">22 min</text>
<text class="b" x="90" y="188" text-anchor="end">99,99%</text>
<rect x="105" y="170" width="5" height="26" rx="4" fill="#c62828" fill-opacity=".5"/>
<text class="s" x="119.82191780821918" y="188" text-anchor="start">4 min</text>
<text class="s" x="345" y="225" text-anchor="middle">EC2 SLA ühe tsooni masinale on 99,5%, mitme tsooni rakendusele 99,99%.</text>
</svg>
<figcaption>Joonis 3.4. Mida SLA protsent tähendab (Talvik, 2026).</figcaption>
</figure>

??? question "Kontrolli ennast"
    Kumb mudel sobib, kui tahad paigaldada veebiserverisse oma tulemüüri reeglid ja kindla nginx'i versiooni: IaaS või PaaS?

    ??? success "Vastus"
        IaaS. PaaS-is haldab operatsioonisüsteemi ja veebiserverit pakkuja ning neid ise seadistada ei saa.

### Serverita

**Serverita** (serverless) ei tähenda, et servereid pole. Serverid on olemas, aga sina neid ei näe, ei vali nende suurust ega maksa nende tööaja eest. Maksad ainult tehtud töö eest: päringute, millisekundite ja salvestatud gigabaitide järgi. Kui keegi rakendust ei kasuta, on kulu null ([AWS: serverless](https://aws.amazon.com/serverless/)).

Kõige tuntum serverita teenus on **funktsioon**: väike kood, mis käivitub sündmuse peale, teeb oma töö ära ja lõpetab. AWS-is on see **Lambda**, Azure'is **Functions**, Google Cloudis **Cloud Run functions** ([Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html), [Azure Functions](https://learn.microsoft.com/azure/azure-functions/functions-overview), [Cloud Run functions](https://cloud.google.com/functions/docs/concepts/overview)). Sündmus võib olla HTTP-päring, uus fail ämbris, sõnum järjekorras või kellaaeg.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 190" role="img" aria-label="EC2 masin töötab ja maksab terve päeva, Lambda funktsioon töötab ja maksab ainult päringute ajal" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="345" y="22" text-anchor="middle">Masin töötab terve päeva või kood ainult päringu ajal</text>
<text class="b" x="20" y="60" text-anchor="start">EC2</text>
<rect class="hi" x="110" y="45" width="560" height="22" rx="4"/>
<text class="s" x="390" y="61" text-anchor="middle">maksad iga tunni eest, ka siis, kui päringuid pole</text>
<text class="b" x="20" y="110" text-anchor="start">Lambda</text>
<rect class="ok" x="130" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="180" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="195" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="300" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="470" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="480" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="490" y="95" width="8" height="22" rx="2"/>
<rect class="ok" x="600" y="95" width="8" height="22" rx="2"/>
<text class="s" x="390" y="140" text-anchor="middle">maksad ainult nende millisekundite eest, kui kood töötab</text>
<line class="a" x1="110" y1="160" x2="670" y2="160"/>
<text class="s" x="110" y="178" text-anchor="start">00:00</text>
<text class="s" x="390" y="178" text-anchor="middle">12:00</text>
<text class="s" x="670" y="178" text-anchor="end">24:00</text>
</svg>
<figcaption>Joonis 3.5. Masin ja funktsioon ühe päeva jooksul (Talvik, 2026).</figcaption>
</figure>

Serverita on ka teised teenused, mille suurust sa ei vali: objektisalvestus S3, andmebaas DynamoDB, järjekord SQS ja API Gateway. Neist saab kokku panna terve rakenduse, kus ühtegi masinat pole.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 290" role="img" aria-label="Serverita veebirakendus: leht S3-st, päringud API Gateway kaudu Lambdasse, andmed DynamoDB-s, aeglane töö SQS-i kaudu teise Lambdasse" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="70" width="110" height="50" rx="6"/><text class="b" x="65.0" y="100.0" text-anchor="middle">Brauser</text>
<line class="a" x1="120" y1="95" x2="158" y2="60" marker-end="url(#lxa)"/>
<line class="a" x1="120" y1="95" x2="158" y2="135" marker-end="url(#lxa)"/>
<rect class="ok" x="160" y="30" width="150" height="50" rx="6"/><text class="b" x="235.0" y="52.0" text-anchor="middle">S3</text><text class="s" x="235.0" y="68.0" text-anchor="middle">HTML, CSS, pildid</text>
<rect class="ok" x="160" y="110" width="150" height="50" rx="6"/><text class="b" x="235.0" y="132.0" text-anchor="middle">API Gateway</text><text class="s" x="235.0" y="148.0" text-anchor="middle">aadress, võtmed</text>
<line class="a" x1="310" y1="135" x2="348" y2="135" marker-end="url(#lxa)"/>
<rect class="hi" x="350" y="110" width="140" height="50" rx="6"/><text class="b" x="420.0" y="132.0" text-anchor="middle">Lambda</text><text class="s" x="420.0" y="148.0" text-anchor="middle">sinu kood</text>
<line class="a" x1="490" y1="135" x2="528" y2="135" marker-end="url(#lxa)"/>
<rect class="ok" x="530" y="110" width="150" height="50" rx="6"/><text class="b" x="605.0" y="132.0" text-anchor="middle">DynamoDB</text><text class="s" x="605.0" y="148.0" text-anchor="middle">andmed</text>
<rect class="ok" x="350" y="200" width="140" height="46" rx="6"/><text class="b" x="420.0" y="220.0" text-anchor="middle">SQS</text><text class="s" x="420.0" y="236.0" text-anchor="middle">järjekord</text>
<line class="a" x1="420" y1="160" x2="420" y2="198" marker-end="url(#lxa)"/>
<rect class="hi" x="530" y="200" width="150" height="46" rx="6"/><text class="b" x="605.0" y="220.0" text-anchor="middle">Lambda</text><text class="s" x="605.0" y="236.0" text-anchor="middle">saadab kirja</text>
<line class="a" x1="490" y1="223" x2="528" y2="223" marker-end="url(#lxa)"/>
<text class="s" x="345" y="278" text-anchor="middle">Ühtegi masinat pole: iga ploki eest maksad päringute ja andmete järgi.</text>
</svg>
<figcaption>Joonis 3.6. Serverita veebirakendus (Talvik, 2026).</figcaption>
</figure>

Teine tüüpiline kasutus on töö, mis tuleb teha siis, kui midagi juhtub. Süsteemiadministraatori jaoks on see sageli väike automaatika: pisipildid, logide teisaldamine, masinate peatamine õhtul, teavitus, kui keegi muudab turvagruppi.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 150" role="img" aria-label="Pildi üleslaadimine S3-sse käivitab Lambda funktsiooni, mis teeb pisipildi teise kausta" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="50" width="130" height="56" rx="6"/><text class="b" x="75.0" y="75.0" text-anchor="middle">Kasutaja</text><text class="s" x="75.0" y="91.0" text-anchor="middle">laadib pildi</text>
<line class="a" x1="140" y1="78" x2="178" y2="78" marker-end="url(#lxa)"/>
<rect class="ok" x="180" y="50" width="140" height="56" rx="6"/><text class="b" x="250.0" y="75.0" text-anchor="middle">S3 ämber</text><text class="s" x="250.0" y="91.0" text-anchor="middle">originaalid/</text>
<line class="a" x1="320" y1="78" x2="368" y2="78" marker-end="url(#lxa)"/>
<rect class="hi" x="370" y="50" width="140" height="56" rx="6"/><text class="b" x="440.0" y="75.0" text-anchor="middle">Lambda</text><text class="s" x="440.0" y="91.0" text-anchor="middle">teeb pisipildi</text>
<line class="a" x1="510" y1="78" x2="548" y2="78" marker-end="url(#lxa)"/>
<rect class="ok" x="550" y="50" width="130" height="56" rx="6"/><text class="b" x="615.0" y="75.0" text-anchor="middle">S3 ämber</text><text class="s" x="615.0" y="91.0" text-anchor="middle">pisipildid/</text>
<text class="s" x="345" y="140" text-anchor="middle">Üleslaadimine on sündmus, mis käivitab funktsiooni. Kui pilte pole, ei tööta midagi.</text>
</svg>
<figcaption>Joonis 3.7. Sündmus käivitab funktsiooni (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 3.3. Masin, konteiner ja funktsioon"
    | | EC2 masin | Konteiner (ECS Fargate) | Funktsioon (Lambda) |
    |---|---|---|---|
    | Mida annad | masina ja operatsioonisüsteemi | konteineri image'i | koodi |
    | Kes paikab operatsioonisüsteemi | sina | AWS | AWS |
    | Kaua võib töötada | lõputult | lõputult | kuni 15 minutit ühe käivituse kohta |
    | Kui päringuid pole | maksab edasi | maksab, kui konteiner töötab | ei maksa |
    | Järsk koormus | lisa masinaid (Auto Scaling) | lisa konteinereid | AWS käivitab ise rohkem koopiaid |
    | Esimese päringu viivitus | ei ole | ei ole | külmkäivitus, kuni sekund |
    | Sobib | vana tarkvara, pidev koormus, erinõuded | veebirakendus, API | sündmused, automaatika, kõikuv koormus |
    | Azure | Virtual Machines | Container Apps | Functions |
    | Google Cloud | Compute Engine | Cloud Run | Cloud Run functions |

**Külmkäivitus** (cold start) tähendab, et kui funktsiooni pole mõnda aega kasutatud, peab pakkuja selle enne esimest päringut käivitama ja see võtab kuni sekundi. Lambda piirangud, näiteks 15 minutit ja mälu, on kirjas [Lambda kvootides](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html). Pikk arvutus, pidevalt koormatud teenus või tarkvara, mis vajab kindlat operatsioonisüsteemi, sobivad paremini masinasse või konteinerisse.

??? question "Olukord: kolm ülesannet"
    Milline variant sobib igale ülesandele: masin, konteiner või funktsioon?

    1. Igal öösel kell 2 tuleb kustutada S3-st üle 30 päeva vanad logid.
    2. Ettevõtte raamatupidamistarkvara, mis töötab ainult Windows Serveris.
    3. Kooli veebipood, mida kasutatakse ainult septembris.

    ??? success "Vastus"
        1. Sobib funktsioon. Töö kestab sekundeid, ülejäänud aja ei maksa midagi. Lihtsamal juhul teeb sama S3 elutsükli reegel ilma koodita.
        2. Sobib masin, sest tarkvara vajab kindlat operatsioonisüsteemi.
        3. Sobib funktsioon või konteiner. Kümme kuud aastas on koormus peaaegu null ja serverita lahendus ei maksa siis peaaegu midagi.

??? question "Kontrolli ennast: milline mudel?"
    1. Kool tahab õppeinfosüsteemi, mille eest ainult maksab.
    2. Arendaja laeb üles rakenduse koodi ega taha operatsioonisüsteemi paigata.
    3. Vana tarkvara vajab kindlat Linuxi versiooni.
    4. Andmete arvutus kestab kaks tundi. Kas Lambda sobib?

    ??? success "Vastus"
        1. SaaS, sest see on valmis rakendus brauseris.
        2. PaaS, sest operatsioonisüsteemi ja käituskeskkonda haldab pakkuja.
        3. IaaS, sest operatsioonisüsteemi ja selle versiooni valid ise.
        4. Ei sobi, sest Lambda käivitus kestab kuni 15 minutit. Pikk arvutus käib masinas või konteineris.

**Kokkuvõte.** Mida saad ise juhtida, selle eest vastutad ise.

## 4. Kolm suurt pakkujat


**Põhiidee.** Kolmel suurel pakkujal on samad põhiteenused eri nimedega ja igaühel oma tugevus.

Pakkujate ajalugu näitab joonis 1.3. **Amazon Web Services** alustas 2006. aastal salvestusteenusega S3 ja virtuaalmasinatega EC2 ning on kõige vanem ja suurim pakkuja. **Microsoft Azure** tuli turule 2010. aastal ja on tugev ettevõtetes, mis kasutavad juba Windowsi serverit, Active Directoryt ja Microsoft 365. **Google Cloud** alustas 2008. aastal rakenduste platvormiga App Engine ning on tuntud andmeanalüüsi, masinõppe ja Kubernetese poolest, sest Kubernetes sündis Google'is.

Amazon kasvas raamatupoest kõike müüvaks e-poeks ja ehitas selleks kümnetest tuhandetest serveritest koosneva taristu. Selle haldamiseks tuli serverite loomine ja hooldus standardiseerida ning automatiseerida. Sama süsteemi hakkas Amazon müüma ka teistele: arendaja ei pea enam ostma servereid suurima koormuse jaoks, vaid võtab neid juurde siis, kui külastajaid on palju.

Kolmel suurel on üle poole maailma pilvetaristu turust ([Synergy Research Group](https://www.srgresearch.com/)). Iga pakkuja kirjeldab oma teenuseid ise: [AWS-i tooted](https://aws.amazon.com/products/), [Azure'i tooted](https://azure.microsoft.com/products/), [Google Cloudi tooted](https://cloud.google.com/products). Teenuste vastavus kolmes pilves on lehel [Kolm pilve kõrvuti](../kolm-pilve.md). Põhiteenused on kõigil sarnased: virtuaalmasin, objektisalvestus, andmebaas, võrk ja õigused. Erinevad nimed, hinnad, liidesed ja mõned eriteenused.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 220" role="img" aria-label="Kolm suurt pakkujat: AWS vanim ja suurim, Azure Windowsi ja Microsoft 365 ettevõtetele, Google Cloud andmeanalüüs ja Kubernetes" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect x="10" y="10" width="215" height="200" rx="12" fill="#2e7d32" fill-opacity=".08" stroke="#2e7d32"/>
<g transform="translate(95,20) scale(1.15)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="t" x="117" y="88" text-anchor="middle">AWS</text>
<text class="s" x="117" y="115" text-anchor="middle">vanim ja suurim</text>
<text class="s" x="117" y="135" text-anchor="middle">kõige rohkem teenuseid</text>
<text class="s" x="117" y="155" text-anchor="middle">Free plan ilma kaardita</text>
<text class="c" x="117" y="192" text-anchor="middle">EC2, S3, Lambda</text>
<rect x="238" y="10" width="215" height="200" rx="12" fill="var(--md-primary-fg-color)" fill-opacity=".08" stroke="var(--md-primary-fg-color)"/>
<g transform="translate(323,20) scale(1.15)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="t" x="345" y="88" text-anchor="middle">Microsoft Azure</text>
<text class="s" x="345" y="115" text-anchor="middle">Windows, AD, Microsoft 365</text>
<text class="s" x="345" y="135" text-anchor="middle">hübriidpilv, Intune</text>
<text class="s" x="345" y="155" text-anchor="middle">ettevõtete esimene valik</text>
<text class="c" x="345" y="192" text-anchor="middle">VM, Blob, Entra ID</text>
<rect x="466" y="10" width="215" height="200" rx="12" fill="#c62828" fill-opacity=".08" stroke="#c62828"/>
<g transform="translate(551,20) scale(1.15)" stroke="#c62828" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="t" x="573" y="88" text-anchor="middle">Google Cloud</text>
<text class="s" x="573" y="115" text-anchor="middle">andmeanalüüs ja tehisaru</text>
<text class="s" x="573" y="135" text-anchor="middle">Kubernetes sündis siin</text>
<text class="s" x="573" y="155" text-anchor="middle">globaalne võrk</text>
<text class="c" x="573" y="192" text-anchor="middle">BigQuery, GKE, Cloud Run</text>
</svg>
<figcaption>Joonis 4.1. Kolm pakkujat lühidalt (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 4.1. Põhiteenuste nimed"
    | Teenus | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Virtuaalmasin | EC2 | Virtual Machines | Compute Engine |
    | Objektisalvestus | S3 | Blob Storage | Cloud Storage |
    | Relatsiooniline andmebaas | RDS | Azure SQL Database | Cloud SQL |
    | Virtuaalne võrk | VPC | Virtual Network | VPC |
    | Õigused | IAM | Microsoft Entra ID ja RBAC | IAM |
    | Käsurida | `aws` | `az` | `gcloud` |
    | Brauseri terminal | CloudShell | Cloud Shell | Cloud Shell |

AWS-il on üle kahesaja teenuse ja kõiki ei tunne keegi. Alustamiseks piisab neljast. **EC2** annab virtuaalmasinad, kuhu saad käsurealt sisse ja kus teed, mida tahad. **S3** hoiab faile ja jagab neid veebi kaudu. **RDS** annab valmis andmebaasiserveri: käsurida sinna ei saa, aga uuendused ja varundused teeb AWS. **IAM** määrab, kes mida kontol teha tohib, näiteks raamatupidaja võib arveid vaadata, aga mitte masinaid kustutada.

Selle kursuse praktikumid on AWS-is, sest seal saab uue konto ilma krediitkaardita. Azure'it vaatad lähemalt K4-s, Google Cloudi lehel [Kolm pilve kõrvuti](../kolm-pilve.md), ning nende teenustega kirjeldad sama arhitektuuri.

**Kokkuvõte.** Pakkuja valik sõltub vähem tehnikast ja rohkem sellest, mis ettevõttes juba olemas on.

## 5. Regioon ja käideldavustsoon


**Põhiidee.** Regioon on linn või piirkond, käideldavustsoon on eraldi andmekeskus selle sees.

Pilve taga on andmekeskused kindlates kohtades. **Regioon** on geograafiline piirkond, kus pakkujal on mitu andmekeskust, näiteks AWS-i `eu-north-1` Stockholmis. Iga regioon on eraldi: Stockholmis loodud masinat Frankfurdi regioonis ei näe. **Käideldavustsoon** (Availability Zone, AZ) on regiooni sees üks või mitu andmekeskust, millel on oma vool, jahutus ja võrk.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 236" role="img" aria-label="Regioonis eu-north-1 on kolm käideldavustsooni, igas võib töötada oma masin" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="670" height="190" rx="10"/>
<text class="t" x="30" y="34" text-anchor="start">Regioon eu-north-1 · Stockholm</text>
<rect class="hi" x="30" y="50" width="200" height="130" rx="6"/><text class="b" x="130.0" y="120.0" text-anchor="middle"></text>
<text class="b" x="130" y="74" text-anchor="middle">AZ eu-north-1a</text>
<text class="s" x="130" y="96" text-anchor="middle">eraldi andmekeskus,</text>
<text class="s" x="130" y="114" text-anchor="middle">oma vool ja võrk</text>
<rect class="ok" x="60" y="128" width="140" height="36" rx="6"/><text class="b" x="130.0" y="151.0" text-anchor="middle">EC2 masin</text>
<rect class="hi" x="245" y="50" width="200" height="130" rx="6"/><text class="b" x="345.0" y="120.0" text-anchor="middle"></text>
<text class="b" x="345" y="74" text-anchor="middle">AZ eu-north-1b</text>
<text class="s" x="345" y="96" text-anchor="middle">eraldi andmekeskus,</text>
<text class="s" x="345" y="114" text-anchor="middle">oma vool ja võrk</text>
<rect class="ok" x="275" y="128" width="140" height="36" rx="6"/><text class="b" x="345.0" y="151.0" text-anchor="middle">EC2 masin</text>
<rect class="hi" x="460" y="50" width="200" height="130" rx="6"/><text class="b" x="560.0" y="120.0" text-anchor="middle"></text>
<text class="b" x="560" y="74" text-anchor="middle">AZ eu-north-1c</text>
<text class="s" x="560" y="96" text-anchor="middle">eraldi andmekeskus,</text>
<text class="s" x="560" y="114" text-anchor="middle">oma vool ja võrk</text>
<rect class="ok" x="490" y="128" width="140" height="36" rx="6"/><text class="b" x="560.0" y="151.0" text-anchor="middle">EC2 masin</text>
<text class="s" x="345" y="222" text-anchor="middle">Tsoonid on omavahel kiire võrguga ühendatud. Rike ühes tsoonis ei peata teisi.</text>
</svg>
<figcaption>Joonis 5.1. Regioon ja selle käideldavustsoonid (Talvik, 2026).</figcaption>
</figure>


Kui masinad on kahes tsoonis, töötab teenus edasi ka siis, kui ühes andmekeskuses kaob vool. Ka suurtel pakkujatel on olnud mitmetunniseid katkestusi, mis on peatanud terve regiooni teenused. Seepärast hoitakse olulisi süsteeme mitmes tsoonis ja kõige olulisemaid mitmes regioonis. Regiooni valid nelja küsimuse järgi: kui kaugel on kasutajad, kus tohivad andmed seaduse järgi asuda, kas vajalik teenus on seal olemas ja mis on hind. Eestis ühelgi kolmest suurest regiooni ei ole. Lähimad on Stockholm (AWS `eu-north-1`, Azure Sweden Central) ja Soome (Google `europe-north1`). Dokumentatsioon: [AWS-i regioonid ja tsoonid](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html).

### Mitu regiooni

Suured ettevõtted kasutavad korraga mitut regiooni. Põhjusi on kolm:

- **Rike.** Kui terves regioonis on katkestus, töötab rakendus edasi teises regioonis, näiteks Euroopa asemel USA-s.
- **Kasutajate lähedus.** Ameerika kasutaja saab vastuse kiiremini USA regioonist kui Stockholmist.
- **Hind.** Sama masin maksab regiooniti erinevalt. USA regioonid on tavaliselt odavamad kui Euroopa omad, mõni Aasia regioon on kallim ([EC2 hinnad regiooniti](https://aws.amazon.com/ec2/pricing/on-demand/)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 280" role="img" aria-label="Rakendus kahes regioonis: Stockholmis põhikoht kahes tsoonis, Virginias koopia; DNS suunab kasutajad lähimasse või töötavasse regiooni" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="20" width="300" height="150" rx="10"/>
<text class="b" x="160" y="42" text-anchor="middle">Regioon eu-north-1 · Stockholm</text>
<rect class="ok" x="30" y="60" width="125" height="50" rx="6"/><text class="b" x="92.5" y="82.0" text-anchor="middle">Tsoon a</text><text class="s" x="92.5" y="98.0" text-anchor="middle">veeb-1</text>
<rect class="ok" x="165" y="60" width="125" height="50" rx="6"/><text class="b" x="227.5" y="82.0" text-anchor="middle">Tsoon b</text><text class="s" x="227.5" y="98.0" text-anchor="middle">veeb-2</text>
<text class="s" x="160" y="140" text-anchor="middle">põhikoht, kasutajad Euroopas</text>
<rect class="box" x="380" y="20" width="300" height="150" rx="10"/>
<text class="b" x="530" y="42" text-anchor="middle">Regioon us-east-1 · Virginia</text>
<rect class="hi" x="400" y="60" width="125" height="50" rx="6"/><text class="b" x="462.5" y="82.0" text-anchor="middle">Tsoon a</text><text class="s" x="462.5" y="98.0" text-anchor="middle">koopia</text>
<rect class="hi" x="535" y="60" width="125" height="50" rx="6"/><text class="b" x="597.5" y="82.0" text-anchor="middle">Tsoon b</text><text class="s" x="597.5" y="98.0" text-anchor="middle">koopia</text>
<text class="s" x="530" y="140" text-anchor="middle">varu, kasutajad Ameerikas</text>
<line class="a d" x1="310" y1="85" x2="378" y2="85" marker-end="url(#lxa)"/>
<text class="s" x="345" y="75" text-anchor="middle">andmed</text>
<rect class="box" x="220" y="195" width="250" height="46" rx="6"/><text class="b" x="345.0" y="215.0" text-anchor="middle">DNS: üks nimi</text><text class="s" x="345.0" y="231.0" text-anchor="middle">suunab lähimasse või töötavasse</text>
<line class="a" x1="300" y1="195" x2="160" y2="172" marker-end="url(#lxa)"/>
<line class="a" x1="390" y1="195" x2="530" y2="172" marker-end="url(#lxa)"/>
<text class="s" x="345" y="268" text-anchor="middle">Kui terve Euroopa regioon on maas, suunab DNS kasutajad teise regiooni.</text>
</svg>
<figcaption>Joonis 5.2. Rakendus mitmes regioonis (Talvik, 2026).</figcaption>
</figure>


Mitme regiooniga rakendus on keerulisem ja kallim: andmed tuleb hoida mõlemas kohas ja regioonide vaheline andmeliiklus maksab. Andmete asukoha nõuded kehtivad ka siis: isikuandmeid ei tohi ilma lisatagatisteta EList välja viia (osa 11). Sageli piisab kahest regioonist ELi sees, näiteks Stockholm ja Frankfurt. AWS-i taastestrateegiad on kirjas [taaste juhendis](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html), regioonide kaart [AWS-i lehel](https://aws.amazon.com/about-aws/global-infrastructure/regions_az/). Mitme regiooni taastet teed K6-s.

??? question "Kontrolli ennast: üks või mitu regiooni?"
    1. Eesti e-pood, kõik kliendid Eestis.
    2. Mängufirma, mängijad Euroopas ja Ameerikas.
    3. Pank, mille teenus ei tohi seista kauem kui mõni minut.

    ??? success "Vastus"
        1. Üks regioon kahe tsooniga, sest kliendid on ühes kohas ja kahest tsoonist piisab andmekeskuse rikke vastu.
        2. Kaks regiooni, Euroopa ja USA, et vastus jõuaks mängijateni kiiresti.
        3. Kaks regiooni ELi sees, sest terve regiooni rike ei tohi teenust peatada ja andmed peavad jääma ELi.

??? question "Kontrolli ennast"
    Lõid masina regioonis `eu-north-1`. Järgmisel päeval näitab konsool regioonis `eu-central-1` tühja loendit. Kas masin on kadunud?

    ??? success "Vastus"
        Ei. Konsool näitab ainult valitud regiooni ressursse ja masin on Stockholmis.

### Andmekeskus

Iga regioon koosneb andmekeskustest. **Andmekeskus** on ruum, hoone või terve kompleks, kus on serverid, salvestus ja võrguseadmed. Seadmed peavad töötama ööpäev läbi, seepärast on seal ka jahutus, katkematu toide (UPS), generaatorid, tulekustutus ja füüsiline turve.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 250" role="img" aria-label="Andmekeskuse osad: serverid, salvestus ja võrk ning neid toetavad jahutus, varutoide ja turve" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="670" height="230" rx="10"/>
<text class="t" x="30" y="34" text-anchor="start">Andmekeskus</text>
<rect class="hi" x="30" y="50" width="200" height="56" rx="6"/><text class="b" x="130.0" y="75.0" text-anchor="middle">Serverid</text><text class="s" x="130.0" y="91.0" text-anchor="middle">arvutus</text>
<rect class="hi" x="245" y="50" width="200" height="56" rx="6"/><text class="b" x="345.0" y="75.0" text-anchor="middle">Salvestus</text><text class="s" x="345.0" y="91.0" text-anchor="middle">kettamassiivid</text>
<rect class="hi" x="460" y="50" width="200" height="56" rx="6"/><text class="b" x="560.0" y="75.0" text-anchor="middle">Võrk</text><text class="s" x="560.0" y="91.0" text-anchor="middle">kommutaatorid, ruuterid</text>
<rect class="box" x="30" y="130" width="200" height="56" rx="6"/><text class="b" x="130.0" y="155.0" text-anchor="middle">Jahutus</text><text class="s" x="130.0" y="171.0" text-anchor="middle">kliima, vesi</text>
<rect class="box" x="245" y="130" width="200" height="56" rx="6"/><text class="b" x="345.0" y="155.0" text-anchor="middle">UPS ja generaator</text><text class="s" x="345.0" y="171.0" text-anchor="middle">vool rikke ajal</text>
<rect class="box" x="460" y="130" width="200" height="56" rx="6"/><text class="b" x="560.0" y="155.0" text-anchor="middle">Turve</text><text class="s" x="560.0" y="171.0" text-anchor="middle">uksed, kaamerad, tulekustutus</text>
<text class="s" x="345" y="220" text-anchor="middle">Ülemine rida töötleb andmeid. Alumine rida hoiab ülemise töös.</text>
</svg>
<figcaption>Joonis 5.3. Mis on andmekeskuses (Talvik, 2026).</figcaption>
</figure>

Andmekeskuse serverit saab kasutada mitmel viisil. Mida rohkem haldab andmekeskuse omanik, seda vähem tööd jääb sulle ja seda vähem saad ise valida.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 230" role="img" aria-label="Kus server võib asuda: kontori serveriruum, kaasmajutus andmekeskuses, hallatud server ja avalik pilv; vasakult paremale haldab pakkuja üha rohkem" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<line class="a" x1="30" y1="200" x2="665" y2="200" marker-end="url(#lxa)"/>
<text class="s" x="30" y="220" text-anchor="start">rohkem ise</text>
<text class="s" x="665" y="220" text-anchor="end">rohkem pakkuja</text>
<rect class="box" x="20" y="10" width="155" height="175" rx="10"/>
<g transform="translate(75,20) scale(1.15)" stroke="var(--md-default-fg-color--light)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="6" width="22" height="28"/><path d="M14 12 h3 M23 12 h3 M14 18 h3 M23 18 h3 M14 24 h3 M23 24 h3 M18 34 v-5 h4 v5"/></g>
<text class="b" x="97" y="90" text-anchor="middle">Kontori serveriruum</text>
<text class="s" x="97" y="115" text-anchor="middle">sinu ruum</text>
<text class="s" x="97" y="135" text-anchor="middle">sinu riistvara</text>
<text class="s" x="97" y="155" text-anchor="middle">kõik ise</text>
<rect class="box" x="188" y="10" width="155" height="175" rx="10"/>
<g transform="translate(243,20) scale(1.15)" stroke="var(--md-default-fg-color--light)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="24" height="8" rx="1"/><rect x="8" y="16" width="24" height="8" rx="1"/><rect x="8" y="26" width="24" height="8" rx="1"/><path d="M12 10 h2 M12 20 h2 M12 30 h2"/></g>
<text class="b" x="265" y="90" text-anchor="middle">Kaasmajutus</text>
<text class="s" x="265" y="115" text-anchor="middle">renditud riiul</text>
<text class="s" x="265" y="135" text-anchor="middle">sinu riistvara</text>
<text class="s" x="265" y="155" text-anchor="middle">vool ja võrk renditud</text>
<rect class="box" x="356" y="10" width="155" height="175" rx="10"/>
<g transform="translate(411,20) scale(1.15)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="24" height="8" rx="1"/><rect x="8" y="16" width="24" height="8" rx="1"/><rect x="8" y="26" width="24" height="8" rx="1"/><path d="M12 10 h2 M12 20 h2 M12 30 h2"/></g>
<text class="b" x="433" y="90" text-anchor="middle">Hallatud server</text>
<text class="s" x="433" y="115" text-anchor="middle">renditud riistvara</text>
<text class="s" x="433" y="135" text-anchor="middle">andmekeskus haldab</text>
<text class="s" x="433" y="155" text-anchor="middle">kuutasu</text>
<rect class="box" x="524" y="10" width="155" height="175" rx="10"/>
<g transform="translate(579,20) scale(1.15)" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="b" x="601" y="90" text-anchor="middle">Avalik pilv</text>
<text class="s" x="601" y="115" text-anchor="middle">ainult teenus</text>
<text class="s" x="601" y="135" text-anchor="middle">API ja konsool</text>
<text class="s" x="601" y="155" text-anchor="middle">maksad kasutuse eest</text>
</svg>
<figcaption>Joonis 5.4. Kus server võib asuda (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 5.1. Andmekeskuste liigid"
    | Liik | Kellele kuulub | Kes haldab servereid | Näide |
    |---|---|---|---|
    | Oma serveriruum | ettevõttele | ettevõte | kooli serveriruum, kus töötab Proxmox |
    | Kaasmajutus (colocation) | andmekeskuse ettevõttele | klient, oma serverid renditud riiulis | ettevõte rendib Tallinnas riiuli, toidet ja võrku |
    | Hallatud teenus | andmekeskuse ettevõttele | andmekeskus, klient rendib servereid | virtuaalserver Eesti majutusettevõttelt |
    | Pilv, väga suured andmekeskused (hyperscale) | pilvepakkujale | pakkuja, klient kasutab API kaudu | AWS-i, Azure'i ja Google'i regioonid |
    | Servandmekeskus (edge) | pakkujale või sideettevõttele | pakkuja | väike andmekeskus kasutajate lähedal, et vastus jõuaks kiiremini |

Andmekeskused kasutavad palju elektrit. Rahvusvahelise Energiaagentuuri hinnangul kahekordistub andmekeskuste elektritarbimine 2030. aastaks umbes 945 teravatt-tunnini, peamiselt tehisaru arvutuste tõttu ([IEA, Energy and AI](https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai)). Seepärast ehitatakse andmekeskusi sinna, kus on odav ja puhas elekter ning külm kliima, näiteks Põhjamaadesse.

### Andmekeskused Eestis

Ühelgi kolmest suurest pakkujast ei ole Eestis regiooni, aga Eestis on mitu andmekeskust. Suurim on Greenergy Data Centers Hüürus Tallinna lähedal (pildid ja andmed [ettevõtte lehel](https://www.gdc.ee/)) ([ERR](https://www.err.ee/1610088518/ettevotjad-investeerisid-kumneid-miljoneid-eesti-suurimasse-andmekeskusse)). Sinna paigaldab Nebius 2026. aastal Baltikumi esimese tehisaru arvutuskeskuse, mille võimsus on alguses 22 MW ([ERR](https://www.err.ee/1610108437/eestisse-tuleb-baltikumi-esimene-ai-tehas)). Andmekeskusi on ka sideettevõtetel ja majutusettevõtetel, kes pakuvad kaasasukohta ja virtuaalservereid.

??? note "Tabel 5.2. Andmekeskused Tallinnas ja lähiümbruses"
    | Ettevõte | Mida pakub | Leht |
    |---|---|---|
    | Greenergy Data Centers | kaasmajutus, tehisaru taristu, vedelikjahutus, taastuvenergia | [gdc.ee](https://www.gdc.ee/) |
    | WaveCom | andmekeskus, serverid, pilv ja majutus | [wavecom.ee](https://www.wavecom.ee/) |
    | Telia | kaasmajutus ja sideühendused mitmes Tallinna andmekeskuses | [telia.ee](https://www.telia.ee/) |
    | Levira | kolm andmekeskust, neist kaks Tallinnas | [levira.com](https://levira.com/) |
    | Elisa, Zone, DataHouse | serverid, pilv ja veebimajutus | [elisa.ee](https://www.elisa.ee/), [zone.ee](https://www.zone.ee/), [datahouse.ee](https://www.datahouse.ee/) |

    Kõik Tallinna andmekeskused koos aadresside ja kaardiga on kataloogis [Inflect: Data Centers in Tallinn](https://inflect.com/datacenters/emea/estonia/tallinn).

Andmekeskusi võrreldakse standardite järgi. **Tier I–IV** näitab, kui palju varusüsteeme on: Tier III andmekeskust saab hooldada ilma teenust peatamata ja Tier IV talub ka ühe süsteemi riket ([Uptime Institute](https://uptimeinstitute.com/tiers)). **N+1** või **N+2** tähendab, et vajalikule hulgale seadmetele (N) on lisatud üks või kaks varuseadet. **EN 50600** on Euroopa andmekeskuste standard ja **ISO 27001** infoturbe juhtimise standard. Eesti jahe kliima, taastuvenergia ja head ühendused naaberriikidega teevad Eestist andmekeskustele sobiva koha.

Riigiasutuste jaoks on **riigipilv**, mida haldab Riigi Info- ja Kommunikatsioonitehnoloogia Keskus RIT ([riigipilv.ee](https://www.riigipilv.ee/)). See on privaatpilv: andmed on Eestis asuvates andmekeskustes ja teenused on ainult riigile. Eesti tähtsamate andmete varukoopia on Luksemburgis **andmesaatkonnas**. Selle serveritel on saatkonnaga sama puutumatus, nii et Eesti saab riigi töö taastada ka siis, kui Eesti andmekeskused ei tööta ([e-Estonia: data embassy](https://e-estonia.com/service/e-governance/data-embassy/)).

??? question "Kontrolli ennast"
    Miks ei hoia Eesti riik kõiki andmeid AWS-is, kuigi see oleks lihtsam?

    ??? success "Vastus"
        Riigi andmete puhul on tähtis, millise riigi seadused neile kehtivad ja kes pääseb neile ligi. Riigipilves on andmed Eestis ja riigi kontrolli all. Mitte kõik riigi teenused ei vaja seda: avalikke andmeid võib hoida ka avalikus pilves.

??? question "Kontrolli ennast: milline regioon?"
    Kasutajad on Eestis ja andmed peavad jääma ELi. Millise AWS-i regiooni valid ja miks?

    ??? success "Vastus"
        Stockholmi `eu-north-1`, sest see on Eestile lähim ja asub ELis. Teine võimalus on Frankfurt `eu-central-1`, kus on rohkem teenuseid, aga pikem viivitus.

**Kokkuvõte.** Kaks tsooni kaitsevad andmekeskuse rikke eest, kaks regiooni terve piirkonna rikke eest.

## 6. Mille eest pilves maksad


**Põhiidee.** Pilves maksad iga töötava ressursi eest, ka siis, kui seda keegi ei kasuta.

Arvel on masina tööaeg, salvestatud andmed ja internetti saadetud andmed. Seisvas olekus masin ei maksa protsessori eest, aga ketas ja Elastic IP maksavad edasi. Kustutatud masin ei maksa midagi. Seepärast on igas praktikumis viimane osa koristus.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 290" role="img" aria-label="Mis maksab töötava, seisatud ja kustutatud masina puhul: tööaeg, ketas, avalik IP, snapshot ja andmeliiklus" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="b" x="260" y="22" text-anchor="middle">Töötab</text>
<text class="b" x="400" y="22" text-anchor="middle">Seisatud</text>
<text class="b" x="540" y="22" text-anchor="middle">Kustutatud</text>
<text class="s" x="160" y="57" text-anchor="end">Masina tööaeg</text>
<rect class="bad" x="200" y="35" width="120" height="30" rx="6"/><text class="b" x="260.0" y="55.0" text-anchor="middle">maksab</text>
<rect class="ok" x="340" y="35" width="120" height="30" rx="6"/><text class="b" x="400.0" y="55.0" text-anchor="middle">ei maksa</text>
<rect class="ok" x="480" y="35" width="120" height="30" rx="6"/><text class="b" x="540.0" y="55.0" text-anchor="middle">ei maksa</text>
<text class="s" x="160" y="95" text-anchor="end">Ketas (EBS)</text>
<rect class="bad" x="200" y="73" width="120" height="30" rx="6"/><text class="b" x="260.0" y="93.0" text-anchor="middle">maksab</text>
<rect class="bad" x="340" y="73" width="120" height="30" rx="6"/><text class="b" x="400.0" y="93.0" text-anchor="middle">maksab</text>
<rect class="ok" x="480" y="73" width="120" height="30" rx="6"/><text class="b" x="540.0" y="93.0" text-anchor="middle">ei maksa</text>
<text class="s" x="160" y="133" text-anchor="end">Avalik IPv4</text>
<rect class="bad" x="200" y="111" width="120" height="30" rx="6"/><text class="b" x="260.0" y="131.0" text-anchor="middle">maksab</text>
<rect class="ok" x="340" y="111" width="120" height="30" rx="6"/><text class="b" x="400.0" y="131.0" text-anchor="middle">ei maksa</text>
<rect class="ok" x="480" y="111" width="120" height="30" rx="6"/><text class="b" x="540.0" y="131.0" text-anchor="middle">ei maksa</text>
<text class="s" x="160" y="171" text-anchor="end">Elastic IP</text>
<rect class="bad" x="200" y="149" width="120" height="30" rx="6"/><text class="b" x="260.0" y="169.0" text-anchor="middle">maksab</text>
<rect class="bad" x="340" y="149" width="120" height="30" rx="6"/><text class="b" x="400.0" y="169.0" text-anchor="middle">maksab</text>
<rect class="bad" x="480" y="149" width="120" height="30" rx="6"/><text class="b" x="540.0" y="169.0" text-anchor="middle">maksab</text>
<text class="s" x="160" y="209" text-anchor="end">Snapshot</text>
<rect class="bad" x="200" y="187" width="120" height="30" rx="6"/><text class="b" x="260.0" y="207.0" text-anchor="middle">maksab</text>
<rect class="bad" x="340" y="187" width="120" height="30" rx="6"/><text class="b" x="400.0" y="207.0" text-anchor="middle">maksab</text>
<rect class="bad" x="480" y="187" width="120" height="30" rx="6"/><text class="b" x="540.0" y="207.0" text-anchor="middle">maksab</text>
<text class="s" x="160" y="247" text-anchor="end">Andmeliiklus välja</text>
<rect class="bad" x="200" y="225" width="120" height="30" rx="6"/><text class="b" x="260.0" y="245.0" text-anchor="middle">maksab</text>
<rect class="ok" x="340" y="225" width="120" height="30" rx="6"/><text class="b" x="400.0" y="245.0" text-anchor="middle">ei maksa</text>
<rect class="ok" x="480" y="225" width="120" height="30" rx="6"/><text class="b" x="540.0" y="245.0" text-anchor="middle">ei maksa</text>
<text class="s" x="345" y="278" text-anchor="middle">Elastic IP ja snapshot jäävad alles ka pärast masina kustutamist ja tuleb eraldi kustutada.</text>
</svg>
<figcaption>Joonis 6.1. Mis maksab masina eri olekutes (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 6.1. Mis maksab AWS-is (hinnad eu-north-1, november 2026)"
    | Ressurss | Millal maksab | Näide |
    |---|---|---|
    | EC2 masin | Iga sekund, kui masin töötab | `t3.micro` umbes 1 sent tunnis |
    | Avalik IPv4-aadress | Iga tund, kui aadress on masinal või reserveeritud | 0,5 senti tunnis |
    | Ketas (EBS) | Iga kuu gigabaidi kohta, ka siis, kui masin seisab | 8 GB umbes 70 senti kuus |
    | Andmeliiklus internetti | Iga gigabaidi kohta pärast tasuta piiri | Praktikumis peaaegu null |

    Hinnad muutuvad. Kehtivad hinnad on [EC2 hinnalehel](https://aws.amazon.com/ec2/pricing/on-demand/).

Sama masina eest saab maksta mitmel viisil. Praktikumis kasutad **on-demand** hinda: masin töötab nii kaua, kui vaja, ja tasu arvestatakse sekundi kaupa. Kui ettevõte teab, et vajab serverit terve aasta, saab ta pikema lubaduse eest soodsama hinna.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 258" role="img" aria-label="EC2 hinnamudelid: On-Demand täishind, Savings Plans ja Reserved umbes 30 protsenti täishinnast, Spot umbes 10 protsenti" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="345" y="20" text-anchor="middle">Sama masin, sama tund: kui palju maksad</text>
<text class="b" x="15" y="48" text-anchor="start">On-Demand</text>
<text class="s" x="140" y="48" text-anchor="start">tunni kaupa, ilma lubaduseta</text>
<rect class="bad" x="15" y="54" width="660.0" height="24" rx="6"/><text class="b" x="345.0" y="71.0" text-anchor="middle">100%</text>
<text class="b" x="15" y="98" text-anchor="start">Savings Plans</text>
<text class="s" x="140" y="98" text-anchor="start">1 või 3 aastat lubadus kulutada</text>
<rect class="ok" x="15" y="104" width="198.0" height="24" rx="6"/><text class="b" x="114.0" y="121.0" text-anchor="middle">alates ~30%</text>
<text class="b" x="15" y="148" text-anchor="start">Reserved</text>
<text class="s" x="140" y="148" text-anchor="start">1 või 3 aastat kindel masin</text>
<rect class="ok" x="15" y="154" width="198.0" height="24" rx="6"/><text class="b" x="114.0" y="171.0" text-anchor="middle">alates ~30%</text>
<text class="b" x="15" y="198" text-anchor="start">Spot</text>
<text class="s" x="140" y="198" text-anchor="start">vaba võimsus, AWS võib ära võtta</text>
<rect class="hi" x="15" y="204" width="66.0" height="24" rx="6"/><text class="b" x="48.0" y="221.0" text-anchor="middle">alates ~10%</text>
<text class="s" x="345" y="248" text-anchor="middle">Spot sobib tööle, mida võib katkestada: arvutused, testid, CI. Andmebaasile mitte.</text>
</svg>
<figcaption>Joonis 6.2. EC2 hinnamudelid (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 6.2. EC2 hinnamudelid"
    | Mudel | Mida lubad | Maksad on-demand hinnast | Sobib |
    |---|---|---|---|
    | On-demand | mitte midagi, maksad kasutuse eest | 100% | katsetamine, kõikuv koormus |
    | Savings Plans | kindel kulu tunnis 1 või 3 aastat | alates ~30% | pidev koormus, masina tüüp võib muutuda |
    | Reserved Instances | kindel masina tüüp 1 või 3 aastat | alates ~30% | pidevalt töötav server |
    | Spot | mitte midagi, AWS võib masina 2 minuti hoiatusega ära võtta | alates ~10% | katkestatavad arvutused |
    | Dedicated Host | terve füüsiline server ainult sulle | üle 100% | litsentsid, mis on seotud füüsilise serveriga |

    Allikas: [EC2 hinnad](https://aws.amazon.com/ec2/pricing/).

Uus AWS-i konto saab tasuta plaani **Free plan**: 100 dollarit krediiti, ülesandeid tehes veel kuni 100 dollarit, ja kuus kuud aega. Kui krediit või aeg saab otsa, suletakse konto ja arvet ei tule. Tasuta plaani tingimused on lehel [AWS Free Tier](https://aws.amazon.com/free/). Täpsed hinnad näed [AWS Pricing Calculatoris](https://calculator.aws/) ja kulu kontol lehel **Billing and Cost Management**.

??? question "Kontrolli ennast: kuukulu"
    Masin `t3.micro` töötab terve kuu (720 tundi). Juurde kuuluvad avalik IPv4 ja 8 GB ketas. Kasuta tabeli 6.1 hindu. Palju see kuus maksab ja mis muutub, kui masin seisab öösel 12 tundi?

    ??? success "Vastus"
        Masin 720 × 1 sent ≈ 7,20 dollarit, IPv4 720 × 0,5 senti = 3,60 dollarit, ketas umbes 0,70 dollarit, kokku umbes 11,50 dollarit. Kui masin seisab öösel, väheneb masina kulu poole võrra (3,60 dollarit) ja IPv4 kulu samuti, sest seisatud masinal avalikku aadressi pole. Ketas maksab edasi. Kokku umbes 6 dollarit.

??? question "Kontrolli ennast: milline hinnamudel?"
    Ettevõte käivitab öösiti teste, mida võib katkestada ja uuesti alustada. Millise hinnamudeli valid? Kas sama sobib andmebaasile?

    ??? success "Vastus"
        Spot, sest see on kuni 90% odavam. Andmebaasile ei sobi, sest AWS võib masina kahe minuti hoiatusega ära võtta.

**Kokkuvõte.** Kustutatud ressurss ei maksa, seisatud masina ketas maksab edasi.

## 7. Konto ja õigused


**Põhiidee.** Igapäevane töö käib piiratud õigustega, mitte konto omanikuna.

Igal kontol on **root-kasutaja**, kes saab teha kõike ja kelle õigusi ei saa piirata. Vanematel kontodel logiti root'iga sisse e-posti ja parooliga ning igapäevaseks tööks tehti eraldi **IAM**-kasutaja. Uutel Builder ID kontodel logid sisse Google'i või Builder ID-ga ja saad rolli `AccountFullAccessRole`: igapäevane töö käib rolliga ja root'iga sa ei tööta. Mõlemal juhul kaitseb sisselogimist teine kinnitusviis (**MFA**): paroolile lisaks küsitakse koodi telefonist.

AWS-i kontolt varastatud parooliga käivitatakse sageli kallid masinad krüptoraha kaevandamiseks. Kaheastmeline kinnitamine ja eelarvehäired on seepärast esimene asi, mida uuel kontol teed. Täpsed sammud on [AWS-i konto juhendis](../aws-konto.md). Dokumentatsioon: [root-kasutaja parimad tavad](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html), [IAM-i turvasoovitused](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 180" role="img" aria-label="Root-kasutaja on ainult konto ja arvelduse jaoks; igapäevane töö käib sisselogimise rolliga; masinad saavad õigused IAM-rolliga" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="bad" x="10" y="30" width="170" height="70" rx="6"/><text class="b" x="95.0" y="62.0" text-anchor="middle">Root-kasutaja</text><text class="s" x="95.0" y="78.0" text-anchor="middle">e-post, kõik õigused</text>
<text class="s" x="95" y="120" text-anchor="middle">MFA, kasutad ainult</text>
<text class="s" x="95" y="136" text-anchor="middle">arvelduse ja konto jaoks</text>
<line class="a" x1="180" y1="65" x2="228" y2="65" marker-end="url(#lxa)"/><text class="s" x="204.0" y="59.0" text-anchor="middle">loob</text>
<rect class="hi" x="230" y="30" width="170" height="70" rx="6"/><text class="b" x="315.0" y="62.0" text-anchor="middle">Sinu sisselogimine</text><text class="s" x="315.0" y="78.0" text-anchor="middle">igapäevane töö, MFA</text>
<line class="a" x1="400" y1="50" x2="458" y2="30" marker-end="url(#lxa)"/>
<line class="a" x1="400" y1="80" x2="458" y2="100" marker-end="url(#lxa)"/>
<rect class="ok" x="460" y="10" width="220" height="50" rx="6"/><text class="b" x="570.0" y="32.0" text-anchor="middle">IAM-roll masinale</text><text class="s" x="570.0" y="48.0" text-anchor="middle">ajutised võtmed</text>
<rect class="ok" x="460" y="80" width="220" height="50" rx="6"/><text class="b" x="570.0" y="102.0" text-anchor="middle">IAM-kasutaja õppijale</text><text class="s" x="570.0" y="118.0" text-anchor="middle">ainult vajalikud õigused</text>
<text class="s" x="345" y="170" text-anchor="middle">Vähim õigus: igaüks saab täpselt need õigused, mida tööks vaja, mitte rohkem.</text>
</svg>
<figcaption>Joonis 7.1. Root, IAM-kasutaja ja roll (Talvik, 2026).</figcaption>
</figure>

??? question "Kontrolli ennast: uus konto"
    Mis on kolm esimest asja, mida uuel AWS-i kontol teed, ja miks?

    ??? success "Vastus"
        Lülitad sisselogimisele sisse kaheastmelise kinnitamise, sest varastatud parooliga tehakse kalleid masinaid. Seadistad kuluhoiatuse, et näha ootamatut kulu kohe. Kontrollid, et igapäevane töö ei käi root'iga, sest root'i õigusi ei saa piirata.

**Kokkuvõte.** Esimene asi uuel kontol on MFA ja kuluhoiatus.

## 8. Veebirakendus pilves


**Põhiidee.** Pilves on veebirakendus mitu teenust, millest igaüks teeb ühte asja.

Pilves ei ole veebirakendus üks server. Kasutaja päring läbib mitu teenust ja igaüks teeb oma tööd. Kõik need osad on olemas ka kooli serveriruumis, pilves on need teenused, mida saab mõne minutiga tellida.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 415" role="img" aria-label="Tüüpiline veebirakendus AWS-is: DNS, koormusjaotur, kaks veebiserverit eri tsoonides, andmebaas, failid S3-s ja jälgimine, kõik VPC sees turvagruppidega" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="255" y="10" width="180" height="44" rx="6"/><text class="b" x="345.0" y="29.0" text-anchor="middle">Kasutaja</text><text class="s" x="345.0" y="45.0" text-anchor="middle">brauser</text>
<line class="a" x1="345" y1="54" x2="345" y2="72" marker-end="url(#lxa)"/>
<rect class="box" x="235" y="74" width="220" height="44" rx="6"/><text class="b" x="345.0" y="93.0" text-anchor="middle">DNS · Route 53</text><text class="s" x="345.0" y="109.0" text-anchor="middle">nimi → aadress</text>
<line class="a" x1="345" y1="118" x2="345" y2="136" marker-end="url(#lxa)"/>
<rect class="hi" x="215" y="138" width="260" height="44" rx="6"/><text class="b" x="345.0" y="157.0" text-anchor="middle">Koormusjaotur · ELB</text><text class="s" x="345.0" y="173.0" text-anchor="middle">jagab päringud</text>
<rect class="box" x="20" y="200" width="650" height="120" rx="8" style="fill:none;stroke-dasharray:5 4"/>
<text class="s" x="32" y="218" text-anchor="start">VPC · turvagrupp ehk tulemüür iga osa ümber</text>
<line class="a" x1="300" y1="182" x2="190" y2="232" marker-end="url(#lxa)"/>
<line class="a" x1="390" y1="182" x2="500" y2="232" marker-end="url(#lxa)"/>
<rect class="ok" x="110" y="232" width="170" height="44" rx="6"/><text class="b" x="195.0" y="251.0" text-anchor="middle">EC2 · tsoon a</text><text class="s" x="195.0" y="267.0" text-anchor="middle">veebiserver</text>
<rect class="ok" x="410" y="232" width="170" height="44" rx="6"/><text class="b" x="495.0" y="251.0" text-anchor="middle">EC2 · tsoon b</text><text class="s" x="495.0" y="267.0" text-anchor="middle">veebiserver</text>
<line class="a" x1="195" y1="276" x2="300" y2="334" marker-end="url(#lxa)"/>
<line class="a" x1="495" y1="276" x2="390" y2="334" marker-end="url(#lxa)"/>
<rect class="box" x="235" y="336" width="220" height="44" rx="6"/><text class="b" x="345.0" y="355.0" text-anchor="middle">Andmebaas · RDS</text><text class="s" x="345.0" y="371.0" text-anchor="middle">privaatne alamvõrk</text>
<rect class="box" x="20" y="336" width="170" height="44" rx="6"/><text class="b" x="105.0" y="355.0" text-anchor="middle">Failid · S3</text><text class="s" x="105.0" y="371.0" text-anchor="middle">pildid, varukoopiad</text>
<rect class="box" x="500" y="336" width="170" height="44" rx="6"/><text class="b" x="585.0" y="355.0" text-anchor="middle">CloudWatch</text><text class="s" x="585.0" y="371.0" text-anchor="middle">mõõdikud, logid, alarm</text>
<text class="s" x="345" y="405" text-anchor="middle">Kursuse jooksul ehitad selle osade kaupa: K1 masin ja tulemüür, K2 andmed, K3 võrk ja jaotur.</text>
</svg>
<figcaption>Joonis 8.1. Veebirakendus AWS-is (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 8.1. Veebirakenduse osad"
    | Osa | AWS-i teenus | Mida teeb | Serveriruumis | Kursuses |
    |---|---|---|---|---|
    | DNS | Route 53 | annab nime järgi aadressi | DNS-server | K3 |
    | Koormusjaotur | Elastic Load Balancing | jagab päringud serverite vahel, jätab katkise serveri välja | HAProxy, nginx | K3 |
    | Tulemüür | security group, võrgu ACL | lubab ainult vajalikud pordid ja aadressid | firewalld, riistvaraline tulemüür | K1, K3 |
    | Võrk | VPC, alamvõrgud | eraldab avaliku ja privaatse osa | VLAN-id | K3 |
    | Veebiserver | EC2, konteiner, Lambda | täidab rakenduse koodi | virtuaalmasin | K1, K4 |
    | Andmebaas | RDS | hoiab andmeid, varundab ise | PostgreSQL masinas | K2 |
    | Failid | S3 | hoiab pilte ja varukoopiaid | failiserver | K2 |
    | Jälgimine | CloudWatch | mõõdikud, logid, alarmid | Prometheus, Zabbix | K6 |

Kaks veebiserverit eri tsoonides tähendab, et ühe andmekeskuse rike ei peata rakendust. Koormusjaotur kontrollib serverite tervist ja saadab päringud ainult töötavatele. Turvagrupp on iga ressursi ümber: koormusjaotur võtab vastu porti 443 (HTTPS) internetist, veebiserver ainult koormusjaoturilt ja andmebaas ainult veebiserverilt. Praktikumis kasutame lihtsuse mõttes porti 80 ilma HTTPS-ita, töökohas kasutatakse alati 443. Juhend: [AWS: veebirakenduse majutus pilves](https://docs.aws.amazon.com/whitepapers/latest/web-application-hosting-best-practices/an-aws-cloud-architecture-for-web-hosting.html).

### Oma võrk pilves: VPC

**VPC** (Virtual Private Cloud) on sinu privaatne võrk pakkuja andmekeskuses. See on nagu kooli võrk, mis on eraldatud teiste klientide võrkudest, ainult kaableid ja kommutaatoreid ei ole: kõik seadistad konsoolis. VPC kuulub ühte regiooni ja sellel on oma IP-aadresside vahemik, näiteks `10.0.0.0/16`.

VPC jagatakse **alamvõrkudeks** ja iga alamvõrk on ühes tsoonis. Avalikul alamvõrgul on marsruut **internetivärava** (internet gateway) kaudu internetti, seal on koormusjaotur ja veebiserverid. Privaatsel alamvõrgul sellist marsruuti ei ole, seal on andmebaas. Liiklust masinate vahel piiravad turvagrupid.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 270" role="img" aria-label="VPC kahe tsooniga: kummaski avalik alamvõrk internetivärava kaudu ja privaatne alamvõrk andmebaasi jaoks" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="670" height="250" rx="10"/>
<text class="t" x="28" y="32" text-anchor="start">VPC 10.0.0.0/16 · regioon eu-north-1</text>
<rect class="hi" x="255" y="40" width="180" height="40" rx="6"/><text class="b" x="345.0" y="57.0" text-anchor="middle">Internetivärav</text><text class="s" x="345.0" y="73.0" text-anchor="middle">ühendus internetti</text>
<rect class="ok" x="30" y="100" width="300" height="140" rx="8" style="fill-opacity:.07"/>
<text class="b" x="45" y="120" text-anchor="start">Tsoon a</text>
<rect class="ok" x="360" y="100" width="300" height="140" rx="8" style="fill-opacity:.07"/>
<text class="b" x="375" y="120" text-anchor="start">Tsoon b</text>
<rect class="box" x="45" y="130" width="270" height="44" rx="6"/><text class="b" x="180.0" y="149.0" text-anchor="middle">Avalik alamvõrk 10.0.1.0/24</text><text class="s" x="180.0" y="165.0" text-anchor="middle">koormusjaotur, veebiserver</text>
<rect class="box" x="375" y="130" width="270" height="44" rx="6"/><text class="b" x="510.0" y="149.0" text-anchor="middle">Avalik alamvõrk 10.0.2.0/24</text><text class="s" x="510.0" y="165.0" text-anchor="middle">koormusjaotur, veebiserver</text>
<rect class="bad" x="45" y="184" width="270" height="44" rx="6"/><text class="b" x="180.0" y="203.0" text-anchor="middle">Privaatne alamvõrk 10.0.11.0/24</text><text class="s" x="180.0" y="219.0" text-anchor="middle">andmebaas, internetist ei pääse</text>
<rect class="bad" x="375" y="184" width="270" height="44" rx="6"/><text class="b" x="510.0" y="203.0" text-anchor="middle">Privaatne alamvõrk 10.0.12.0/24</text><text class="s" x="510.0" y="219.0" text-anchor="middle">andmebaasi koopia</text>
<line class="a" x1="300" y1="80" x2="180" y2="128" marker-end="url(#lxa)"/>
<line class="a" x1="390" y1="80" x2="510" y2="128" marker-end="url(#lxa)"/>
</svg>
<figcaption>Joonis 8.2. VPC ja alamvõrgud (Talvik, 2026).</figcaption>
</figure>

Igas regioonis on konto loomisel olemas **vaikimisi VPC** (default VPC): igas tsoonis üks avalik alamvõrk ja internetivärav. Esimeses praktikumis läheb masin sinna, sest seal töötab kõik kohe. Oma VPC avaliku ja privaatse osaga teed K3-s. Azure'is on sama asi **Virtual Network** (VNet), Google Cloudis **VPC network**, mis erinevalt AWS-ist ulatub üle kõigi regioonide. Dokumentatsioon: [Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html), [vaikimisi VPC](https://docs.aws.amazon.com/vpc/latest/userguide/default-vpc.html).

??? question "Kontrolli ennast"
    Kas kaks masinat eri tsoonides võivad olla samas alamvõrgus?

    ??? success "Vastus"
        Ei. Alamvõrk on alati ühes tsoonis. Kaks masinat eri tsoonides on eri alamvõrkudes, aga võivad olla samas VPC-s ja suhelda omavahel privaatsete aadressidega.

??? question "Kontrolli ennast"
    Miks ei ole andmebaasil avalikku aadressi?

    ??? success "Vastus"
        Andmebaasi kasutab ainult veebiserver. Kui andmebaas on internetist kättesaamatu, ei saa keegi väljast selle parooli ära arvata ega viga ära kasutada. Turvagrupp lubab ühendused ainult veebiserveri turvagrupist.

**Kokkuvõte.** Kaks serverit eri tsoonides koormusjaoturi taga ja privaatne andmebaas on tavaline algus.

## 9. Hästi ehitatud pilv


**Põhiidee.** Well-Architected on kontrollnimekiri, mille järgi hinnatakse pilvesüsteemi.

AWS-i **Well-Architected Framework** on kontrollnimekiri, mille järgi hinnatakse, kas pilvesüsteem on hästi ehitatud. Sellel on kuus sammast ja kursuse praktikumid katavad neid järjest ([Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)). Azure'il ja Google Cloudil on samasugused raamistikud.

??? note "Tabel 9.1. Kuus sammast"
    | Sammas | Küsimus | Kursuses |
    |---|---|---|
    | Opereerimine (operational excellence) | kas muudatused ja tõrked on kontrolli all? | K5 kood, K6 jälgimine |
    | Turvalisus (security) | kas õigused, võrk ja andmed on kaitstud? | K1 roll, K3 võrk |
    | Töökindlus (reliability) | kas süsteem talub riket ja taastub? | K1 kaks tsooni, K6 taaste |
    | Jõudlus (performance efficiency) | kas ressursid sobivad koormusega? | K1 masina tüüp, K3 skaleerimine |
    | Kulu (cost optimization) | kas maksad ainult vajaliku eest? | K1 kulu, K6 õige suurus |
    | Jätkusuutlikkus (sustainability) | kas kasutad energiat ja riistvara säästlikult? | K1 andmekeskused |

**Kokkuvõte.** Kuus sammast on hea küsimuste loetelu iga uue süsteemi jaoks.

## 10. Kolimine pilve


**Põhiidee.** Olemasolevat süsteemi saab pilve kolida seitsmel viisil, kõige lihtsam on kolida see samal kujul.

Olemasoleva süsteemi kolimiseks on seitse strateegiat, lühidalt **7 R** ([kolimise strateegiad](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)). Kolm levinumat: **rehost** (masin kolib pilve samal kujul, näiteks Application Migration Service'iga), **replatform** (väike muudatus, näiteks andmebaas läheb RDS-i) ja **refactor** (rakendus kirjutatakse ümber pilveteenuste jaoks). Lisaks saab rakenduse asendada SaaS-iga (repurchase), alles jätta (retain) või ära kaotada (retire). Kolimise plaanimiseks on AWS-il raamistik **Cloud Adoption Framework** ([CAF](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html)).

Litsentse saab sageli pilve kaasa võtta (**BYOL**, bring your own license): näiteks Windows Serveri või SQL Serveri litsents, mille ettevõte on juba ostnud. Siis maksad pilves ainult masina eest.

??? question "Kontrolli ennast"
    Ettevõttel on serveriruumis 20 virtuaalmasinat, serverite leping lõpeb kolme kuu pärast ja aega ümberkirjutamiseks pole. Milline strateegia sobib esimeseks sammuks?

    ??? success "Vastus"
        Rehost: masinad kolitakse samal kujul. Hiljem, kui kõik töötab, saab neid järk-järgult muuta, näiteks andmebaasi RDS-i viia (replatform).

**Kokkuvõte.** Kolimine algab tavaliselt samal kujul ja süsteemi muudetakse hiljem järk-järgult.

## 11. Andmed, seadused ja rollid


**Põhiidee.** Pilves olevad isikuandmed on sinu vastutus, mitte pakkuja oma.

### Isikuandmed ja seadused

Kui pilves on isikuandmed, kehtib ELi isikuandmete kaitse üldmäärus **GDPR** ([GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj)). Isikuandmeid võib hoida ainult nii kaua, kui eesmärgiks vaja, ja inimene võib nõuda oma andmete kustutamist ([GDPR artikkel 5](https://gdpr-info.eu/art-5-gdpr/)). Andmed võivad olla ELi regioonis, näiteks Stockholmis. EList välja viimiseks on vaja lisatagatisi. Eestis teeb järelevalvet [Andmekaitse Inspektsioon](https://www.aki.ee/).

Pilvepakkuja on **volitatud töötleja**: ta hoiab andmeid kliendi nimel ja tema lepingu järgi. Vastutus selle eest, milliseid andmeid koguda, kui kaua hoida ja kes neid näeb, jääb kliendile ([AWS ja GDPR](https://aws.amazon.com/compliance/gdpr-center/), [Microsoft ja GDPR](https://learn.microsoft.com/compliance/regulatory/gdpr)).

??? question "Kontrolli ennast"
    Kooli õppeinfosüsteemi varukoopiad on S3-s. Lõpetanud õpilane nõuab oma andmete kustutamist. Mida tuleb lisaks põhiandmebaasile kontrollida?

    ??? success "Vastus"
        Varukoopiaid, logisid ja teste, kus võivad olla sama inimese andmed. Selleks seatakse varukoopiatele elutsükli reegel, mis kustutab vanad koopiad ise (K2).

### Sõltuvus pakkujast

Mida rohkem kasutad pakkuja omapäraseid teenuseid, seda raskem on hiljem mujale kolida. Seda nimetatakse **sõltuvuseks pakkujast** (vendor lock-in). Virtuaalmasin, konteiner ja PostgreSQL liiguvad pilvede vahel kergesti, DynamoDB, Lambda ja pakkuja tehisaru teenused raskelt. Sõltuvust vähendavad avatud standardid, konteinerid ja OpenTofu (K5).

### Rollid pilves

Pilvesüsteemi teeb ja hoiab tavaliselt mitu inimest:

??? note "Tabel 11.1. Rollid"
    | Roll | Mida teeb |
    |---|---|
    | Pilvearhitekt | valib teenused ja joonistab arhitektuuri |
    | Pilveinsener, süsteemiadministraator | ehitab ja haldab taristut, varundab, paikab |
    | DevOps-insener | automatiseerib tarne ja taristu koodina |
    | Turbespetsialist | seadistab õigused, kontrollib logisid ja vastavust |
    | Andmeinsener | ehitab andmevoogusid ja analüütikat |
    | Kuluhaldur (FinOps) | jälgib kulu ja otsib kokkuhoidu |

Selle kursuse praktikumid on süsteemiadministraatori ja pilveinseneri töö.

### Näited ettevõtetest

Pakkujad kirjeldavad oma klientide lugusid. Kolm näidet:

- **NerdWallet** kolis rahandusrakenduse AWS-i ja vähendas serverite kulu ([AWS](https://aws.amazon.com/solutions/case-studies/nerdwallet-case-study/));
- **Lush** kolis e-poe Google Cloudi enne jõulumüüki ([Google Cloud](https://cloud.google.com/customers/lush));
- teisi lugusid leiad [AWS-i klientide](https://aws.amazon.com/solutions/case-studies/) lehelt.

Lugusid lugedes pane tähele, miks valiti just see pakkuja: hind, olemasolevad oskused, teenused või kiirus.

**Kokkuvõte.** Pakkuja hoiab andmeid, aga seda, mida ja kui kaua hoitakse, otsustab klient.

## 12. Pilv ühel pildil


**Põhiidee.** Pilve valik käib neljas kihis: nõuded, pilve tüüp, teenusemudel ja pakkuja.

Kõigepealt nõuded: mida rakendus vajab, kui palju see tohib maksta ja kus andmed peavad asuma. Siis pilve tüüp, teenusemudel ja lõpuks pakkuja. Kolme suure kõrval on Euroopas ka väiksemaid pakkujaid, näiteks Hetzner ja OVHcloud, ning Eestis Telia ja teised andmekeskused.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 450" role="img" aria-label="Pilv ühel pildil: tarbija ja pakkuja vahel nõuded ja leping; pilve tüübid; teenusemudelid SaaS, PaaS, IaaS ja serverita koos näidetega; pakkujad" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="s" transform="translate(22,70) rotate(-90)" text-anchor="middle">Valik</text>
<text class="s" transform="translate(22,160) rotate(-90)" text-anchor="middle">Tüüp</text>
<text class="s" transform="translate(22,265) rotate(-90)" text-anchor="middle">Mudel</text>
<text class="s" transform="translate(22,365) rotate(-90)" text-anchor="middle">Pakkujad</text>
<g transform="translate(60,25) scale(1.1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="4"/><circle cx="28" cy="13" r="4"/><circle cx="20" cy="11" r="4.5"/><path d="M4 32 c0-8 16-8 16 0 M20 32 c0-8 16-8 16 0 M11 30 c0-9 18-9 18 0"/></g>
<text class="b" x="82" y="92" text-anchor="middle">Tarbija</text>
<text class="s" x="82" y="108" text-anchor="middle">sina, ettevõte</text>
<rect class="hi" x="200" y="35" width="290" height="55" rx="6"/><text class="b" x="345.0" y="59.5" text-anchor="middle">Nõuded ja leping</text><text class="s" x="345.0" y="75.5" text-anchor="middle">hind, SLA, regioon, andmete asukoht, turve</text>
<line class="a" x1="125" y1="50" x2="198" y2="50" marker-end="url(#lxa)"/>
<line class="a" x1="490" y1="75" x2="563" y2="75" marker-end="url(#lxa)"/>
<g transform="translate(585,25) scale(1.1)" stroke="var(--md-primary-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 h22 a7 7 0 0 0 0-14 a10 10 0 0 0-19-3 a8 8 0 0 0-3 17z"/></g>
<text class="b" x="607" y="92" text-anchor="middle">Pakkuja</text>
<text class="s" x="607" y="108" text-anchor="middle">AWS, Azure, Google</text>
<rect class="hi" x="40" y="130" width="640" height="30" rx="6"/><text class="b" x="360.0" y="150.0" text-anchor="middle">Hübriidpilv ja multipilv: mitu tüüpi koos</text>
<rect class="ok" x="40" y="168" width="150" height="34" rx="6"/><text class="b" x="115.0" y="190.0" text-anchor="middle">Avalik</text>
<rect class="box" x="203" y="168" width="150" height="34" rx="6"/><text class="b" x="278.0" y="190.0" text-anchor="middle">Privaat</text>
<rect class="box" x="366" y="168" width="150" height="34" rx="6"/><text class="b" x="441.0" y="190.0" text-anchor="middle">Kogukond</text>
<rect class="box" x="529" y="168" width="151" height="34" rx="6"/><text class="b" x="604.5" y="190.0" text-anchor="middle">Suveräänne</text>
<rect class="ok" x="40" y="218" width="110" height="30" rx="6"/><text class="b" x="95.0" y="238.0" text-anchor="middle">SaaS</text>
<rect class="box" x="160" y="218" width="520" height="30" rx="6"/><text class="b" x="420.0" y="238.0" text-anchor="middle">Microsoft 365, Google Workspace, Salesforce, Stuudium</text>
<rect class="hi" x="40" y="254" width="110" height="30" rx="6"/><text class="b" x="95.0" y="274.0" text-anchor="middle">PaaS</text>
<rect class="box" x="160" y="254" width="520" height="30" rx="6"/><text class="b" x="420.0" y="274.0" text-anchor="middle">Azure App Service, Elastic Beanstalk, Google App Engine, Heroku</text>
<rect class="box" x="40" y="290" width="110" height="30" rx="6"/><text class="b" x="95.0" y="310.0" text-anchor="middle">IaaS</text>
<rect class="box" x="160" y="290" width="520" height="30" rx="6"/><text class="b" x="420.0" y="310.0" text-anchor="middle">AWS EC2, Azure VM, Google Compute Engine, Hetzner</text>
<rect class="ok" x="40" y="326" width="110" height="30" rx="6"/><text class="b" x="95.0" y="346.0" text-anchor="middle">Serverita</text>
<rect class="box" x="160" y="326" width="520" height="30" rx="6"/><text class="b" x="420.0" y="346.0" text-anchor="middle">AWS Lambda, Azure Functions, Cloud Run functions</text>
<rect class="ok" x="40" y="372" width="122" height="30" rx="6"/><text class="b" x="101.0" y="392.0" text-anchor="middle">AWS</text>
<rect class="ok" x="169" y="372" width="122" height="30" rx="6"/><text class="b" x="230.0" y="392.0" text-anchor="middle">Microsoft</text>
<rect class="ok" x="298" y="372" width="122" height="30" rx="6"/><text class="b" x="359.0" y="392.0" text-anchor="middle">Google</text>
<rect class="box" x="427" y="372" width="122" height="30" rx="6"/><text class="b" x="488.0" y="392.0" text-anchor="middle">Oracle</text>
<rect class="box" x="556" y="372" width="122" height="30" rx="6"/><text class="b" x="617.0" y="392.0" text-anchor="middle">Alibaba</text>
<rect class="box" x="40" y="410" width="122" height="30" rx="6"/><text class="b" x="101.0" y="430.0" text-anchor="middle">IBM</text>
<rect class="box" x="169" y="410" width="122" height="30" rx="6"/><text class="b" x="230.0" y="430.0" text-anchor="middle">Hetzner</text>
<rect class="box" x="298" y="410" width="122" height="30" rx="6"/><text class="b" x="359.0" y="430.0" text-anchor="middle">OVHcloud</text>
<rect class="box" x="427" y="410" width="122" height="30" rx="6"/><text class="b" x="488.0" y="430.0" text-anchor="middle">DigitalOcean</text>
<rect class="box" x="556" y="410" width="122" height="30" rx="6"/><text class="b" x="617.0" y="430.0" text-anchor="middle">Telia</text>
</svg>
<figcaption>Joonis 12.1. Pilv ühel pildil (Talvik, 2026).</figcaption>
</figure>

??? abstract "Kokkuvõte"
    | Mõiste | Lühidalt |
    |---|---|
    | Pilv | Iseteenindus, ligipääs võrgu kaudu, ühine varu, kiire elastsus, mõõdetud kasutus |
    | Oma serveriruum ja pilv | Ostukulu ette ja täielik kontroll või kasutuse järgi arve ja jagatud vastutus |
    | IaaS, PaaS, SaaS | Mida rohkem haldab pakkuja, seda vähem saad ise valida |
    | Serverita | Maksad tehtud töö eest ja masinat ei näe. Funktsioon käivitub sündmuse peale |
    | AWS, Azure, Google Cloud | Samad põhiteenused eri nimedega |
    | Regioon ja AZ | Regioonid on eraldi, tsoonid regiooni sees kaitsevad andmekeskuse rikke eest |
    | Kulu | Töötav masin, ketas, avalik IP ja andmeliiklus. Kustutatud ressurss ei maksa |
    | Root ja IAM | Root ainult konto seadete jaoks, igapäevane töö rolliga, sisselogimisel MFA |
