/**
 * Follow the money. Three coins spent by one neighbour become income for another.
 * Meet at the bakery, agree on a price, watch both wallets during payment, then follow
 * the loaf back to Ana and count all five coins again.
 */
import { scene } from 'simutown';
import { willowSquare } from 'simutown/towns';

export default scene({ title: 'Market exchange', town: willowSquare, timeOfDay: 10 }, (s) => {
  const bo = s.actor('bo', { at: [6, 10], facing: 'right', inventory: { bread: 1 } });
  const ana = s.actor('ana', { at: [13, 10], facing: 'left', inventory: { coin: 5 } });

  s.camera.cut([7, 9], { zoom: 2 });
  s.title('Follow the money', 'Where do the coins go?');
  s.caption('Ana has five coins. Bo has one loaf.');
  ana.walkTo([8, 10], { duration: 2 });
  s.wait(1.6);
  s.clearCaption();
  ana.say('How much for the loaf?');
  bo.say('Three coins.');

  // Bind the counters once. Each wallet updates as the payment leaves or arrives.
  for (const person of [bo, ana]) s.counter(person, { item: 'coin' }, { label: 'Coins', slot: 'ochre.2' });
  s.caption("Watch Ana's wallet as she pays Bo.");
  s.wait(1.5);
  ana.give(bo, 'coin', 3);
  s.wait(1.5);

  s.caption('Bo hands over the loaf.');
  s.wait(0.6);
  bo.give(ana, 'bread');
  s.wait(1.5);

  const total = ana.count('coin') + bo.count('coin');
  s.caption(`Still ${total} coins. Ana's spending is Bo's income.`);
  s.wait(1.5);
  s.together(() => {
    bo.emote('happy');
    ana.emote('heart');
  });
  s.wait(1.8);
  s.fadeOut();
});
