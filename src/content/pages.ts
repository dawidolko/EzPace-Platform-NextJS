/* Questions and longer texts of the home page, the tools, the two lists and the about page. */
import type { Localized } from '@/lib/i18n';
import type { Block, Source } from './blocks';
import { SOURCES } from './sources';

type Faq = [string, string][];

export const HOME_FAQ: Localized<Faq> = {
  en: [
    [
      'What does it mean that the plan is counted back?',
      'Race day is fixed first. The taper stands before it, then the weeks at race pace, then the building weeks, and the rest becomes the base. Move the date and every session moves with it.',
    ],
    [
      'Which distances can I plan?',
      '5 km, 10 km, half marathon and marathon, from three to six runs a week, for a race between two weeks and a year and a half away.',
    ],
    [
      'Do I need an account or an app?',
      'No. The plan is worked out in your browser and kept there. You can print it, save it as a calendar file or copy a link that holds the whole plan.',
    ],
    [
      'Is this coaching?',
      'No. It is a demonstration project with general rules that know nothing about your health or history. A coach or a doctor does.',
    ],
  ],
  pl: [
    [
      'Co to znaczy, że plan jest liczony wstecz?',
      'Najpierw ustalony jest dzień startu. Przed nim stoi luzowanie, wcześniej tygodnie w tempie startowym, potem budowanie, a reszta staje się bazą. Gdy zmienisz datę, każdy trening przesunie się razem z nią.',
    ],
    [
      'Na jakie dystanse mogę ułożyć plan?',
      'Na 5 km, 10 km, półmaraton i maraton, od trzech do sześciu biegów w tygodniu, na start od dwóch tygodni do półtora roku od dziś.',
    ],
    [
      'Czy potrzebuję konta albo aplikacji?',
      'Nie. Plan liczy się w przeglądarce i tam zostaje. Możesz go wydrukować, zapisać jako plik kalendarza albo skopiować link, który zawiera cały plan.',
    ],
    [
      'Czy to jest opieka trenerska?',
      'Nie. To projekt pokazowy z ogólnymi zasadami, które nic nie wiedzą o Twoim zdrowiu ani historii. Wie o nich trener albo lekarz.',
    ],
  ],
};

export const PLAN_FAQ: Localized<Faq> = {
  en: [
    [
      'How do I move a session?',
      'Drag it to another day; on a phone hold it for a moment first. Or open it and use the arrows for a day or a week. With the keyboard, Shift and an arrow key do the same. A session that already stands on that day takes the freed place.',
    ],
    [
      'Will the calendar file work with my calendar?',
      'It is a standard .ics file, which Google Calendar, Apple Calendar and Outlook can import. Every session is an all-day entry with its parts and paces. If you change the plan later, import the new file after deleting the old entries.',
    ],
    [
      'Why does my plan start later than today?',
      'There are more weeks than the longest plan for that distance needs. Until it starts, keep running the way you run now.',
    ],
    [
      'Where is my plan saved?',
      'In this browser and in the address of the page. Clearing the browser data removes the first, so keep the link if the plan matters to you. Sessions marked as done stay only in the browser.',
    ],
  ],
  pl: [
    [
      'Jak przesunąć trening?',
      'Przeciągnij go na inny dzień, a na telefonie najpierw chwilę przytrzymaj. Możesz też go otworzyć i użyć strzałek o dzień lub tydzień. Z klawiatury działa Shift i strzałka. Trening, który już stoi w tym dniu, przejdzie na zwolnione miejsce.',
    ],
    [
      'Czy plik kalendarza zadziała u mnie?',
      'To standardowy plik .ics, który importują Kalendarz Google, Kalendarz Apple i Outlook. Każdy trening to wpis na cały dzień z częściami i tempem. Jeśli później zmienisz plan, usuń stare wpisy i zaimportuj nowy plik.',
    ],
    [
      'Dlaczego plan zaczyna się później niż dziś?',
      'Do startu jest więcej tygodni, niż potrzebuje najdłuższy plan na ten dystans. Do jego początku biegaj tak jak teraz.',
    ],
    [
      'Gdzie zapisuje się plan?',
      'W tej przeglądarce i w adresie strony. Wyczyszczenie danych przeglądarki usuwa to pierwsze, więc zachowaj link, jeśli plan jest dla Ciebie ważny. Treningi oznaczone jako zrobione zostają tylko w przeglądarce.',
    ],
  ],
};

