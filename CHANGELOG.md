# Changelog

## 5.2.2

Changed

- When Matomo stops answering, the live dashboard says so after about 15 seconds instead of a minute, and from when the
  numbers on the screen are.
- Amounts from 100,000 on are shown without cents, so they stay on one line.
- Where the latest visits have little room, as in very narrow dashboard widgets, they leave out the number of actions,
  so country and source are readable. On a dashboard their title appears once instead of twice.
- The map widget shows the countries beside the map once it is half a dashboard wide, so it is about half as high.
- The legend of the map is shorter: the colour scale stands between "few" and "many".
- After a thumb down the thanks ends with a link to write to us. After a vote by keyboard the focus moves to the link.
- Tips in dashboard widgets have three lines instead of two, so less of them is cut.

Fixed

- A map that did not load is requested again with the next numbers; reloading the page is no longer needed. While the
  map of a country takes long, the world map stands in, and the map of the last country no longer appears under the name
  of the next one.
- City names on the map also stand above their point, so on small maps they no longer cover several other cities or
  a bigger one. Names are no longer cut at the edge of the map.
- Key numbers in two columns no longer leave a gap, and the overview widget has no extra space at the bottom.
- On phones the red dot of a lost connection keeps its shape, and the text of the button beside it stays on one line.
- In dark mode the small print in the tips on paid Feinwerk plugins and the focus frames are easier to see.

## 5.2.1

Changed

- The key numbers have their frames back: every number stands in its own card again, still grouped by the time window
  and today. On most phones and in very narrow dashboard widgets name and number share one line.
- The comparison of today's visits is shorter, for example "+12% vs last week", so all cards keep a low height. It still
  counts the same weekday up to the same time; the tooltip names both and last week's number.
- Tips on paid Feinwerk plugins (only admins see them) name the free trial if this Matomo can start one, with the price
  beside it.

Fixed

- The legend of the map describes the colours so that it is right in dark mode too.
- The note that the numbers are late no longer sticks to the box below it.
- French, Italian and Spanish: the time of today's numbers reads as "data from 11:37", no longer as "today at 11:37".
- German: the note about a turned off visits log uses words that fit Matomo 5 and Matomo 6.

## 5.2.0

New

- Time window "Today" for the lists and the map: everything since midnight, updated every 5 minutes. It is offered on
  websites with up to 25,000 visits and 50,000 hits that day, so it never becomes a burden for the database.
- Start mark: click a minute in the bar chart, for example when a newsletter goes out, and the live dashboard shows the
  new visits since then beside the same time before, for up to an hour. The browser calculates it from the numbers it
  already has; the database is not asked.
- Pages, channels, campaigns, goals and orders are links: a click opens the matching Matomo report for today. The
  tooltip says so, and on touch screens the links have the link colour.
- Today's visits show how they compare with the same weekday last week at this time, for example "+12 % compared with
  last Tuesday at this time".
- Latest visits: the list always shows the ten newest visits of the last 7 days with their time, also when nobody is
  active right now; before, it was empty 5 minutes after the last action.
- On a website without visitors in the last hour, one note says so and leads admins to the tracking code.
- New API methods for AI assistants and scripts: `getLiveOverview` (key numbers of a time window and of today),
  `getLiveList` (one ranked list, such as pages, countries or channels) and `getLatestVisits`, with examples in the
  README. Wrong API parameters are answered with HTTP 400 and a message that names the allowed values.

Clearer

- Key numbers: one calm band in two groups, "Last 30 minutes" and "Today", instead of six cards.
- Dashboard widgets: one compact header row, about 50 px less per widget. The time window and the choice between URL and
  title now apply to every live widget on the page at once.
- The time window, URL or title and the event tabs are joined switches with an outlined choice, easy to use with the
  arrow keys. On phones and in narrow widgets the time window stays in one row, and the latest visits leave more room
  for country and source.
- The status line shows when the numbers were counted, not when Matomo answered, and says how old they are when a busy
  database leaves them older than usual. Times are shown in the website's time zone.
- Until the first numbers arrive, the board shows quiet placeholders instead of zeros and "nobody is active".
- With a segment chosen, a short line says that the live data always covers all visits; administrators also read that
  live views with segments will come with Live Dashboard Pro.
- The widget "Live: Latest visits" says why it stays empty when the visits log is turned off or Matomo rounds the
  numbers of the website.
- Screen readers announce changes of the live status, waiting panels and rank changes in words, and no longer every
  update. The bars of past minutes are easier to see.
- Clearer texts in all five languages, with the quotation marks and spaces of each language.

Busy websites

- Visits of the time window stay exact, like the visitors active now, conversions and revenue. Page views from a sample
  show "≈" with the tooltip "estimated from a sample".
- After a slow calculation the board returns to exact lists and full detail as soon as the database has room again;
  before, it could stay on a sample for good.
- The samples are right on database clusters that number their rows in steps (for example Galera); before, lists could
  stay empty or show several times too much.
- Each update reads fewer rows. The hits since midnight, the heaviest read on large websites, are no longer counted.

Fixed

- The board no longer freezes after a lost connection: a request without an answer is given up after a minute and tried
  again, and the status says so meanwhile.
