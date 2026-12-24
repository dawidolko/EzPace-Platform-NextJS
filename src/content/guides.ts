/* The four guides in both languages. Every number in them comes from the code or a source. */
import type { GuideKey } from '@/lib/routes';
import type { Localized } from '@/lib/i18n';
import type { Article } from './blocks';
import { SOURCES } from './sources';

export const GUIDE_TEXTS: Record<GuideKey, Localized<Article>> = {
  'guide-count-back': {
    en: {
      h1: 'How to make a running plan, starting from race day',
      lead: 'Most plans begin with today and hope to arrive in time. It is easier the other way round: write down the race, then fill the weeks backwards until you meet yourself.',
      body: [
        { h: 'Why backwards' },
        {
          p: 'The last weeks before a race are the ones with the least freedom. The taper has a known length, the longest run has to fall before it, and the sessions at race pace belong close to the race. The first weeks are flexible: a base of easy running can last three weeks or ten. So fix what cannot move and let the beginning absorb the rest.',
        },
        {
          figure: { kind: 'track', race: 'half' },
          caption:
            'A 16 week half marathon plan as one lap. The finish line is race day, the bars behind it are the runs.',
        },
        { h: 'The order to do it in' },
        {
          steps: [
            'Write down race day. A Sunday race makes weeks that run from Monday to Sunday.',
            'Take off the taper: one week for 5 or 10 km, two for a half marathon, three for a marathon.',
            'Put the longest run on the last day before the taper.',
            'Give about a third of the remaining weeks to sessions at race pace.',
            'Give the next part to threshold runs and intervals.',
            'Whatever is left at the start is the base: easy runs, and a long run that grows slowly.',
            'Go back once more and make every fourth week lighter, counting from the taper.',
          ],
        },
        { h: 'How many weeks each distance takes' },
        {
          table: {
            caption: 'Limits used by the plan builder',
            head: ['Race', 'Sensible minimum', 'Longest plan', 'Taper', 'Longest run'],
            rows: [
              ['5 km', '6 weeks', '12 weeks', '1 week', '12 km'],
              ['10 km', '8 weeks', '14 weeks', '1 week', '16 km'],
              ['Half marathon', '10 weeks', '16 weeks', '2 weeks', '19 km'],
              ['Marathon', '14 weeks', '20 weeks', '3 weeks', '32 km or 3 hours'],
            ],
          },
        },
        {
          p: 'These are the limits we chose for the [plan builder](plan), not laws. They assume that you already run a few times a week. Somebody who is starting from nothing should first run easily for a couple of months and only then think about a date.',
        },
        { h: 'When the weeks do not fit' },
        {
          p: 'If there are too few weeks, shorten the base first and the building part second. Leave the taper alone. If the longest run then ends up far below the table, the honest answer is a shorter race or a later date. If there are too many weeks, start later and keep running the way you run now.',
        },
        { h: 'When life gets in the way' },
        {
          p: 'A missed run is gone. Do not add it to the next week. If you have to move a hard session, look at its neighbours: two hard days in a row are the thing to avoid, and the builder marks them. After a week of illness go back one or two weeks in the plan and count forward again.',
        },
      ],
      faq: [
        [
          'How long before a half marathon should I start training?',
          'Between 10 and 16 weeks if you already run three times a week. With less time the plan keeps the taper and the race pace weeks and gives up the base.',
        ],
        [
          'Should a training week start on Monday?',
          'Only if the race is on a Sunday. Counting back, every week ends on the weekday of the race, so a Saturday race makes weeks from Sunday to Saturday.',
        ],
        [
          'Can I follow a plan if I miss two weeks?',
          'Yes, but do not try to catch up. Take up the plan at the week you would be in, make the first few days easy, and lower the goal if the longest runs are gone.',
        ],
      ],
    },
    pl: {
      h1: 'Jak ułożyć plan biegowy, zaczynając od dnia startu',
      lead: 'Większość planów zaczyna się dziś i liczy na to, że zdąży. Łatwiej w drugą stronę: zapisz dzień zawodów, a potem wypełniaj tygodnie wstecz, aż dojdziesz do siebie.',
      body: [
        { h: 'Dlaczego wstecz' },
        {
          p: 'Ostatnie tygodnie przed startem dają najmniej swobody. Luzowanie ma znaną długość, najdłuższy bieg musi wypaść przed nim, a treningi w tempie startowym powinny stać blisko zawodów. Początek jest elastyczny: baza spokojnego biegania może trwać trzy tygodnie albo dziesięć. Dlatego najpierw ustal to, czego nie da się ruszyć, a resztę niech wchłonie początek.',
        },
        {
          figure: { kind: 'track', race: 'half' },
          caption:
            'Szesnastotygodniowy plan do półmaratonu jako jedno okrążenie. Linia mety to dzień startu, a słupki za nią to kolejne biegi.',
        },
        { h: 'W jakiej kolejności to robić' },
        {
          steps: [
            'Zapisz dzień startu. Zawody w niedzielę dają tygodnie od poniedziałku do niedzieli.',
            'Odejmij luzowanie: tydzień przed 5 lub 10 km, dwa przed półmaratonem, trzy przed maratonem.',
            'Najdłuższy bieg ustaw na ostatni dzień przed luzowaniem.',
            'Około jednej trzeciej pozostałych tygodni przeznacz na treningi w tempie startowym.',
            'Kolejną część oddaj biegom progowym i interwałom.',
            'To, co zostaje na początku, jest bazą: spokojne biegi i powoli rosnące długie wybieganie.',
            'Przejdź całość jeszcze raz i co czwarty tydzień, licząc od luzowania, zrób lżejszy.',
          ],
        },
        { h: 'Ile tygodni zajmuje każdy dystans' },
        {
          table: {
            caption: 'Granice, których używa kreator planu',
            head: ['Zawody', 'Rozsądne minimum', 'Najdłuższy plan', 'Luzowanie', 'Najdłuższy bieg'],
            rows: [
              ['5 km', '6 tygodni', '12 tygodni', '1 tydzień', '12 km'],
              ['10 km', '8 tygodni', '14 tygodni', '1 tydzień', '16 km'],
              ['Półmaraton', '10 tygodni', '16 tygodni', '2 tygodnie', '19 km'],
              ['Maraton', '14 tygodni', '20 tygodni', '3 tygodnie', '32 km lub 3 godziny'],
            ],
          },
        },
        {
          p: 'To granice, które wybraliśmy dla [kreatora planu](plan), a nie prawa natury. Zakładają, że biegasz już kilka razy w tygodniu. Kto zaczyna od zera, powinien najpierw przez parę miesięcy biegać spokojnie, a dopiero potem myśleć o dacie.',
        },
        { h: 'Gdy tygodni jest za mało albo za dużo' },
        {
          p: 'Jeśli tygodni brakuje, najpierw skróć bazę, potem budowanie. Luzowania nie ruszaj. Jeżeli najdłuższy bieg wychodzi wtedy daleko poniżej tabeli, uczciwą odpowiedzią jest krótszy dystans albo późniejszy termin. Jeśli tygodni jest za dużo, zacznij później, a do tego czasu biegaj tak jak teraz.',
        },
        { h: 'Gdy wtrąci się życie' },
        {
          p: 'Opuszczony trening przepadł. Nie dokładaj go do następnego tygodnia. Jeśli musisz przesunąć mocny trening, spójrz na sąsiednie dni: unikaj dwóch mocnych dni z rzędu, kreator je oznacza. Po tygodniu choroby cofnij się w planie o tydzień lub dwa i stamtąd licz dalej.',
        },
      ],
      faq: [
        [
          'Ile tygodni przed półmaratonem zacząć trening?',
          'Od 10 do 16 tygodni, jeśli biegasz już trzy razy w tygodniu. Gdy czasu jest mniej, plan zachowuje luzowanie i tygodnie w tempie startowym, a rezygnuje z bazy.',
        ],
        [
          'Czy tydzień treningowy musi zaczynać się w poniedziałek?',
          'Tylko wtedy, gdy start jest w niedzielę. Licząc wstecz, każdy tydzień kończy się w dniu tygodnia zawodów, więc start w sobotę daje tygodnie od niedzieli do soboty.',
        ],
        [
          'Czy da się wrócić do planu po dwóch opuszczonych tygodniach?',
          'Tak, ale nie nadrabiaj. Wróć do tygodnia, w którym powinieneś być, pierwsze dni przebiegnij spokojnie i obniż cel, jeśli przepadły najdłuższe wybiegania.',
        ],
      ],
    },
  },
  'guide-paces': {
    en: {
      h1: 'Running training paces from one race result',
      lead: 'You do not need a laboratory or a watch with a chest strap to know how fast to train. One honest race result and one formula from 1977 give all four paces.',
      body: [
        { h: 'The formula' },
        {
          p: 'Peter Riegel, an engineer and a marathon runner, noticed that race times grow with distance in a very regular way. If you ran distance D1 in time T1, your time T2 over distance D2 is close to T1 × (D2 ÷ D1) raised to the power 1.06. The exponent is the interesting part. If it were exactly 1, you could hold the same pace for ever.',
        },
        {
          p: 'Every pace on this site comes from that line. Try it in the [race time predictor](predictor).',
        },
        { h: 'A worked example: 10 km in 50 minutes' },
        {
          list: [
            'Race pace for a half marathon: 50 × (21.0975 ÷ 10)^1.06 is 1:50:19, or 5:14 a kilometre.',
            'Threshold: solve the same formula for the distance you would cover in one hour. That is 11.9 km, or 5:03 a kilometre.',
            'Intervals: the pace of your 5 km race. 50 × 0.5^1.06 is 23:59, or 4:48 a kilometre.',
            'Easy: threshold pace slowed by 20 to 33 per cent, here 6:04 to 6:43 a kilometre.',
          ],
        },
        {
          figure: { kind: 'paces', race: 'half' },
          caption: 'The four paces of that runner on one scale, slowest on the left.',
        },
        {
          p: 'The last step is ours and not Riegel’s. There is no formula for easy, so we took a wide range that most runners would call comfortable. If you cannot speak in full sentences, slow down, whatever the table says.',
        },
        { h: 'What each pace is for' },
        {
          table: {
            caption: 'Where the paces appear in a plan',
            head: ['Pace', 'Feels like', 'Used in'],
            rows: [
              ['Easy', 'A conversation', 'Easy runs, long runs, warming up'],
              ['Race pace', 'Depends on the race', 'The last weeks before the taper'],
              [
                'Threshold',
                'A few words at a time',
                'Runs of 10 to 40 minutes, whole or in two parts',
              ],
              ['Intervals', 'No talking', 'Repeats of 400 to 1000 metres'],
            ],
          },
        },
        { h: 'When not to trust it' },
        {
          p: 'Riegel described efforts between about 3.5 and 230 minutes. Inside that range the formula fits well up to the half marathon. For the marathon it is often too hopeful: Vickers and Vertosick checked it against the results of recreational runners and for half of them the predicted marathon was at least ten minutes too fast. Weekly distance matters a great deal there, and the formula knows nothing about it.',
        },
        {
          list: [
            'Use a race, not a training run, and not one from two years ago.',
            'Prefer a result close to the distance you are training for.',
            'Heat, hills and wind slow you down. Run by feel on such days.',
            'If the paces feel too hard three times in a row, they are too hard. Enter a slower result.',
          ],
        },
      ],
      faq: [
        [
          'What pace should easy runs be?',
          'About 20 to 33 per cent slower than the pace you could hold for an hour. For a 50 minute 10 km runner that is 6:04 to 6:43 per kilometre. The real test is whether you can talk.',
        ],
        [
          'How do I find my threshold pace without a race?',
          'Run 5 km as fast as you can on a flat route after a warm-up and enter the time. The formula turns it into the pace you could hold for an hour.',
        ],
        [
          'Is Riegel’s formula accurate for a marathon?',
          'Often it is too fast. A study of recreational runners found it at least ten minutes too optimistic for half of them. A recent half marathon and a high weekly distance make the prediction safer.',
        ],
      ],
      sources: [SOURCES.riegel, SOURCES.vickers],
    },
    pl: {
      h1: 'Tempo treningowe z jednego wyniku na zawodach',
      lead: 'Żeby wiedzieć, jak szybko trenować, nie trzeba laboratorium ani zegarka z paskiem na klatkę piersiową. Jeden uczciwy wynik i jeden wzór z 1977 roku dają wszystkie cztery tempa.',
      body: [
        { h: 'Wzór' },
        {
          p: 'Peter Riegel, inżynier i maratończyk, zauważył, że czasy na zawodach rosną z dystansem bardzo regularnie. Jeśli dystans D1 zajmuje Ci czas T1, to czas T2 na dystansie D2 jest bliski T1 × (D2 ÷ D1) do potęgi 1,06. Najciekawszy jest wykładnik. Gdyby wynosił dokładnie 1, to samo tempo dałoby się utrzymać bez końca.',
        },
        {
          p: 'Z tej jednej linijki pochodzi każde tempo na tej stronie. Sprawdź ją w [kalkulatorze czasu](predictor).',
        },
        { h: 'Przykład: 10 km w 50 minut' },
        {
          list: [
            'Tempo startowe na półmaraton: 50 × (21,0975 ÷ 10)^1,06 to 1:50:19, czyli 5:14 na kilometr.',
            'Tempo progowe: ten sam wzór rozwiązany dla dystansu, który pokonasz w godzinę. Wychodzi 11,9 km, czyli 5:03 na kilometr.',
            'Interwały: tempo zawodów na 5 km. 50 × 0,5^1,06 to 23:59, czyli 4:48 na kilometr.',
            'Spokojnie: tempo progowe wolniejsze o 20 do 33 procent, tutaj od 6:04 do 6:43 na kilometr.',
          ],
        },
        {
          figure: { kind: 'paces', race: 'half' },
          caption: 'Cztery tempa tej osoby na jednej skali, najwolniejsze po lewej.',
        },
        {
          p: 'Ostatni krok jest nasz, a nie Riegela. Na spokojne bieganie nie ma wzoru, więc przyjęliśmy szeroki zakres, który większość biegaczy nazwie wygodnym. Jeśli nie możesz mówić pełnymi zdaniami, zwolnij, niezależnie od tabeli.',
        },
        { h: 'Do czego służy każde tempo' },
        {
          table: {
            caption: 'Gdzie te tempa pojawiają się w planie',
            head: ['Tempo', 'Odczucie', 'Zastosowanie'],
            rows: [
              ['Spokojne', 'Zwykła rozmowa', 'Spokojne biegi, wybiegania, rozgrzewka'],
              ['Startowe', 'Zależy od dystansu', 'Ostatnie tygodnie przed luzowaniem'],
              ['Progowe', 'Po kilka słów', 'Odcinki od 10 do 40 minut, w całości lub na dwa razy'],
              ['Interwałowe', 'Bez rozmów', 'Powtórzenia od 400 do 1000 metrów'],
            ],
          },
        },
        { h: 'Kiedy mu nie ufać' },
        {
          p: 'Riegel opisał wysiłki trwające od około 3,5 do 230 minut. W tym zakresie wzór dobrze pasuje aż do półmaratonu. Dla maratonu bywa zbyt optymistyczny: Vickers i Vertosick porównali go z wynikami biegaczy amatorów i dla połowy z nich przewidywany maraton był za szybki o co najmniej dziesięć minut. Dużo zależy tam od tygodniowego kilometrażu, a o nim wzór nic nie wie.',
        },
        {
          list: [
            'Podaj wynik z zawodów, a nie z treningu, i nie sprzed dwóch lat.',
            'Najlepszy jest wynik z dystansu zbliżonego do tego, do którego się przygotowujesz.',
            'Upał, podbiegi i wiatr spowalniają. W takie dni biegnij na wyczucie.',
            'Jeśli tempa są za mocne trzy razy z rzędu, to są za mocne. Wpisz wolniejszy wynik.',
          ],
        },
      ],
      faq: [
        [
          'Jakie powinno być tempo spokojnego biegu?',
          'O jakieś 20 do 33 procent wolniejsze od tempa, które utrzymasz przez godzinę. Dla biegacza z wynikiem 50 minut na 10 km to od 6:04 do 6:43 na kilometr. Prawdziwym sprawdzianem jest to, czy możesz rozmawiać.',
        ],
        [
          'Jak poznać tempo progowe bez zawodów?',
          'Po rozgrzewce przebiegnij 5 km najszybciej, jak umiesz, na płaskiej trasie i wpisz czas. Wzór zamieni go na tempo do utrzymania przez godzinę.',
        ],
        [
          'Czy wzór Riegela sprawdza się w maratonie?',
          'Często pokazuje zbyt szybki czas. W badaniu biegaczy amatorów dla połowy z nich pomylił się o co najmniej dziesięć minut. Prognoza jest bezpieczniejsza, gdy masz świeży wynik z półmaratonu i duży tygodniowy kilometraż.',
        ],
      ],
      sources: [SOURCES.riegel, SOURCES.vickers],
    },
  },
  'guide-long-run': {
    en: {
      h1: 'How long should a long run be?',
      lead: 'Long enough to be the longest run of the week, short enough that you can train again on Tuesday. The rest is arithmetic.',
      body: [
        { h: 'A length for each race' },
        {
          table: {
            caption: 'The longest run the plan builder aims for',
            head: ['Race', 'Longest run', 'Share of the race', 'When'],
            rows: [
              ['5 km', '12 km', 'more than twice', '1 week before'],
              ['10 km', '16 km', 'one and a half', '1 week before'],
              ['Half marathon', '19 km', 'nine tenths', '2 weeks before'],
              ['Marathon', '32 km or 3 hours', 'three quarters', '3 weeks before'],
            ],
          },
        },
        {
          p: 'For short races the long run is longer than the race, because it builds endurance that the race itself does not. For a marathon it stays shorter, because a run of the full distance needs weeks of recovery that a plan does not have.',
        },
        { h: 'How fast it may grow' },
        {
          p: 'The builder starts from the longest run you have done lately and adds at most 12 per cent from one full week to the next. Every fourth week the long run drops to about 70 per cent of the one before. That is close to the well-known ten per cent rule.',
        },
        {
          figure: { kind: 'long', race: 'half' },
          caption: 'The long runs of a 16 week half marathon plan that starts from 12 km.',
        },
        {
          p: 'The rule is a habit rather than a proven limit. In a trial with 532 beginners, a slower programme built on the ten per cent rule brought no fewer injuries than a standard one. So treat it as a guard against enthusiasm, and pay more attention to how your legs feel than to the percentage.',
        },
        { h: 'Why three hours' },
        {
          p: 'Somebody who runs easily at 6 minutes a kilometre covers 30 km in three hours. At 8 minutes a kilometre it is 22 km. Both have been on their feet for the same time and both need similar rest. That is why the builder stops the long run at three hours and tells you so, instead of insisting on 32 km for everyone.',
        },
        { h: 'How to run it' },
        {
          list: [
            'Start slower than feels necessary. The first half should be boring.',
            'Keep the easy pace from the [training paces guide](guide-paces) and slow down on hills.',
            'In the last weeks before a half marathon or a marathon, run the final quarter at race pace every second time.',
            'On runs above 90 minutes take something to drink and test what you will eat in the race.',
            'Take an easy day or a day off afterwards.',
          ],
        },
      ],
      faq: [
        [
          'How long should the longest run be before a half marathon?',
          'About 16 to 19 km, two weeks before the race. You do not need to run the full 21.1 km in training.',
        ],
        [
          'Do I need to run 32 km before a marathon?',
          'No. At a slow easy pace 32 km would take four hours or more. Stop at about three hours and spread the rest over the week.',
        ],
        [
          'How slow should a long run be?',
          'At the pace of your easy runs, about 20 to 33 per cent slower than the pace you could hold for an hour. Slower is fine.',
        ],
      ],
      sources: [SOURCES.buist],
    },
    pl: {
      h1: 'Długie wybieganie: ile kilometrów powinno mieć?',
      lead: 'Na tyle dużo, żeby było najdłuższym biegiem tygodnia, i na tyle mało, żeby we wtorek dało się znów trenować. Reszta to arytmetyka.',
      body: [
        { h: 'Długość zależy od zawodów' },
        {
          table: {
            caption: 'Najdłuższy bieg, do którego dąży kreator planu',
            head: ['Zawody', 'Najdłuższy bieg', 'Wobec dystansu', 'Kiedy'],
            rows: [
              ['5 km', '12 km', 'ponad dwa razy więcej', 'tydzień przed'],
              ['10 km', '16 km', 'półtora raza więcej', 'tydzień przed'],
              ['Półmaraton', '19 km', 'dziewięć dziesiątych', '2 tygodnie przed'],
              ['Maraton', '32 km lub 3 godziny', 'trzy czwarte', '3 tygodnie przed'],
            ],
          },
        },
        {
          p: 'Przed krótkimi zawodami długie wybieganie jest dłuższe od samego startu, bo buduje wytrzymałość, której start nie da. Przed maratonem zostaje krótsze, bo bieg na pełnym dystansie wymaga tygodni odpoczynku, a tych plan nie ma.',
        },
        { h: 'Jak szybko może rosnąć' },
        {
          p: 'Kreator zaczyna od najdłuższego biegu, który masz ostatnio za sobą, i dokłada najwyżej 12 procent z jednego pełnego tygodnia na drugi. Co czwarty tydzień wybieganie spada do mniej więcej 70 procent poprzedniego. To blisko znanej zasady dziesięciu procent.',
        },
        {
          figure: { kind: 'long', race: 'half' },
          caption: 'Długie wybiegania w szesnastotygodniowym planie do półmaratonu, od 12 km.',
        },
        {
          p: 'Ta zasada to raczej zwyczaj niż udowodniona granica. W badaniu z udziałem 532 początkujących wolniejszy program oparty na dziesięciu procentach nie przyniósł mniej kontuzji niż zwykły. Traktuj ją więc jako hamulec dla zapału i bardziej niż na procenty zwracaj uwagę na to, co mówią nogi.',
        },
        { h: 'Skąd trzy godziny' },
        {
          p: 'Kto biega spokojnie po 6 minut na kilometr, w trzy godziny pokona 30 km. Przy 8 minutach na kilometr będą to 22 km. Oboje są na nogach tyle samo i oboje potrzebują podobnego odpoczynku. Dlatego kreator zatrzymuje wybieganie na trzech godzinach i mówi o tym wprost, zamiast każdemu wpisywać 32 km.',
        },
        { h: 'Jak je biec' },
        {
          list: [
            'Zacznij wolniej, niż wydaje się potrzebne. Pierwsza połowa powinna być nudna.',
            'Trzymaj spokojne tempo z poradnika o [tempie treningowym](guide-paces), a na podbiegach zwalniaj.',
            'W ostatnich tygodniach przed półmaratonem lub maratonem co drugi raz przebiegnij końcową ćwiartkę w tempie startowym.',
            'Na biegi powyżej 90 minut weź coś do picia i sprawdź, co zjesz na zawodach.',
            'Następny dzień zostaw spokojny albo wolny.',
          ],
        },
      ],
      faq: [
        [
          'Ile kilometrów wybiegania przed półmaratonem?',
          'Najdłuższe około 16 do 19 km, dwa tygodnie przed startem. Pełnych 21,1 km nie trzeba biegać na treningu.',
        ],
        [
          'Czy przed maratonem trzeba przebiec 32 km?',
          'Nie. W wolnym spokojnym tempie 32 km zajęłyby cztery godziny lub więcej. Zatrzymaj się na około trzech godzinach, a resztę rozłóż na tydzień.',
        ],
        [
          'Jak wolno biec długie wybieganie?',
          'W tempie spokojnych biegów, czyli o jakieś 20 do 33 procent wolniej od tempa, które utrzymasz przez godzinę. Wolniej też jest dobrze.',
        ],
      ],
      sources: [SOURCES.buist],
    },
  },
  'guide-taper': {
    en: {
      h1: 'How to taper before a race',
      lead: 'The taper is the part of the plan in which you get faster by running less. It is also the part runners trust least.',
      body: [
        { h: 'What the research says' },
        {
          p: 'In 2007 Laurent Bosquet and colleagues put together 27 studies of competitive athletes. The best results came from a taper of two weeks in which the amount of training fell by 41 to 60 per cent, while the intensity and the number of sessions stayed the same.',
        },
        {
          list: [
            'Cut the kilometres, not the days.',
            'Keep some running at race pace, but less of it.',
            'Reduce step by step, not all at once.',
          ],
        },
        { h: 'How long for each distance' },
        {
          table: {
            caption: 'The taper in the plan builder, race week included',
            head: ['Race', 'Length', 'What stays'],
            rows: [
              ['5 km and 10 km', '1 week', 'Three short repeats at race pace, four days before'],
              ['Half marathon', '2 weeks', 'One session at race pace each week'],
              ['Marathon', '3 weeks', 'One short session at race pace each week'],
            ],
          },
        },
        {
          figure: { kind: 'load', race: 'marathon', last: 7 },
          caption:
            'The last seven weeks of the example marathon plan without the race. The three on the right are the taper.',
        },
        { h: 'The last three weeks of a marathon plan' },
        {
          figure: { kind: 'weeks', race: 'marathon', last: 3 },
          caption:
            'Days before the race and the runs on them, for a runner with a 1:50 half marathon.',
        },
        { h: 'What not to change' },
        {
          list: [
            'No new shoes, food or stretching routine in race week.',
            'No test race to see whether the form is there.',
            'No missed long run to catch up on. It is too late for it to help and early enough for it to hurt.',
          ],
        },
        {
          p: 'Heavy legs, small aches and doubts in the last days are common. A pain that changes the way you run is not. If you have one, stop and see a doctor before the race, not after it.',
        },
      ],
      faq: [
        [
          'How long should I taper for a half marathon?',
          'Ten days to two weeks. The longest run falls two weeks before the race, then the kilometres go down and a short session at race pace stays.',
        ],
        [
          'Should I rest completely in race week?',
          'No. Two to five short runs keep the legs moving. The day before the race can be free or a very short jog.',
        ],
        [
          'Will I lose fitness during the taper?',
          'Not in two or three weeks, as long as you keep running and keep some of it fast. The studies found better results after a taper, not worse.',
        ],
      ],
      sources: [SOURCES.bosquet],
    },
    pl: {
      h1: 'Tapering, czyli luzowanie przed startem',
      lead: 'Luzowanie to ta część planu, w której stajesz się szybszy, biegając mniej. To także część, której biegacze najmniej ufają.',
      body: [
        { h: 'Co mówią badania' },
        {
          p: 'W 2007 roku Laurent Bosquet ze współpracownikami zebrał 27 badań nad zawodnikami. Najlepsze wyniki dawało dwutygodniowe luzowanie, w którym objętość treningu spadała o 41 do 60 procent, a intensywność i liczba treningów zostawały bez zmian.',
        },
        {
          list: [
            'Obetnij kilometry, a nie dni.',
            'Zostaw trochę biegania w tempie startowym, tylko mniej.',
            'Zmniejszaj stopniowo, a nie z dnia na dzień.',
          ],
        },
        { h: 'Jak długo przed każdym dystansem' },
        {
          table: {
            caption: 'Luzowanie w kreatorze planu, razem z tygodniem startu',
            head: ['Zawody', 'Długość', 'Co zostaje'],
            rows: [
              [
                '5 km i 10 km',
                '1 tydzień',
                'Trzy krótkie odcinki w tempie startowym, cztery dni przed',
              ],
              ['Półmaraton', '2 tygodnie', 'Jeden trening w tempie startowym w każdym tygodniu'],
              [
                'Maraton',
                '3 tygodnie',
                'Jeden krótki trening w tempie startowym w każdym tygodniu',
              ],
            ],
          },
        },
        {
          figure: { kind: 'load', race: 'marathon', last: 7 },
          caption:
            'Siedem ostatnich tygodni przykładowego planu do maratonu, bez samego startu. Trzy po prawej to luzowanie.',
        },
        { h: 'Trzy ostatnie tygodnie planu do maratonu' },
        {
          figure: { kind: 'weeks', race: 'marathon', last: 3 },
          caption: 'Dni do startu i biegi, dla osoby z wynikiem 1:50 w półmaratonie.',
        },
        { h: 'Czego nie zmieniać' },
        {
          list: [
            'Żadnych nowych butów, jedzenia ani rozciągania w tygodniu startu.',
            'Żadnego sprawdzianu, czy forma już jest.',
            'Żadnego nadrabiania opuszczonego wybiegania. Na pomoc jest za późno, a zaszkodzić jeszcze zdąży.',
          ],
        },
        {
          p: 'Ciężkie nogi, drobne dolegliwości i wątpliwości w ostatnich dniach są częste. Ból, który zmienia sposób biegu, już nie. Jeśli go masz, przerwij i idź do lekarza przed startem, a nie po nim.',
        },
      ],
      faq: [
        [
          'Ile powinno trwać luzowanie przed półmaratonem?',
          'Od dziesięciu dni do dwóch tygodni. Najdłuższe wybieganie wypada dwa tygodnie przed startem, potem kilometrów ubywa, a krótki trening w tempie startowym zostaje.',
        ],
        [
          'Czy w tygodniu startu całkiem odpoczywać?',
          'Nie. Od dwóch do pięciu krótkich biegów utrzymuje nogi w ruchu. Dzień przed startem może być wolny albo z bardzo krótkim truchtem.',
        ],
        [
          'Czy podczas luzowania traci się formę?',
          'Nie w dwa czy trzy tygodnie, jeśli dalej biegasz, a część tego biegu jest szybka. W badaniach wyniki po luzowaniu były lepsze, a nie gorsze.',
        ],
      ],
      sources: [SOURCES.bosquet],
    },
  },
};
