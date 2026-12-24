/*
 * The four plan pages. The weeks and paces on them are worked out by the plan builder; here
 * is what a table cannot say.
 */
import type { Localized } from '@/lib/i18n';
import type { RaceId } from '@/lib/race';

type RaceText = {
  h1: string;
  lead: string;
  /** Whose plan the example is. */
  runner: string;
  /** Two or three headings with a paragraph each. */
  parts: [string, string][];
  faq: [string, string][];
};

export const RACE_TEXTS: Record<RaceId, Localized<RaceText>> = {
  '5k': {
    en: {
      h1: '5k training plan for 12 weeks',
      lead: 'Five kilometres is short enough to run hard and long enough to need endurance. The plan builds the endurance first and turns it into speed at the end.',
      runner: 'An example runner with a 25:00 result, four days a week and a longest run of 7 km.',
      parts: [
        [
          'What makes a 5k plan different',
          'The race is run close to the pace of intervals, so repeats matter more here than for any longer distance: 400 and 800 metres in the building weeks, then kilometres at race pace. The taper is a single week, because the total load is smaller and there is less to recover from.',
        ],
        [
          'If you have never run 5 km without stopping',
          'This plan is not the place to start. Alternate running and walking three times a week until half an hour of easy running feels normal. Then come back, enter that easy run as your longest run and pick three days a week.',
        ],
        [
          'On the day',
          'The first kilometre always feels too easy. Run it at the pace of the splits table, not a second quicker, and spend what is left after the third.',
        ],
      ],
      faq: [
        [
          'How long does it take to train for a 5k?',
          'With regular running behind you, 6 to 12 weeks. The shorter version leaves out the base and starts with threshold runs and intervals.',
        ],
        [
          'How many days a week should I run for a 5k?',
          'Three are enough to improve and four are comfortable. Five or six only help if you already run that often.',
        ],
        [
          'Is a 12 km long run too much for a 5k?',
          'It is run slowly and comes once a week. It makes the easy pace easier, and the race stands on that.',
        ],
      ],
    },
    pl: {
      h1: 'Plan treningowy na 5 km, 12 tygodni',
      lead: 'Pięć kilometrów to dystans na tyle krótki, że biegnie się mocno, i na tyle długi, że wymaga wytrzymałości. Plan najpierw buduje wytrzymałość, a na końcu zamienia ją w szybkość.',
      runner: 'Przykładowa osoba z wynikiem 25:00, cztery dni w tygodniu, najdłuższy bieg 7 km.',
      parts: [
        [
          'Czym różni się plan na 5 km',
          'Zawody biegnie się prawie w tempie interwałów, więc powtórzenia znaczą tu więcej niż na dłuższych dystansach: 400 i 800 metrów w tygodniach budowania, potem kilometry w tempie startowym. Luzowanie trwa tylko tydzień, bo całe obciążenie jest mniejsze i jest po czym mniej odpoczywać.',
        ],
        [
          'Jeśli 5 km bez przerwy to jeszcze za dużo',
          'Nie zaczynaj od tego planu. Trzy razy w tygodniu przeplataj bieg z marszem, aż pół godziny spokojnego biegu stanie się czymś zwykłym. Wtedy wróć, wpisz ten bieg jako najdłuższy i wybierz trzy dni w tygodniu.',
        ],
        [
          'W dniu startu',
          'Pierwszy kilometr zawsze wydaje się za łatwy. Przebiegnij go w tempie z tabeli międzyczasów, ani sekundy szybciej, a resztę sił wydaj po trzecim.',
        ],
      ],
      faq: [
        [
          'Ile trwa przygotowanie do biegu na 5 km?',
          'Jeśli biegasz regularnie, od 6 do 12 tygodni. Krótsza wersja pomija bazę i zaczyna od biegów progowych i interwałów.',
        ],
        [
          'Ile razy w tygodniu biegać przed startem na 5 km?',
          'Trzy razy wystarczą, żeby się poprawić, cztery to wygodna liczba. Pięć lub sześć pomaga tylko tym, którzy już tyle biegają.',
        ],
        [
          'Czy wybieganie na 12 km to nie za dużo przed 5 km?',
          'Biegnie się je wolno i raz w tygodniu. Dzięki niemu spokojne tempo staje się lżejsze, a na nim opiera się start.',
        ],
      ],
    },
  },
  '10k': {
    en: {
      h1: '10k training plan for 14 weeks',
      lead: 'A 10k is raced just around the threshold: hard, but steady. So the plan leans on threshold runs, with enough speed to make the race pace feel controlled.',
      runner: 'An example runner with a 50:00 result, four days a week and a longest run of 9 km.',
      parts: [
        [
          'What makes a 10k plan different',
          'Threshold runs and race pace are only seconds apart here. A runner at 50 minutes races at 5:00 a kilometre and has a threshold of 5:03. That is why the runs of the building weeks carry over so directly, and why the last weeks use repeats of two kilometres.',
        ],
        [
          'Breaking 60, 50 or 40 minutes',
          'Those goals need 6:00, 5:00 and 4:00 a kilometre. Enter the result you have, not the one you want: the paces should fit your legs of today. If the predicted time is two or three minutes off the goal, a plan can close the gap. If it is ten, choose a goal in between.',
        ],
        [
          'On the day',
          'Divide the race in your head: three kilometres to settle, four to hold, three to race. If you are gasping at the third marker, you started too fast.',
        ],
      ],
      faq: [
        [
          'How many weeks do I need for a 10k?',
          'Eight are a sensible minimum and 14 are the longest plan the builder makes. More time than that is better spent on easy running first.',
        ],
        [
          'How far should the longest run be for a 10k?',
          'About 16 km, a week before the race, at an easy pace. In the first weeks 9 or 10 km are enough.',
        ],
        [
          'What pace is a 50 minute 10k?',
          '5:00 per kilometre, or 8:03 per mile. At the halfway point the clock should show 25:00.',
        ],
      ],
    },
    pl: {
      h1: 'Plan treningowy na 10 km, 14 tygodni',
      lead: 'Dychę biegnie się w okolicach progu: mocno, ale równo. Dlatego plan opiera się na biegach progowych, z taką dawką szybkości, żeby tempo startowe dało się kontrolować.',
      runner: 'Przykładowa osoba z wynikiem 50:00, cztery dni w tygodniu, najdłuższy bieg 9 km.',
      parts: [
        [
          'Czym różni się plan na 10 km',
          'Bieg progowy i tempo startowe dzieli tu tylko kilka sekund. Kto biega dychę w 50 minut, startuje po 5:00 na kilometr, a jego próg to 5:03. Dlatego praca z tygodni budowania tak dobrze się przenosi, a ostatnie tygodnie korzystają z odcinków po dwa kilometry.',
        ],
        [
          'Złamać 60, 50 albo 40 minut',
          'Te cele to 6:00, 5:00 i 4:00 na kilometr. Wpisz wynik, który masz, a nie ten, o którym marzysz: tempa mają pasować do dzisiejszych nóg. Jeśli do celu brakuje dwóch lub trzech minut, plan może to nadrobić. Jeśli dziesięciu, wybierz cel pośredni.',
        ],
        [
          'W dniu startu',
          'Podziel bieg w głowie: trzy kilometry na uspokojenie, cztery na trzymanie tempa, trzy na ściganie. Jeśli przy trzecim znaczniku brakuje Ci tchu, początek był za szybki.',
        ],
      ],
      faq: [
        [
          'Ile tygodni potrzeba na przygotowanie do 10 km?',
          'Rozsądne minimum to osiem, a najdłuższy plan w kreatorze ma 14. Jeśli czasu jest więcej, lepiej najpierw pobiegać spokojnie.',
        ],
        [
          'Jakie wybieganie przed startem na 10 km?',
          'Najdłuższe około 16 km, tydzień przed startem, w spokojnym tempie. W pierwszych tygodniach wystarczy 9 lub 10 km.',
        ],
        [
          'Jakie tempo daje 10 km w 50 minut?',
          '5:00 na kilometr. W połowie zegar powinien pokazać 25:00.',
        ],
      ],
    },
  },
  half: {
    en: {
      h1: 'Half marathon training plan for 16 weeks',
      lead: 'The half marathon rewards patience: a long run that grows slowly, a pace you can repeat, and two quiet weeks at the end.',
      runner: 'An example runner with a 50:00 10 km, four days a week and a longest run of 12 km.',
      parts: [
        [
          'What makes a half marathon plan different',
          'The long run becomes the main session. It grows from 12 to 19 km and in the last weeks every second one ends at race pace, because that is the skill the race asks for: running the planned pace on tired legs.',
        ],
        [
          'Under two hours, under 1:45',
          'Two hours need 5:41 a kilometre and correspond to about 54:23 over 10 km. For 1:45 the numbers are 4:59 and 47:35. If your 10 km is close to one of those, the goal is realistic for this plan.',
        ],
        [
          'On the day',
          'Hold back for the first five kilometres and drink before you are thirsty. The race starts at kilometre 16. Up to there it should feel like work you know from training.',
        ],
      ],
      faq: [
        [
          'How many weeks does it take to train for a half marathon?',
          'Ten to 16 if you already run three times a week and can cover 8 to 10 km at once. With less behind you, take the full 16.',
        ],
        [
          'Can I run a half marathon on three days a week?',
          'Yes. One run is hard, one easy and one long. Choose three days in the builder and it rearranges the rest.',
        ],
        [
          'What pace is a two hour half marathon?',
          '5:41 per kilometre, or 9:09 per mile. The clock should show about 1:00:00 at halfway.',
        ],
      ],
    },
    pl: {
      h1: 'Plan treningowy na półmaraton, 16 tygodni',
      lead: 'Półmaraton nagradza cierpliwość: powoli rosnące wybieganie, tempo, które umiesz powtórzyć, i dwa spokojne tygodnie na koniec.',
      runner:
        'Przykładowa osoba z wynikiem 50:00 na 10 km, cztery dni w tygodniu, najdłuższy bieg 12 km.',
      parts: [
        [
          'Czym różni się plan na półmaraton',
          'Najważniejszym treningiem staje się długie wybieganie. Rośnie od 12 do 19 km, a w ostatnich tygodniach co drugie kończy się w tempie startowym, bo tego właśnie wymagają zawody: planowanego tempa na zmęczonych nogach.',
        ],
        [
          'Poniżej dwóch godzin, poniżej 1:45',
          'Dwie godziny to 5:41 na kilometr i odpowiadają mniej więcej 54:23 na 10 km. Dla 1:45 te liczby to 4:59 i 47:35. Jeśli Twój wynik na 10 km jest blisko którejś z nich, cel jest dla tego planu realny.',
        ],
        [
          'W dniu startu',
          'Przez pierwsze pięć kilometrów się hamuj i pij, zanim poczujesz pragnienie. Wyścig zaczyna się na szesnastym kilometrze. Do tego miejsca powinno to być znajome uczucie z treningów.',
        ],
      ],
      faq: [
        [
          'Ile tygodni trwa przygotowanie do półmaratonu?',
          'Od 10 do 16, jeśli biegasz już trzy razy w tygodniu i pokonujesz naraz 8 do 10 km. Przy mniejszym doświadczeniu weź pełne 16.',
        ],
        [
          'Czy trzy treningi w tygodniu wystarczą do półmaratonu?',
          'Tak. Jeden bieg jest mocny, jeden spokojny i jeden długi. Wybierz w kreatorze trzy dni, a reszta ułoży się sama.',
        ],
        [
          'Jakie tempo daje półmaraton w dwie godziny?',
          '5:41 na kilometr. W połowie dystansu zegar powinien pokazać około 1:00:00.',
        ],
      ],
    },
  },
  marathon: {
    en: {
      h1: 'Marathon training plan for 20 weeks',
      lead: 'A marathon plan is mostly easy running, a long run that stops at a sensible point, and a taper long enough for the legs to come back.',
      runner:
        'An example runner with a 1:50:00 half marathon, five days a week and a longest run of 16 km.',
      parts: [
        [
          'What makes a marathon plan different',
          'Race pace is slower than threshold and feels easy in training. That is the trap: the race is long enough for an easy pace to become impossible. So the plan has continuous runs at race pace and long runs that end with it, rather than short fast repeats.',
        ],
        [
          'Why the predicted time needs a margin',
          'The formula behind the prediction is often too hopeful over this distance. For half of the recreational runners in one study it was at least ten minutes too fast. If your weekly distance is modest or your result comes from 10 km, start slower than the table says and let the second half decide.',
        ],
        [
          'On the day',
          'Eat what you have tested, drink from the first station on and run the first half as if it were the way to the start. If you pass people after kilometre 30, you did it right.',
        ],
      ],
      faq: [
        [
          'How long does marathon training take?',
          'Fourteen to 20 weeks, and a year of regular running before that is a good idea. The builder will warn you when the weeks are too few.',
        ],
        [
          'How many kilometres a week for a marathon?',
          'This example starts at around 45 km and reaches about 80 km with five runs a week. With three or four days it is less. More only helps when you recover from it.',
        ],
        [
          'What pace is a four hour marathon?',
          '5:41 per kilometre, or 9:09 per mile. The halfway mark comes up at 2:00:00 in an even race.',
        ],
      ],
    },
    pl: {
      h1: 'Plan treningowy na maraton, 20 tygodni',
      lead: 'Plan do maratonu to głównie spokojne bieganie, wybieganie, które zatrzymuje się w rozsądnym miejscu, i luzowanie na tyle długie, żeby nogi zdążyły wrócić.',
      runner:
        'Przykładowa osoba z wynikiem 1:50:00 w półmaratonie, pięć dni w tygodniu, najdłuższy bieg 16 km.',
      parts: [
        [
          'Czym różni się plan na maraton',
          'Tempo startowe jest wolniejsze od progowego i na treningu wydaje się łatwe. To pułapka: zawody są tak długie, że łatwe tempo przestaje być możliwe. Dlatego w planie są ciągłe biegi w tempie startowym i wybiegania, które się nim kończą, a nie krótkie szybkie powtórzenia.',
        ],
        [
          'Dlaczego prognoza potrzebuje zapasu',
          'Wzór, z którego pochodzi prognoza, na tym dystansie bywa zbyt optymistyczny. W jednym z badań dla połowy biegaczy amatorów był za szybki o co najmniej dziesięć minut. Jeśli biegasz niewiele kilometrów tygodniowo albo Twój wynik pochodzi z 10 km, zacznij wolniej, niż mówi tabela, i niech zdecyduje druga połowa.',
        ],
        [
          'W dniu startu',
          'Jedz to, co masz sprawdzone, pij od pierwszego punktu i przebiegnij pierwszą połowę tak, jakby była dojściem na start. Jeśli po trzydziestym kilometrze wyprzedzasz innych, poszło dobrze.',
        ],
      ],
      faq: [
        [
          'Ile trwa przygotowanie do maratonu?',
          'Od 14 do 20 tygodni, a wcześniej warto mieć za sobą rok regularnego biegania. Kreator ostrzeże, gdy tygodni będzie za mało.',
        ],
        [
          'Ile kilometrów tygodniowo przed maratonem?',
          'Ten przykład zaczyna się od około 45 km i dochodzi do około 80 km przy pięciu biegach w tygodniu. Przy trzech lub czterech dniach jest mniej. Więcej pomaga tylko wtedy, gdy zdążysz odpocząć.',
        ],
        [
          'Jakie tempo daje maraton w cztery godziny?',
          '5:41 na kilometr. W równym biegu połowę mija się po 2:00:00.',
        ],
      ],
    },
  },
};
