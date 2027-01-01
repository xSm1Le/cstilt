var e=`<p class="fine">This is a translation. The German version is the binding one.</p>`,t=()=>`
<h1>Legal notice</h1>
<h2>Information according to § 5 DDG (Germany)</h2>
<p>Bastian Meese<br>Goethestraße 25<br>26757 Borkum<br>Germany</p>
<h2>Contact</h2>
<p>Email: <a href="mailto:Bastian.Meese@web.de">Bastian.Meese@web.de</a></p>
<h2>Responsible for the content</h2>
<p>Bastian Meese, address as above</p>
<h2>Trademarks</h2>
<p>CSTilt.com is a private, independent project. It is not affiliated with Valve or FACEIT, and neither of them supports or reviews it. Counter-Strike, CS2 and Steam are trademarks of Valve Corporation. The maps on this site are drawn by hand.</p>
<h2>Font and software</h2>
<p>CSTilt.com uses open source work by others. Their licenses are in the <a href="./licenses.txt" target="_blank">license overview</a>.</p>
<p>Questions, bugs or ideas? Send me an email.</p>${e}`,n=t=>`
<h1>Privacy policy</h1>
<p class="lead">In short: your demos never leave your device. ${t.analytics?`Visitors are only counted if you agree.`:t.counter?`This site sets no cookies. I count visits without storing who you are.`:`This site sets no cookies and does not count visitors.`}</p>

<h2>Who is responsible</h2>
<p>Bastian Meese, Goethestraße 25, 26757 Borkum, Germany<br>Email: <a href="mailto:Bastian.Meese@web.de">Bastian.Meese@web.de</a></p>

<h2>Your demos and matches</h2>
<p>When you open a demo, your browser reads it directly on your device. Neither the demo nor player names or your drawings are sent to me or anyone else.</p>
<p>So that you can find a match again, your browser stores the converted replay and your drawings on your device. You can delete them one by one or all at once on the home page and the “Demo review” page. An exported match contains the player names from the demo. Only share such files if the others are fine with it.</p>
<p>Some demos, for example from FACEIT, contain the voice chat of the match. Your browser plays it and stores it together with the match on your device. The voices are not transmitted and are not part of exported files. If you delete the match, they are gone as well. Do not record or publish other people’s voices unless they have agreed to it.</p>
<p>Tactics you build on the “Tactics” page are also stored by the browser on your device only. ${t.share.url?`Short links and groups are exceptions, see the next sections. A long link or a saved file contains the whole tactic as`:`If you copy a link to a tactic, its whole content is`} part of the address, after the # sign. The browser does not send this part to the server. Anyone who has the link can read the tactic, including the names you entered.</p>
${t.share.url?`
<h2>Sharing tactics with a short link</h2>
<p>When you click “Copy link” or “Start group” in the tactics editor, that tactic is stored on a server so that the link stays short and your changes reach it. <strong>Without this click nothing is sent.</strong> Stored are the map, players, drawings, texts and names from the tactic, the date and a random ID. Do not enter names or texts that not everyone with the link may see. If you copy a moment from a demo to the tactics board, it also contains the player names from that match.</p>
<p>Anyone who has the link can read the tactic. Only the browser you shared it from can change or delete it, and in a group also the other members. If you choose “Stop sharing” or delete the tactic, it also disappears from the server. If a link is not opened for a year, the tactic is deleted.</p>
<p>When you share or open a link, the server sees your IP address. To prevent abuse it counts how many links are created per connection and day. For this it keeps the IP address only as an encrypted checksum, and deletes it as soon as someone shares again on a later day.</p>
<p>The server is located in the EU. It is run by Supabase Pte. Ltd., 65 Chulia Street #38-02/03, OCBC Centre, Singapore 049513, on my behalf (Art. 28 GDPR). Staff in Singapore and the USA may have access for operation and support, covered by the EU Standard Contractual Clauses. The legal basis is that you start the sharing yourself (Art. 6 (1) (b) GDPR), and for protection against abuse my legitimate interest (Art. 6 (1) (f) GDPR). See the <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">Supabase privacy policy</a>.</p>
<h2>Planning together in a group</h2>
<p>When you start a group or open a group link, your browser connects to the same server. It immediately passes on to the others in the group what you change in the tactic, where you point on the map and the name you choose. You do not have to enter a name. Of this, only the tactic itself is stored on the server.</p>
<p>Anyone with the group link can join in, read the tactic and change it. Every member keeps a copy in their own browser, even after the group has ended. The tactic disappears from the server when the browser that started the group ends it. The operator and the legal basis are the same as in the section above.</p>
<p>Does a shared tactic violate your rights or contain something offensive? Send me the link by email and I will delete it.</p>`:``}

${t.faceit?`
<h2>Showing your FACEIT matches</h2>
<p>If you link your FACEIT name on the “Demo review” page, your browser asks FACEIT directly for your latest matches. <strong>Without linking, nothing is sent to FACEIT.</strong> FACEIT then sees your IP address, your browser’s identifier, the name you entered and that the request comes from CSTilt.com. What comes back is public information about that player: map, result, kills, deaths and time. I receive none of it. Only enter your own name, or one whose owner agrees to it.</p>
<p>Your browser stores the name, the FACEIT player ID and which of your demos belongs to which match. While you are linked, it asks again whenever you open the page. “Unlink” deletes all of this. “Download” opens the match page at FACEIT, where their privacy policy applies.</p>
<p>The provider is ESL FACEIT Group Limited, Millbank Tower 25th Floor, 21-24 Millbank, London SW1P 4QP, United Kingdom. The European Commission has adopted an adequacy decision for the United Kingdom. The legal basis is that you start the request yourself (Art. 6 (1) (b) GDPR). More in the <a href="https://corporate.faceit.com/privacy/" target="_blank" rel="noopener noreferrer">FACEIT privacy policy</a>.</p>`:``}

<h2>CSTilt card and browser extension</h2>
<p>What you enter on the “CSTilt card” page stays in your browser. If you copy the link, the whole content of the card is part of the address, after the # sign. The browser does not send this part to the server, and I store none of it. If you put the link on your Steam profile, for example, anyone who can see your profile can read it. Only enter what may be public. If you remove the link there, the card is gone as well.</p>
<p>The browser extension “CSTilt Card” is optional. It only runs on profile pages of steamcommunity.com, and only after you have turned it on. It then reads the links on the profile you opened. If one of them is a CSTilt card, it shows the card. <strong>This happens on your device only. It collects nothing and sends nothing</strong>, neither to me nor to anyone else. In your browser it only remembers whether it is turned on. When you click “Copy crosshair”, it puts the code on your clipboard.</p>

<h2>Settings in your browser</h2>
<p>The site keeps the following in your browser’s local storage: language, whether names, shots, grenade paths, the kill feed and the graph are shown, voice chat on or off and its volume, the player names you selected, the side and player names from your tactics, your name for groups, the draft of your CSTilt card${t.faceit?`, your FACEIT name`:``}${t.analytics?` and your decision about cookies`:``}${t.counter?` and whether you turned off visit counting`:``}. This stays on your device, except that the others see your name for groups while you are in one. It is needed for the site to work the way you set it up (§ 25 (2) no. 2 TDDDG). You can delete it in your browser at any time.</p>

<h2>Hosting</h2>
<p>The site is hosted on GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When you visit, your browser sends technically necessary data, above all your IP address. GitHub stores visitors’ IP addresses for security purposes. I have no access to these logs.</p>
<p>The legal basis is my legitimate interest in providing the site securely and reliably (Art. 6 (1) (f) GDPR). The transfer to the USA is based on the EU-US Data Privacy Framework, under which GitHub is certified. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub privacy statement</a>.</p>
${t.counter?`
<h2>Counting visits with GoatCounter</h2>
<p>I would like to know how many people use CSTilt.com and where they come from. For this I use GoatCounter, a service run by Martin Tournoij in Ireland. The servers are at Hetzner Online GmbH in Germany and Finland. <strong>No cookie is set.</strong></p>
<p>When you open a page, your browser tells GoatCounter which page it is, the website you came from and, if the link contains a tag (for example <span class="nb">?ref=discord</span>), that tag. When you open a demo, only the fact that it happened is counted. The content of the demo, player names, drawings and links to tactics are not included. As with any connection, the server also sees your IP address and your browser’s identification.</p>
<p>From this GoatCounter determines the browser, operating system and country, in the USA, Russia and China also the region. Only totals are stored, for example “40 visits with Firefox on this day”. So that a visit is not counted several times, the server keeps the IP address and browser identification in memory for up to 8 hours. According to GoatCounter they are not stored permanently.</p>
<p>The legal basis is my legitimate interest in seeing whether and how the site is used (Art. 6 (1) (f) GDPR). See the <a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener noreferrer">GoatCounter privacy policy</a>.</p>
<p><strong>You do not want to be counted?</strong> Turn off counting here. This applies to this browser until you turn it on again or delete its data. If your browser sends the “Global Privacy Control” signal, I do not count you anyway.</p>
<p class="row count"><button type="button" class="btn" data-nocount data-off="Turn off counting" data-on="Turn counting on again"></button> <span class="fine" role="status" data-nocount-now data-on="Your visits are counted." data-off="Nothing is counted in this browser." data-signal="Your browser sends “Global Privacy Control”, so nothing is counted here."></span></p>`:``}
${t.analytics?`
<h2>Counting visitors with Google Analytics</h2>
<p>I would like to know how many people use CSTilt.com. For this I use Google Analytics 4 by Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. <strong>This only happens if you agree.</strong> Before that, nothing is loaded from Google and no cookie is set.</p>
<p>If you agree, Google processes: the visit itself, its time and duration, the page you came from, browser, operating system, device type, language, an approximate location, and the fact that a demo was opened. The content of the demo and player names are not included. According to Google, your IP address is not stored. Advertising features are switched off.</p>
<table><thead><tr><th>Cookie</th><th>Purpose</th><th>Duration</th></tr></thead><tbody><tr><td>_ga</td><td>tells visitors apart by a random number</td><td>6 months</td></tr><tr><td>_ga_${t.analytics.slice(2)}</td><td>remembers the current visit</td><td>6 months</td></tr></tbody></table>
<p>Google deletes data about individual visitors after 2 months. The legal basis is your consent (§ 25 (1) TDDDG, Art. 6 (1) (a) GDPR). Google may also process data in the USA; the transfer is based on the EU-US Data Privacy Framework. See the <a href="https://policies.google.com/privacy?hl=en" target="_blank" rel="noopener noreferrer">Google privacy policy</a>.</p>
<p>You can withdraw your consent at any time for the future. The cookies are then deleted. <button type="button" class="btn" data-cookies>Open cookie settings</button></p>`:``}
${t.trade||t.paypal?`
<h2>Support links</h2>
<p>${t.trade&&t.paypal?`Steam and PayPal are only linked with plain links`:`${t.trade?`Steam`:`PayPal`} is only linked with a plain link`}. The other site only opens when you click, and its own privacy policy applies there. This is also true for the Steam symbol at the top of the page, which leads to my Steam group, ${t.discord?`for the Discord symbol next to it, which leads to the CSTilt Discord server, `:``}and for the links to the channels on the “Partners” page. If you send me something, I see the details the service shows me, such as your name. I only use them to know who it came from.</p>`:``}

<h2>If you write to me</h2>
<p>If you send me an email, I process your address and your message in order to reply (Art. 6 (1) (f) GDPR). I delete them once the matter is settled, unless the law requires me to keep them.</p>

<h2>Your rights</h2>
<p>You have the right to access, rectification, erasure, restriction of processing and data portability (Art. 15 to 20 GDPR). <strong>You can object to processing that is based on a legitimate interest (Art. 21 GDPR).</strong> An email to me is enough.</p>
<p>You can also complain to a supervisory authority, for example the State Commissioner for Data Protection of Lower Saxony, Prinzenstraße 5, 30159 Hannover, Germany.</p>
<p class="fine">Last updated: 1 January 2027</p>${e}`,r=(e,t)=>`
<h1>Sources</h1>
<p class="lead">Where the numbers in the sens converter come from and how they are calculated.</p>

<h2>Pro settings</h2>
<p>DPI and sensitivity of the CS2 pros come from the <a href="https://liquipedia.net/counterstrike/List_of_player_mouse_settings" target="_blank" rel="noopener noreferrer">list of player mouse settings on Liquipedia</a>${e&&`, as of ${e}`}. The list is licensed under <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>. I selected the active players from it and recalculated the eDPI (DPI times sensitivity). The <a href="./pros.json" target="_blank">edited list</a> is available under the same licence.</p>
<p>Settings change, and some entries may be older.</p>
<p>The order of the teams follows the <a href="https://github.com/ValveSoftware/counter-strike_regional_standings" target="_blank" rel="noopener noreferrer">Valve Regional Standings</a>${t&&` of ${t}`}.</p>

<h2>Conversion</h2>
<p>Every game turns you by a fixed angle for each mouse step. That gives the distance you move the mouse for a full turn, and this distance stays the same when you convert. I cross-checked the values of the games against several sources. Where it says “approximate”, they come from community measurements.</p>
<p>The result is for the normal view without a scope, rounded to what the game accepts.</p>
<p>If you include resolution and field of view, the converter adjusts the sensitivity so that the picture at the crosshair moves sideways equally fast in both games. It assumes a monitor in 16:9 or wider.</p>

<h2>Crosshairs</h2>
<p>The map pictures on the crosshair page show Counter-Strike 2. The game and its content belong to Valve Corporation. I put together the crosshairs under “Ready to use” myself. The codes are read and written with the open source package <a href="https://github.com/akiver/csgo-sharecode" target="_blank" rel="noopener noreferrer">csgo-sharecode</a>.</p>
<p>If you load your own screenshot, it stays in your browser.</p>

<h2>Names</h2>
<p>The names of the games and teams belong to their owners. The pictures on the “About me” page are screenshots of my own profiles on Steam, FACEIT and in CS2. CSTilt.com is independent and not affiliated with them.</p>
<p>The Steam symbol at the top of the page leads to my Steam group. Steam and the Steam logo are trademarks and/or registered trademarks of Valve Corporation in the U.S. and/or other countries. Discord and the Discord icon are trademarks of Discord Inc. YouTube and the YouTube icon are trademarks of Google LLC.</p>`;export{t as imprint,n as privacy,r as sources};