export const SPLITS_TEXT: Localized<{ body: Block[]; faq: Faq }> = {
  en: {
    body: [
      { h: 'Common finish times and their pace' },
      {
        table: {
          caption: 'Even pace per kilometre and per mile',
          head: ['Goal', 'Per kilometre', 'Per mile', 'Halfway'],
          rows: [
            ['5 km in 25:00', '5:00', '8:03', '12:30'],
            ['10 km in 50:00', '5:00', '8:03', '25:00'],
            ['Half marathon in 1:45:00', '4:59', '8:01', '52:30'],
            ['Half marathon in 2:00:00', '5:41', '9:09', '1:00:00'],
            ['Marathon in 3:30:00', '4:59', '8:01', '1:45:00'],
            ['Marathon in 4:00:00', '5:41', '9:09', '2:00:00'],
          ],
        },
      },
      { h: 'Even or negative splits' },
      {
        p: 'Even splits mean the same pace all the way. Negative splits mean that the second half is quicker than the first. Holding back by one per cent costs a four hour marathon runner about 70 seconds in the first half, and it leaves something for the last ten kilometres. The table keeps the finish time and moves the seconds between the halves.',
      },
      { h: 'The odd metres count' },
      {
        p: 'A half marathon is 21.0975 km and a marathon 42.195 km. A table that stops at 21 or 42 shows a finish that is half a minute or a minute too early. Here the last row is always the line itself. Courses are measured along the shortest path, so your watch will usually show a little more.',
      },
    ],
    faq: [
      [
        'How do I work out my running pace?',
        'Divide the time by the distance. 50 minutes for 10 km are 5 minutes a kilometre. For a mile multiply that by 1.609.',
      ],
      [
        'Should I run even or negative splits?',
        'An even race is a good default. Hold back a little in a marathon, on a hot day or when you are not sure of the goal.',
      ],
      [
        'Can I take the table to the race?',
        'Yes. Print it, cut it out and fold it. Rows every 5 km fit on a wristband.',
      ],
    ],
  },
  pl: {
    body: [
      { h: 'Popularne czasy na mecie i ich tempo' },
      {
        table: {
          caption: 'Równe tempo na kilometr',
          head: ['Cel', 'Tempo na kilometr', 'Prędkość', 'Połowa'],
          rows: [
            ['5 km w 25:00', '5:00', '12 km/h', '12:30'],
            ['10 km w 50:00', '5:00', '12 km/h', '25:00'],
            ['Półmaraton w 1:45:00', '4:59', '12,1 km/h', '52:30'],
            ['Półmaraton w 2:00:00', '5:41', '10,5 km/h', '1:00:00'],
            ['Maraton w 3:30:00', '4:59', '12,1 km/h', '1:45:00'],
            ['Maraton w 4:00:00', '5:41', '10,5 km/h', '2:00:00'],
          ],
        },
      },
      { h: 'Równo czy z szybszą drugą połową' },
      {
        p: 'Równe międzyczasy to jedno tempo od startu do mety. Negative split oznacza, że druga połowa jest szybsza od pierwszej. Jeden procent wolniej na początku kosztuje biegacza na cztery godziny w maratonie około 70 sekund w pierwszej połowie, a zostawia coś na ostatnie dziesięć kilometrów. Tabela zachowuje czas na mecie i tylko przesuwa sekundy między połowami.',
      },
      { h: 'Końcowe metry też się liczą' },
      {
        p: 'Półmaraton ma 21,0975 km, a maraton 42,195 km. Tabela, która kończy się na 21 albo 42, pokazuje metę o pół minuty lub minutę za wcześnie. Tutaj ostatnim wierszem jest zawsze sama linia mety. Trasy mierzy się po najkrótszej drodze, więc zegarek pokaże zwykle trochę więcej.',
      },
    ],
    faq: [
      [
        'Jak obliczyć tempo biegu?',
        'Podziel czas przez dystans. 50 minut na 10 km to 5 minut na kilometr. Prędkość w km/h to 60 podzielone przez tempo w minutach.',
      ],
      [
        'Biec równo czy z negative split?',
        'Równy bieg to dobry punkt wyjścia. Zwolnij trochę na początku w maratonie, w upale albo gdy nie masz pewności co do celu.',
      ],
      [
        'Czy mogę zabrać tabelę na zawody?',
        'Tak. Wydrukuj ją, wytnij i złóż. Wiersze co 5 km zmieszczą się na opasce na nadgarstek.',
      ],
    ],
  },
};