- Live widgets that were closed or reloaded on a dashboard stop asking Matomo for data.
- After local midnight, today's visits and revenue never show the numbers of the previous day.
- When the database is too slow for a complete update, numbers of an earlier one stay for five minutes at most, today's
  totals for about 25 minutes. Before, conversions and page views counted hours ago could look current. What is missing
  shows as loading, not as "no data".
- After a short interruption the map of a country can be opened again without reloading the page.
- With a separate reader database, a quiet website no longer looks delayed.
- The live map says what is missing: visits without a known region no longer read as a gap of the Matomo version, and
  they are no longer added to the regions of older maps. City names keep off the circles of other cities.
- Latest visits: the tooltip of a cut source shows the full source and its channel.
- Spanish and Italian numbers have their thousands separator from 1,000 on, as in Matomo's reports.
- The feedback question no longer shows for anonymous viewers, who cannot vote.
- Every Matomo page is a little lighter: the plugin sends its texts to the browser only on pages that can show the live
  board.

Tips and Feinwerk Connector

- Under the live dashboard the tip on the free Feinwerk Sentinel comes first, because it reports by itself when goals or
  tracking stop. The campaigns tip offers Feinwerk Campaign Manager and goes away once it is connected.
- "×" on the Feinwerk card in the dashboard widgets keeps the card place of the dashboard empty for 30 days.
- Installing the Feinwerk Connector: the button shows its progress and takes no second click, and after a failed
  activation the page shows the real state.

API changes

- `getSnapshot` no longer carries values that the live dashboard never showed: `actions` of the today part, `visits5`,
  `actions5`, `conversions5`, `revenue5`, `channelsNow` and `countriesNow` of the fast part, `convertedVisits` and
  `typesPartial` of the slow part.
- `getSnapshot` also carries `visitsLastWeek`, the lists of today, Matomo's ids for channel and device of the latest
  visits, and says why the latest visits are left out and whether Matomo rounds the numbers. `idSite` must be a whole
  number.
- `getSnapshot`: the new field `overdue` holds the age of the live numbers in seconds when a busy database left them
  older than usual, else 0. `delayed` is then true as well, not only while a reader database is behind.

## 5.1.1

- Full screen is now a small icon in the top right corner instead of a button with text.
- The caption of the bar chart stands centred under the bars.
- Narrow dashboard columns: the lists, the map and the key numbers stay inside the widget, and in Live: Overview the
  bar chart moves under the number of visitors active now.
- The note with the calculation time stands in a very small line of its own right under the status.
- The time window sits on the right: on the live dashboard page next to the full screen icon, and in the dashboard
  widgets too.
- Installing the Feinwerk Connector: where its files are already there but plugin administration is switched off, the
  page names the command that activates it. The tip about the connector appears only where Matomo can install it with
  one click.

## 5.1.0

- In French, Spanish and Italian too, besides English and German.
- The key numbers stand in cards, like those of Matomo's Visits Overview; "Visitors active now" is centred next to the
  bar chart.
- A small note after the status shows how long the last calculation took and whether the lists use a sample; it can be
  switched off in Matomo's General settings, section Feinwerk Live Dashboard.
- For super users while the Feinwerk Connector is not active: Administration, Feinwerk Plugins, "Install Feinwerk
  Connector" installs it from the Matomo Marketplace and activates it with one click (after Matomo's password check);
  where Matomo cannot install by itself, the page explains the manual way. `connector_installer = 0` in
  `[FeinwerkLiveDashboard]` hides the entry.

## 5.0.1

- New screenshots for the Matomo Marketplace: the whole live dashboard on one page and every widget in its full width.

## 5.0.0

First stable version, for Matomo 5 and Matomo 6.

- Live dashboard under Visitors: visitors active now, new visits per minute, key numbers and today's totals.
- Time window of 3, 10, 30 or 60 minutes for every list and key number.
- Latest visits with country, source, duration and actions, and fixed icons for goals, orders, abandoned carts and
  returning visitors (when the visits log is on).
- Live map: the country with the most visits with its regions and cities, and the world map to open any other
  country; city names never cover each other.
- Top lists for pages, channels, campaigns, campaign sources, countries, devices, goals and orders, events, downloads,
  outlinks and site search, with rank changes.
- Five dashboard widgets: Overview, Pages, Sources and goals, Latest visits and Map.
- Works on phones, in narrow dashboard columns, in full screen and in dark mode.
- Fast on busy websites: one shared calculation for all viewers, lists from a sample on heavy traffic while the key
  numbers stay exact, today's totals counted only for the minutes since the last update, and less detail by itself
  when the database is busy. The README section "Large instances" lists the options for very large Matomo instances.
- Under the live dashboard, one click tells us whether it shows your visitors correctly; `feedback = 0` in
  `[FeinwerkLiveDashboard]` switches the question off.
- Short tips on other Feinwerk offers for admins and super users: one line under the live dashboard, one small card
  in the Live Dashboard widgets on a dashboard and one banner on the start page of the administration. "×" hides a tip
  for 30 days; `promotions = 0` in `[FeinwerkLiveDashboard]` switches them off.
- The README describes the plugin for the Matomo Marketplace, with a FAQ and screenshots.
