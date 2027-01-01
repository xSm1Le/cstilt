var e=()=>`
<h1>Impressum</h1>
<h2>Angaben gemäß § 5 DDG</h2>
<p>Bastian Meese<br>Goethestraße 25<br>26757 Borkum<br>Deutschland</p>
<h2>Kontakt</h2>
<p>E-Mail: <a href="mailto:Bastian.Meese@web.de">Bastian.Meese@web.de</a></p>
<h2>Verantwortlich für den Inhalt</h2>
<p>Bastian Meese, Anschrift wie oben</p>
<h2>Hinweis zu Marken</h2>
<p>CSTilt.com ist ein privates, unabhängiges Projekt. Es steht in keiner Verbindung zu Valve oder FACEIT und wird von ihnen weder unterstützt noch geprüft. Counter-Strike, CS2 und Steam sind Marken der Valve Corporation. Die Karten auf dieser Seite sind selbst gezeichnet.</p>
<h2>Schrift und Programmteile</h2>
<p>CSTilt.com nutzt freie Bausteine anderer. Ihre Lizenzen stehen in der <a href="./licenses.txt" target="_blank">Lizenzübersicht</a>.</p>
<p>Fragen, Fehler oder Ideen? Schreib gern eine E-Mail.</p>`,t=e=>`
<h1>Datenschutzerklärung</h1>
<p class="lead">Kurz gesagt: Deine Demos verlassen dein Gerät nicht. ${e.analytics?`Besucher zähle ich nur, wenn du zustimmst.`:e.counter?`Die Seite setzt keine Cookies. Besuche zähle ich, ohne zu speichern, wer du bist.`:`Die Seite setzt keine Cookies und zählt keine Besucher.`}</p>

<h2>Verantwortlicher</h2>
<p>Bastian Meese, Goethestraße 25, 26757 Borkum, Deutschland<br>E-Mail: <a href="mailto:Bastian.Meese@web.de">Bastian.Meese@web.de</a></p>

<h2>Deine Demos und Matches</h2>
<p>Wenn du eine Demo öffnest, liest dein Browser sie direkt auf deinem Gerät. Weder die Demo noch die Namen der Spieler oder deine Zeichnungen werden an mich oder andere übertragen.</p>
<p>Damit du ein Match wiederfindest, speichert der Browser das umgewandelte Replay und deine Zeichnungen auf deinem Gerät. Du kannst sie auf der Startseite und der Seite „Demo-Analyse“ einzeln oder alle auf einmal löschen. In einem exportierten Match stehen die Spielernamen aus der Demo. Gib solche Dateien nur weiter, wenn das für die anderen in Ordnung ist.</p>
<p>Manche Demos, zum Beispiel von FACEIT, enthalten den Voice-Chat aus dem Match. Dein Browser spielt ihn ab und speichert ihn zusammen mit dem Match auf deinem Gerät. Die Stimmen werden nicht übertragen und sind nicht in exportierten Dateien. Löschst du das Match, sind auch sie weg. Nimm fremde Stimmen nicht auf und veröffentliche sie nicht, wenn die Person nicht zugestimmt hat.</p>
<p>Taktiken, die du auf der Seite „Taktiken“ baust, speichert der Browser ebenfalls nur auf deinem Gerät. ${e.share.url?`Ausnahmen sind kurze Links und Gruppen, siehe die nächsten Abschnitte. In einem langen Link oder einer gespeicherten Datei steckt der ganze Inhalt der Taktik`:`Kopierst du einen Link zu einer Taktik, steckt ihr ganzer Inhalt`} in der Adresse hinter dem Zeichen #. Diesen Teil schickt der Browser nicht an den Server. Wer den Link hat, kann die Taktik lesen, auch die Namen, die du eingetragen hast.</p>
${e.share.url?`
<h2>Taktiken mit kurzem Link teilen</h2>
<p>Klickst du im Taktik-Editor auf „Link kopieren“ oder „Gruppe starten“, wird diese Taktik auf einem Server gespeichert, damit der Link kurz bleibt und deine Änderungen dort ankommen. <strong>Ohne diesen Klick wird nichts übertragen.</strong> Gespeichert werden die Map, Figuren, Zeichnungen, Texte und Namen aus der Taktik, das Datum und eine zufällige Kennung. Trag keine Namen oder Texte ein, die nicht jeder mit dem Link sehen darf. Übernimmst du einen Moment aus einer Demo ins Taktikboard, stehen darin auch die Spielernamen aus dem Match.</p>
<p>Wer den Link hat, kann die Taktik lesen. Ändern und löschen kann sie nur der Browser, in dem du sie geteilt hast, in einer Gruppe auch die anderen Mitglieder. Mit „Nicht mehr teilen“ oder wenn du die Taktik löschst, verschwindet sie auch vom Server. Wird ein Link ein Jahr lang nicht geöffnet, wird die Taktik gelöscht.</p>
<p>Beim Teilen und Öffnen sieht der Server deine IP-Adresse. Gegen Missbrauch zählt er, wie viele Links von einem Anschluss am Tag entstehen. Dafür speichert er die IP-Adresse nur als verschlüsselte Prüfsumme und löscht sie, sobald an einem späteren Tag wieder jemand teilt.</p>
<p>Der Server steht in der EU. Betreiber ist Supabase Pte. Ltd., 65 Chulia Street #38-02/03, OCBC Centre, Singapur 049513, in meinem Auftrag (Art. 28 DSGVO). Für Betrieb und Hilfe können auch Mitarbeiter in Singapur und den USA zugreifen, abgesichert durch die Standardvertragsklauseln der EU. Rechtsgrundlage ist, dass du das Teilen selbst auslöst (Art. 6 Abs. 1 lit. b DSGVO), beim Schutz vor Missbrauch mein berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO). Mehr dazu in der <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Supabase</a>.</p>
<h2>Zusammen planen in einer Gruppe</h2>
<p>Startest du eine Gruppe oder öffnest du einen Gruppen-Link, verbindet sich dein Browser mit demselben Server. Er gibt sofort an die anderen in der Gruppe weiter, was du an der Taktik änderst, wohin du auf der Map zeigst und welchen Namen du dir gibst. Einen Namen musst du nicht angeben. Auf dem Server gespeichert wird davon nur die Taktik selbst.</p>
<p>Wer den Gruppen-Link hat, kann mitmachen, die Taktik lesen und sie ändern. Jedes Mitglied behält eine Kopie im eigenen Browser, auch wenn die Gruppe beendet wird. Vom Server verschwindet die Taktik, wenn der Browser, in dem die Gruppe gestartet wurde, sie beendet. Für Betreiber und Rechtsgrundlage gilt dasselbe wie im Abschnitt davor.</p>
<p>Verletzt eine geteilte Taktik deine Rechte oder steht etwas Beleidigendes darin? Schick mir den Link per E-Mail, dann lösche ich sie.</p>`:``}

${e.faceit?`
<h2>Deine FACEIT-Matches anzeigen</h2>
<p>Verknüpfst du auf der Seite „Demo-Analyse“ deinen FACEIT-Namen, fragt dein Browser direkt bei FACEIT nach deinen letzten Matches. <strong>Ohne diese Verknüpfung wird nichts an FACEIT übertragen.</strong> FACEIT sieht dabei deine IP-Adresse, die Kennung deines Browsers, den eingegebenen Namen und dass die Anfrage von CSTilt.com kommt. Abgerufen werden öffentliche Angaben zu diesem Spieler: Map, Ergebnis, Kills, Tode und Zeitpunkt. Ich bekomme davon nichts. Gib nur deinen eigenen Namen ein oder einen, mit dessen Nutzung die Person einverstanden ist.</p>
<p>Dein Browser speichert den Namen, die Spielerkennung von FACEIT und welche deiner Demos zu welchem Match gehört. Solange du verknüpft bist, fragt er beim Öffnen der Seite neu nach. Mit „Trennen“ löschst du das alles. „Herunterladen“ öffnet die Seite des Matches bei FACEIT, dort gilt deren Datenschutzerklärung.</p>
<p>Anbieter ist die ESL FACEIT Group Limited, Millbank Tower 25th Floor, 21-24 Millbank, London SW1P 4QP, Großbritannien. Für Großbritannien gibt es einen Angemessenheitsbeschluss der EU-Kommission. Rechtsgrundlage ist, dass du die Abfrage selbst auslöst (Art. 6 Abs. 1 lit. b DSGVO). Mehr dazu in der <a href="https://corporate.faceit.com/privacy/" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von FACEIT</a> (Englisch).</p>`:``}

<h2>CSTilt-Karte und Browser-Erweiterung</h2>
<p>Was du auf der Seite „CSTilt-Karte“ einträgst, bleibt in deinem Browser. Kopierst du den Link, steckt der ganze Inhalt der Karte in der Adresse hinter dem Zeichen #. Diesen Teil schickt der Browser nicht an den Server, ich speichere davon nichts. Setzt du den Link zum Beispiel in dein Steam-Profil, kann ihn jeder lesen, der dein Profil sieht. Trag nur ein, was öffentlich sein darf. Entfernst du den Link dort, ist auch die Karte weg.</p>
<p>Die Browser-Erweiterung „CSTilt Card“ ist freiwillig. Sie läuft nur auf Profilseiten von steamcommunity.com und erst, nachdem du sie eingeschaltet hast. Dann liest sie die Links auf dem geöffneten Profil. Ist eine CSTilt-Karte dabei, zeigt sie die Karte an. <strong>Das passiert nur auf deinem Gerät. Sie sammelt nichts und sendet nichts</strong>, weder an mich noch an andere. In deinem Browser merkt sie sich nur, ob sie eingeschaltet ist. Klickst du auf „Copy crosshair“, legt sie den Code in deine Zwischenablage.</p>

<h2>Einstellungen in deinem Browser</h2>
<p>Die Seite merkt sich im lokalen Speicher deines Browsers: Sprache, Anzeige von Namen, Schüssen, Flugbahnen, Killfeed und Graph, Voice-Chat an oder aus und seine Lautstärke, deine ausgewählten Spielernamen, die Seite und die Spielernamen aus deinen Taktiken, deinen Namen für Gruppen, den Entwurf deiner CSTilt-Karte${e.faceit?`, deinen FACEIT-Namen`:``}${e.analytics?` und deine Entscheidung zu Cookies`:``}${e.counter?` und ob du die Zählung der Besuche ausgeschaltet hast`:``}. Diese Angaben bleiben auf deinem Gerät, nur deinen Namen für Gruppen sehen die anderen, solange du in einer bist. Sie sind nötig, damit die Seite so funktioniert, wie du sie eingestellt hast (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst sie jederzeit über deinen Browser löschen.</p>

<h2>Hosting</h2>
<p>Die Seite liegt bei GitHub Pages, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf überträgt dein Browser technisch notwendige Daten, vor allem deine IP-Adresse. GitHub speichert die IP-Adressen von Besuchern aus Sicherheitsgründen. Auf diese Protokolle habe ich keinen Zugriff.</p>
<p>Rechtsgrundlage ist mein berechtigtes Interesse, die Seite sicher und zuverlässig bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO). Die Übermittlung in die USA stützt sich auf das EU-US Data Privacy Framework, nach dem GitHub zertifiziert ist. Mehr dazu in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a>.</p>
${e.counter?`
<h2>Besuche zählen mit GoatCounter</h2>
<p>Ich möchte wissen, wie viele Menschen CSTilt.com nutzen und woher sie kommen. Dafür verwende ich GoatCounter, einen Dienst von Martin Tournoij in Irland. Die Server stehen bei der Hetzner Online GmbH in Deutschland und Finnland. <strong>Es wird kein Cookie gesetzt.</strong></p>
<p>Öffnest du eine Seite, schickt dein Browser an GoatCounter: welche Seite es ist, die Website, von der du kommst, und wenn der Link eine Kennung enthält (zum Beispiel <span class="nb">?ref=discord</span>), auch diese. Öffnest du eine Demo, wird nur gezählt, dass es passiert ist. Der Inhalt der Demo, Spielernamen, Zeichnungen und Links zu Taktiken gehören nicht dazu. Wie bei jeder Verbindung sieht der Server außerdem deine IP-Adresse und die Kennung deines Browsers.</p>
<p>Daraus bestimmt GoatCounter Browser, Betriebssystem und Land, in den USA, Russland und China auch die Region. Gespeichert werden nur Summen, zum Beispiel „40 Besuche mit Firefox an diesem Tag“. Damit ein Besuch nicht mehrfach zählt, hält der Server IP-Adresse und Browser-Kennung bis zu 8 Stunden im Arbeitsspeicher. Dauerhaft gespeichert werden sie laut GoatCounter nicht.</p>
<p>Rechtsgrundlage ist mein berechtigtes Interesse zu sehen, ob und wie die Seite genutzt wird (Art. 6 Abs. 1 lit. f DSGVO). Mehr dazu in der <a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von GoatCounter</a> (Englisch).</p>
<p><strong>Du möchtest nicht gezählt werden?</strong> Dann schalte die Zählung hier aus. Das gilt für diesen Browser, bis du sie wieder einschaltest oder seine Daten löschst. Sendet dein Browser das Signal „Global Privacy Control“, zähle ich dich ohnehin nicht.</p>
<p class="row count"><button type="button" class="btn" data-nocount data-off="Zählung ausschalten" data-on="Zählung wieder einschalten"></button> <span class="fine" role="status" data-nocount-now data-on="Deine Besuche werden gezählt." data-off="In diesem Browser wird nichts gezählt." data-signal="Dein Browser sendet „Global Privacy Control“, deshalb wird hier nichts gezählt."></span></p>`:``}
${e.analytics?`
<h2>Besucher zählen mit Google Analytics</h2>
<p>Ich möchte wissen, wie viele Menschen CSTilt.com nutzen. Dafür verwende ich Google Analytics 4 der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. <strong>Das passiert nur, wenn du zustimmst.</strong> Vorher wird nichts von Google geladen und kein Cookie gesetzt.</p>
<p>Stimmst du zu, verarbeitet Google: den Aufruf der Seite, Uhrzeit und Dauer, die Seite, von der du kommst, Browser, Betriebssystem, Gerätetyp, Sprache, einen ungefähren Standort und die Angabe, dass eine Demo geöffnet wurde. Der Inhalt der Demo und Spielernamen gehören nicht dazu. Deine IP-Adresse wird laut Google nicht gespeichert. Werbefunktionen sind abgeschaltet.</p>
<table><thead><tr><th>Cookie</th><th>Zweck</th><th>Dauer</th></tr></thead><tbody><tr><td>_ga</td><td>unterscheidet Besucher mit einer zufälligen Nummer</td><td>6 Monate</td></tr><tr><td>_ga_${e.analytics.slice(2)}</td><td>merkt sich den laufenden Besuch</td><td>6 Monate</td></tr></tbody></table>
<p>Google löscht die Daten zu einzelnen Besuchern nach 2 Monaten. Rechtsgrundlage ist deine Einwilligung (§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO). Google kann Daten auch in den USA verarbeiten, die Übermittlung stützt sich auf das EU-US Data Privacy Framework. Mehr dazu in der <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a>.</p>
<p>Du kannst deine Zustimmung jederzeit für die Zukunft widerrufen. Die Cookies werden dann gelöscht. <button type="button" class="btn" data-cookies>Cookie-Einstellungen öffnen</button></p>`:``}
${e.trade||e.paypal?`
<h2>Links zum Unterstützen</h2>
<p>${e.trade&&e.paypal?`Zu Steam und PayPal führen`:`Zu ${e.trade?`Steam`:`PayPal`} führt`} nur ${e.trade&&e.paypal?`einfache Links`:`ein einfacher Link`}. Erst wenn du darauf klickst, öffnet sich die andere Seite, und dort gilt deren Datenschutzerklärung. Das gilt auch für das Steam-Symbol oben auf der Seite, es führt zu meiner Steam-Gruppe, ${e.discord?`für das Discord-Symbol daneben, es führt zum Discord-Server von CSTilt, `:``}und für die Links zu den Kanälen auf der Seite „Partner“. Schickst du mir etwas, sehe ich die Angaben, die der Dienst mir anzeigt, zum Beispiel deinen Namen. Ich verwende sie nur, um die Zuwendung zuzuordnen.</p>`:``}

<h2>Wenn du mir schreibst</h2>
<p>Schreibst du mir eine E-Mail, verarbeite ich deine Adresse und deine Nachricht, um dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO). Ich lösche sie, wenn die Sache erledigt ist und keine gesetzliche Pflicht dagegen spricht.</p>

<h2>Deine Rechte</h2>
<p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit (Art. 15 bis 20 DSGVO). <strong>Einer Verarbeitung, die auf einem berechtigten Interesse beruht, kannst du widersprechen (Art. 21 DSGVO).</strong> Eine E-Mail an mich genügt.</p>
<p>Du kannst dich auch bei einer Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover.</p>
<p class="fine">Stand: 1. Januar 2027</p>`,n=(e,t)=>`
<h1>Quellen</h1>
<p class="lead">Woher die Zahlen im Sens Converter kommen und wie sie gerechnet sind.</p>

<h2>Einstellungen der Pros</h2>
<p>DPI und Sensitivity der CS2-Profis stammen aus der <a href="https://liquipedia.net/counterstrike/List_of_player_mouse_settings" target="_blank" rel="noopener noreferrer">Liste der Maus-Einstellungen auf Liquipedia</a>${e&&`, Stand ${e}`}. Die Liste steht unter der Lizenz <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>. Ich habe daraus die aktiven Spieler ausgewählt und die eDPI (DPI mal Sensitivity) neu berechnet. Die <a href="./pros.json" target="_blank">bearbeitete Liste</a> steht unter derselben Lizenz.</p>
<p>Einstellungen ändern sich, manche Angaben können älter sein.</p>
<p>Die Reihenfolge der Teams folgt den <a href="https://github.com/ValveSoftware/counter-strike_regional_standings" target="_blank" rel="noopener noreferrer">Valve Regional Standings</a>${t&&` vom ${t}`}.</p>

<h2>Umrechnung</h2>
<p>Jedes Spiel dreht dich pro Mausschritt um einen festen Winkel. Daraus ergibt sich, wie weit du die Maus für eine volle Drehung bewegst. Diese Strecke bleibt beim Umrechnen gleich. Die Werte der Spiele habe ich aus mehreren Quellen abgeglichen. Steht „Richtwert“ dabei, stammen sie aus Messungen der Community.</p>
<p>Das Ergebnis gilt für die normale Sicht ohne Zoom und ist auf das gerundet, was das Spiel annimmt.</p>
<p>Rechnest du Auflösung und Sichtfeld ein, passt der Rechner die Sensitivity so an, dass sich das Bild am Fadenkreuz in beiden Spielen seitlich gleich schnell bewegt. Er geht dabei von einem Monitor in 16:9 oder breiter aus.</p>

<h2>Crosshairs</h2>
<p>Die Map-Bilder auf der Crosshair-Seite zeigen Counter-Strike 2. Das Spiel und seine Inhalte gehören der Valve Corporation. Die Crosshairs unter „Fertig zum Kopieren“ habe ich selbst zusammengestellt. Gelesen und geschrieben werden die Codes mit dem offenen Paket <a href="https://github.com/akiver/csgo-sharecode" target="_blank" rel="noopener noreferrer">csgo-sharecode</a>.</p>
<p>Lädst du einen eigenen Screenshot, bleibt er in deinem Browser.</p>

<h2>Namen</h2>
<p>Die Namen der Spiele und Teams gehören ihren Inhabern. Die Bilder auf der Seite „Über mich“ sind Screenshots meiner eigenen Profile bei Steam, FACEIT und in CS2. CSTilt.com ist unabhängig und nicht mit ihnen verbunden.</p>
<p>Das Steam-Symbol oben auf der Seite führt zu meiner Steam-Gruppe. Steam und das Steam-Logo sind Marken und/oder eingetragene Marken der Valve Corporation in den USA und/oder anderen Ländern. Discord und das Discord-Symbol sind Marken von Discord Inc. YouTube und das YouTube-Symbol sind Marken von Google LLC.</p>`;export{e as imprint,t as privacy,n as sources};