export const PREDICTOR_TEXT: Localized<{ body: Block[]; faq: Faq; sources: Source[] }> = {
  en: {
    body: [
      { h: 'How the prediction works' },
      {
        p: 'Riegel’s formula is T2 = T1 × (D2 ÷ D1)^1.06. Double the distance and the time grows 2.08 times and not twice, so the pace drops by about four per cent. The step is the same from 5 to 10 km as from the half to the full marathon.',
      },
      { h: 'Where it goes wrong' },
      {
        list: [
          'Marathon: for half of the recreational runners in a 2016 study the prediction was at least ten minutes too fast.',
          'Very short and very long efforts: Riegel fitted times between about 3.5 and 230 minutes.',
          'A result from training, from a hilly course or from two years ago.',
          'Runners with much speed and little endurance, or the other way round. The exponent 1.06 is an average.',
        ],
      },
      {
        p: 'The [guide to training paces](guide-paces) shows how the same formula gives threshold and interval pace.',
      },
    ],
    faq: [
      [
        'What is my 10k time worth in a half marathon?',
        'Multiply it by 2.2. A 50 minute 10k predicts about 1:50:19, a 60 minute 10k about 2:12:23.',
      ],
      [
        'What is my half marathon worth in a marathon?',
        'By the formula 2.08 times as long: 1:50 becomes 3:49. Many recreational runners need ten minutes more, so leave a margin.',
      ],
      [
        'Which result should I enter?',
        'The most recent one from a race you ran as hard as you could, as close as possible to the distance you are preparing for.',
      ],
    ],
    sources: [SOURCES.riegel, SOURCES.vickers],
  },
  pl: {
    body: [
      { h: 'Jak działa prognoza' },
      {
        p: 'Wzór Riegela to T2 = T1 × (D2 ÷ D1)^1,06. Gdy dystans rośnie dwa razy, czas rośnie 2,08 raza, a nie dwa, więc tempo spada o około cztery procent. Krok jest taki sam z 5 na 10 km jak z półmaratonu na maraton.',
      },
      { h: 'Kiedy się myli' },
      {
        list: [
          'Maraton: w badaniu z 2016 roku dla połowy biegaczy amatorów prognoza była za szybka o co najmniej dziesięć minut.',
          'Bardzo krótkie i bardzo długie wysiłki: Riegel dopasował wzór do czasów od około 3,5 do 230 minut.',
          'Wynik z treningu, z pagórkowatej trasy albo sprzed dwóch lat.',
          'Biegacze szybcy, ale mało wytrzymali, i na odwrót. Wykładnik 1,06 to średnia.',
        ],
      },
      {
        p: '[Poradnik o tempie treningowym](guide-paces) pokazuje, jak z tego samego wzoru wychodzi tempo progowe i interwałowe.',
      },
    ],
    faq: [
      [
        'Ile wart jest mój wynik na 10 km w półmaratonie?',
        'Pomnóż go przez 2,2. Z 50 minut na 10 km wychodzi około 1:50:19, a z 60 minut około 2:12:23.',
      ],
      [
        'Ile wart jest mój półmaraton w maratonie?',
        'Według wzoru 2,08 raza dłużej: z 1:50 robi się 3:49. Wielu amatorów potrzebuje dziesięciu minut więcej, więc zostaw zapas.',
      ],
      [
        'Który wynik wpisać?',
        'Najświeższy z zawodów, które pobiegłeś na maksimum, z dystansu jak najbliższego temu, do którego się przygotowujesz.',
      ],
    ],
    sources: [SOURCES.riegel, SOURCES.vickers],
  },
};

