__Is Live Dashboard free?__

Yes. Live Dashboard is free. Admins and super users see short tips on other Feinwerk offers in Matomo's interface; one line in Matomo's configuration file switches them off.

__Where do I find it?__

Under Visitors › Live Dashboard for every website you can view. For your dashboards, add the widgets of the category Live Dashboard.

__How current are the numbers?__

Visitors active now and the latest visits update every 10 seconds, the numbers and lists of the last 3 to 60 minutes every minute, and today's totals and lists every 5 minutes. When the database is busy and numbers get older, the dashboard says how old they are.

__Does Live Dashboard slow down my Matomo?__

Everyone who watches the same website shares one calculation; each further viewer adds only a short request every 10 seconds. Every database read has a time limit, and on heavy traffic the lists use a sample. In our load test with 1,000 new visits per minute, 50 viewers needed about 4 % of one database CPU core, and tracking was not slower.

__Why is there no "Today" among the time windows on one of my websites?__

For "Today" the live dashboard reads every visit and every action since midnight, so it offers this choice only where that is no burden for your database: up to 25,000 visits and 50,000 actions on that day. Busier websites have the windows of 3 to 60 minutes and Matomo's own reports for today, one click away from each page, channel, campaign and goal. On a very busy database the choice can also be missing for a while, for example after midnight.

__What do "estimated" next to a list and "≈" before a number mean?__

On very busy websites the lists and the map are calculated from a sample of the visits and scaled up; they then say "estimated". The page views of the time window and the new visits per minute of the bar chart can be estimated the same way and then show "≈" before the number. Visits, the visitors active now, conversions and revenue always stay exact.

__Who can see the live dashboard?__

Everybody with view access to a website. The latest visits follow Matomo's own settings: they are hidden when the visits log is switched off for the website or the whole Matomo, or when Matomo rounds report numbers for privacy.

__Why is a city missing on the map?__

The map shows a city only from 3 visits in the time window, so single visits cannot be traced. Regions and cities also need Matomo's geolocation with a location database.

__Which time zone does "today" use?__

The time zone of the website in Matomo: today starts at midnight there.

__Why do I not see the comparison with last week?__

Today's visits are compared with the same weekday last week up to the same time of day. The comparison needs the raw data of that whole day, so it is missing in the first week of a website and where Matomo deletes raw data after a few days. It is also left out in the first half hour after midnight, while the database is busy, and when fewer than 20 visits came by this time last week (200 where Matomo rounds report numbers for privacy), because a handful of visits would then change the percentage a lot.

__Can I show it on a wall display?__

Yes. Full screen on the Live Dashboard page shows the board without Matomo's menus, with the name of the website at the top.

__Does it work on large Matomo instances?__

Yes. If your Matomo uses a reader database, Live Dashboard reads from it. For very large instances, the documentation lists the options that reduce the load further.

__Where do I find more Feinwerk plugins?__

Install Feinwerk Connector from the Matomo Marketplace. It lists all Plugins for Matomo by Feinwerk, free and paid, and installs and updates them with one click.
