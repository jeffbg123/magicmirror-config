/* MagicMirror² Config - Living Room Redesign
 * Drop this into ~/MagicMirror/config/config.js
 */
let config = {
	address: "localhost",
	port: 8080,
	basePath: "/",
	ipWhitelist: ["127.0.0.1", "::ffff:127.0.0.1", "::1"],

	useHttps: false,
	httpsPrivateKey: "",
	httpsCertificate: "",

	language: "en",
	locale: "en-US",
	logLevel: ["INFO", "LOG", "WARN", "ERROR"],
	timeFormat: 12,
	units: "imperial",

	modules: [
		{
			module: "alert",
		},
		{
			module: "updatenotification",
			position: "top_bar"
		},
		{
			module: "clock",
			position: "top_right",
			config: {
				showPeriod: true,
				showDate: true,
				dateFormat: "dddd, MMM D"
			}
		},

		// --- SPORTS SCOREBOARD ---
		{
			module: "MMM-MyScoreboard",
			position: "top_right",
			header: "Sports",
			config: {
				showLeagueSeparators: true,
				colored: true,
				viewStyle: "smallLogos",
				rolloverHours: 10,
				sports: [
					{
						league: "NFL",
						teams: ["CHI"] // Bears
					},
					{
						league: "MLB",
						teams: ["BOS", "CHC"] // Red Sox, Cubs
					},
					{
						league: "NBA",
						teams: ["BOS", "CHI"] // Celtics, Bulls
					},
					{
						league: "NHL",
						teams: ["CHI"] // Blackhawks
					}
				]
			}
		},

		// --- DATA SOURCE: GOOGLE CALENDARS (Color-coded per calendar) ---
		{
			module: "calendar",
			config: {
				broadcastPastEvents: true,
				maximumEntries: 1000,
				calendars: [
					{
						symbol: "calendar-check",
						url: "https://calendar.google.com/calendar/ical/jeffbg123%40gmail.com/private-c81ecdc976638879d8c11f47df00d6ac/basic.ics",
						name: "Jeff",
						color: "#38bdf8", // Sky blue
					},
					{
						symbol: "users",
						url: "https://calendar.google.com/calendar/ical/family01355817058787546498%40group.calendar.google.com/private-b1d6f66308915cf06013e193dfa59c47/basic.ics",
						name: "Family",
						color: "#fb923c", // Warm orange
					},
					{
						symbol: "heart",
						url: "https://calendar.google.com/calendar/ical/9nug7iuodfon0pe9du042e2gqc%40group.calendar.google.com/private-54937f7606c305246cb12ad7bfd4bb36/basic.ics",
						name: "JeffJessy",
						color: "#34d399", // Emerald
					}
				]
			}
		},

		// --- WEATHER MODULES ---
		{
			module: "weather",
			position: "bottom_right",
			config: {
				weatherProvider: "openmeteo",
				type: "current",
				lat: 41.9213, // Chicago
				lon: -87.6888
			}
		},
		{
			module: "weather",
			position: "bottom_right",
			header: "Next Hours",
			config: {
				weatherProvider: "openmeteo",
				type: "hourly",
				maxEntries: 7,
				showPrecipitationProbability: true,
				fade: false,
				lat: 41.9213, // Chicago
				lon: -87.6888
			}
		},
		{
			module: "weather",
			position: "bottom_right",
			header: "Forecast",
			config: {
				weatherProvider: "openmeteo",
				type: "forecast",
				maxNumberOfDays: 3,
				fade: false,
				lat: 41.9213, // Chicago
				lon: -87.6888
			}
		},

		// --- AGENDA VIEW ---
		{
			module: "MMM-CalendarExt3Agenda",
			position: "top_left",
			header: "Upcoming Schedule",
			config: {
				slotCount: 7,
				showMiniMonthCalendar: false,
				startDayIndex: 0,
				endDayIndex: 7,
				calendarSet: ["Jeff", "Family", "JeffJessy"],
				sort: "date",
				maximumNumberOfDays: 7,
				fontSize: "20px",
				useSymbol: true,
				waitFetch: 30000,
			}
		},

		// --- TRELLO LIST ---
		// Note: If you don't actively use Trello on the mirror, you can comment this block out
		// to give the photo slideshow even more breathing room.
		{
			module: "MMM-Trello",
			position: "top_center",
			header: "To-Do",
			config: {
				api_key: "f7a470ddbc7687220b411d717582e3a4",
				token: "ATTA70b8e6dd8f9de65e6c4625657e52bf46fc397c35d134a9a946220d928b1e50bc63F8343A",
				list: "691b2324acf034ae6ef02f30",
				reloadInterval: 60000,
				wholeList: true
			}
		},

		// --- DAILY TIMED COUNTDOWNS ---
		{
			module: "MMM-DailyCountdowns",
			position: "top_center",
			header: "Today's Milestones",
			config: {
				events: [
					{ title: "Leave for School", time: "07:45", days: [1, 2, 3, 4, 5] },
					{ title: "Lunch", time: "12:00" },
					{ title: "Snack", time: "15:00" },
					{ title: "Dinner", time: "18:00" },
					{ title: "Bedtime", time: "19:40" },
					{ title: "Bed", time: "20:00" }
				]
			}
		},

		// --- PHOTO SLIDESHOW ---
		{
			module: "MMM-ImageSlideshow",
			position: "middle_center",
			config: {
				imagePaths: ["modules/MMM-ImageSlideshow/photos"],
				slideshowSpeed: 20000,
				fixedImageWidth: 0,
				fixedImageHeight: 0,
				randomizeImageOrder: true
			}
		},

		// --- HELPER MODULE ---
		{
			module: "MMM-CustomElementTime",
		},

		// --- COUNTDOWN EVENTS ---
		{
			module: "MMM-CountEvents",
			position: "bottom_center",
			header: "Countdowns",
			config: {
				output: '<span class="title"></span> <span class="output"></span>',
				events: [
					{
						title: "Costa Rica Trip",
						targetTime: "2026-12-21",
						locale: "en-US",
						unit: "days"
					},
					{
						title: "Christmas",
						targetTime: "2026-12-25",
						locale: "en-US",
						unit: "days"
					},
					{
						title: "New Years Eve",
						targetTime: "2026-12-31",
						locale: "en-US",
						unit: "days"
					},
					{
						title: "Pirates Past Noon",
						targetTime: "2027-01-24",
						locale: "en-US",
						unit: "days"
					},
					{
						title: "Nora Birthday",
						targetTime: "2027-03-08",
						locale: "en-US",
						unit: "days"
					},
					{
						title: "Spring Break",
						targetTime: "2027-03-20",
						locale: "en-US",
						unit: "days"
					},
					{
						title: "Ice Show",
						targetTime: "2027-04-16",
						locale: "en-US",
						unit: "days"
					},
					{
						title: "Zoey Birthday",
						targetTime: "2027-04-24",
						locale: "en-US",
						unit: "days"
					}
				]
			}
		}
	]
};

/*************** DO NOT EDIT THE LINE BELOW ***************/
if (typeof module !== "undefined") { module.exports = config; }