export const PLANS_TEXT: Localized<{ h1: string; lead: string; body: Block[] }> = {
  en: {
    h1: 'Running training plans from 5k to marathon',
    lead: 'Four example plans made by the builder, each for a made-up runner. Look at the shape, then open one and put in your own date and result.',
    body: [
      { h: 'Which one is for you' },
      {
        p: 'Take the distance of your next race, not of your dream race. If two races are close together, plan for the longer one and run the shorter one inside it as a hard session. If you have never followed a plan, the 10 km plan with three days a week is a gentle place to begin.',
      },
      { h: 'What they have in common' },
      {
        list: [
          'Most of the kilometres are easy. Only one or two sessions a week are hard, and an easy day stands between them.',
          'The long run grows slowly and every fourth week is lighter.',
          'The taper cuts the kilometres, not the pace. The [guide to the taper](guide-taper) explains why.',
        ],
      },
    ],
  },
  pl: {
    h1: 'Plany treningowe biegania, od 5 km do maratonu',
    lead: 'Cztery przykładowe plany z kreatora, każdy dla wymyślonej osoby. Zobacz ich kształt, a potem otwórz jeden i wpisz swoją datę i wynik.',
    body: [
      { h: 'Który jest dla Ciebie' },
      {
        p: 'Wybierz dystans najbliższych zawodów, a nie wymarzonych. Jeśli dwa starty są blisko siebie, planuj dłuższy, a krótszy pobiegnij po drodze jako mocny trening. Jeśli nigdy nie trenowałeś z planem, łagodnym początkiem jest plan na 10 km z trzema dniami w tygodniu.',
      },
      { h: 'Co je łączy' },
      {
        list: [
          'Większość kilometrów jest spokojna. Mocne są tylko jeden lub dwa treningi w tygodniu, a między nimi stoi spokojny dzień.',
          'Długie wybieganie rośnie powoli, a co czwarty tydzień jest lżejszy.',
          'Luzowanie obcina kilometry, a nie tempo. Dlaczego, wyjaśnia [poradnik o luzowaniu](guide-taper).',
        ],
      },
    ],
  },
};

export const GUIDES_TEXT: Localized<{ h1: string; lead: string }> = {
  en: {
    h1: 'Running guides behind the plan builder',
    lead: 'The builder follows a handful of rules. These four texts say what they are, where they come from and when to ignore them.',
  },
  pl: {
    h1: 'Poradnik biegacza: zasady stojące za kreatorem',
    lead: 'Kreator trzyma się kilku zasad. Te cztery teksty mówią, jakie to zasady, skąd pochodzą i kiedy je pominąć.',
  },
};

