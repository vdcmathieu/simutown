/**
 * Passing the news: compare one messenger with a relay in the same square.
 * Ana starts, the first telling is identical, the next two rounds diverge,
 * then the final count stays on screen long enough to compare the two rules.
 */
import { compare, scene, type ActorHandle } from 'simutown';
import { willowSquare } from 'simutown/towns';

function spread(relay: boolean) {
  const title = relay ? 'Everyone passes it on' : 'Only Ana tells people';
  return scene({ title, town: willowSquare, timeOfDay: 10 }, (s) => {
    const colour = relay ? 'teal.1' : 'ochre.2';
    const people = ['ana', 'bo', 'pia', 'raj', 'yuki', 'emil', 'noor', 'mira'].map((name, i) =>
      s.actor(name, { at: [(i < 4 ? 14 : 16) + 3 * (i % 4), i < 4 ? 10 : 16] }));
    s.camera.cut([19, 11], { zoom: 1 });
    const history = [1];
    const chart = () => s.chart('In the know', history, { max: people.length, corner: 'top-left', slot: colour });

    people[0]!.mark('idea');
    chart();
    s.caption('Ana knows the news.');
    s.fadeIn();
    s.wait(2.4);

    for (let round = 1; round <= 3; round++) {
      const known = history.at(-1)!;
      const tellers = relay ? known : 1;
      const edges: [ActorHandle, ActorHandle][] = [];
      for (let i = 0; i < tellers; i++) edges.push([people[i]!, people[known + i]!]);
      s.caption(`Round ${round}. ${tellers === 1 ? 'One messenger.' : tellers + ' messengers.'}`);
      s.network(edges, { slot: colour, hold: 1.2 });
      s.together(() => {
        for (const [, listener] of edges) {
          listener.mark('idea');
          s.ring(listener, { slot: colour });
        }
        history.push(known + tellers);
        chart();
      });
      s.wait(0.7);
    }

    s.caption(`After three rounds, ${history.at(-1)} of ${people.length} know.`);
    s.wait(3.5);
    s.fadeOut();
  });
}

export default compare(spread(false), spread(true), { title: 'Before and after' });