export const ABOUT_TEXT: Localized<{ h1: string; lead: string; body: Block[]; sources: Source[] }> =
  {
    en: {
      h1: 'About EzPace, a demonstration project',
      lead: 'EzPace shows what a small, careful web application can look like. The plan builder works. Everything around a coaching business does not exist here.',
      body: [
        { h: 'What is real' },
        {
          list: [
            'The plan, the paces, the splits and the predictions are worked out from what you enter.',
            'The formulas and studies are real and linked.',
            'The runners behind the four example plans are made up, and each page says so.',
          ],
        },
        { h: 'What is not here' },
        {
          list: [
            'No coach, company, customers, reviews or prices.',
            'No account, no newsletter and no form that sends anything.',
            'No tracking and no request to another server.',
          ],
        },
        { h: 'What happens to what you type' },
        {
          p: 'It stays in the storage of your browser and in the address of the page. If you share the link, whoever opens it sees the race, the date, the result and the sessions you moved. Sessions marked as done are not in the link. "Start again" in the builder removes the saved plan.',
        },
        { h: 'What the plan assumes' },
        {
          list: [
            'You are a healthy adult who already runs a few times a week.',
            'Hard sessions stand at least one day apart, and the day after the long run is free.',
            'The hard part of a session is at most about half as long as the long run of that week.',
            'Load is minutes times effort: easy runs count 3, long runs 4, threshold and race pace 6, intervals 7 and the race 9 out of ten. These numbers are our guess at how such a session feels.',
          ],
        },
        { h: 'Health' },
        {
          p: 'This is general training information and not medical advice. If something hurts, stop running and see a doctor. Do the same before you start if you have a heart condition, are pregnant, take medicines regularly or have not moved much for years.',
        },
        { h: 'Who made it' },
        {
          p: 'Dawid Olko, a fullstack and AI developer. The site is built with Next.js and React as static files, and its code is open under the MIT licence. Questions and mistakes are welcome in the issues on GitHub.',
        },
      ],
      sources: [SOURCES.riegel, SOURCES.vickers, SOURCES.foster, SOURCES.bosquet, SOURCES.buist],
    },
    pl: {
      h1: 'O projekcie EzPace',
      lead: 'EzPace pokazuje, jak może wyglądać mała, starannie zrobiona aplikacja internetowa. Kreator planu działa. Całej reszty firmy trenerskiej tu nie ma.',
      body: [
        { h: 'Co jest prawdziwe' },
        {
          list: [
            'Plan, tempa, międzyczasy i prognozy są liczone z tego, co wpiszesz.',
            'Wzory i badania są prawdziwe i podlinkowane.',
            'Osoby z czterech przykładowych planów są wymyślone i każda strona o tym mówi.',
          ],
        },
        { h: 'Czego tu nie ma' },
        {
          list: [
            'Trenera, firmy, klientów, opinii ani cen.',
            'Konta, newslettera ani formularza, który cokolwiek wysyła.',
            'Śledzenia ani zapytań do innych serwerów.',
          ],
        },
        { h: 'Co dzieje się z tym, co wpiszesz' },
        {
          p: 'Zostaje w pamięci przeglądarki i w adresie strony. Jeśli wyślesz komuś link, zobaczy zawody, datę, wynik i przesunięte treningi. Treningów oznaczonych jako zrobione w linku nie ma. Przycisk „Zacznij od nowa” w kreatorze usuwa zapisany plan.',
        },
        { h: 'Co zakłada plan' },
        {
          list: [
            'Jesteś zdrową dorosłą osobą, która biega już kilka razy w tygodniu.',
            'Mocne treningi dzieli co najmniej jeden dzień, a dzień po długim wybieganiu jest wolny.',
            'Mocna część treningu ma najwyżej około połowy długości wybiegania z tego tygodnia.',
            'Obciążenie to minuty razy wysiłek: spokojny bieg liczy się jako 3, długie wybieganie 4, próg i tempo startowe 6, interwały 7, a start 9 na dziesięć. Te liczby to nasze przypuszczenie, jak taki trening się odczuwa.',
          ],
        },
        { h: 'Zdrowie' },
        {
          p: 'To ogólne informacje o treningu, a nie porada medyczna. Jeśli coś boli, przerwij bieganie i idź do lekarza. Zrób to także przed rozpoczęciem, jeśli chorujesz na serce, jesteś w ciąży, bierzesz stale leki albo od lat mało się ruszasz.',
        },
        { h: 'Kto to zrobił' },
        {
          p: 'Dawid Olko, Fullstack / AI Developer. Strona powstała w Next.js i React jako pliki statyczne, a jej kod jest otwarty na licencji MIT. Pytania i błędy można zgłaszać w issues na GitHubie.',
        },
      ],
      sources: [SOURCES.riegel, SOURCES.vickers, SOURCES.foster, SOURCES.bosquet, SOURCES.buist],
    },
  };
