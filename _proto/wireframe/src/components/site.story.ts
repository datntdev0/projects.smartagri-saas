/** Website blocks composed into full pages: a storefront home page and a product listing. */
import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  h,
  Accordion,
  Button,
  Carousel,
  Checkbox,
  ChipGroup,
  FeatureTile,
  Grid,
  HStack,
  Hero,
  MediaCard,
  Section,
  SiteShell,
  Text,
  Link,
  VStack,
  Heading,
  type SiteShellOptions,
} from '..';

const meta: Meta = {
  title: 'COMPONENTS/Site',
  decorators: [(story) => h('div', { class: 'wf-theme' }, story() as HTMLElement)],
};
export default meta;

const shell = (active: string): SiteShellOptions => ({
  announcement: 'For free shipping on orders over $100 and more use code FREESHIPPINGYAY',
  header: {
    nav: [
      { id: 'shop', label: 'Shop' },
      { id: 'subscribe', label: 'Subscribe' },
      { id: 'about', label: 'About' },
    ],
    active,
  },
  footer: {
    newsletter: "Let's stay in touch! Sign up to our newsletter and get the best deals!",
    columns: [
      { title: 'Help', links: ['FAQ', 'Customer service', 'How to guides', 'Contact us'] },
      { title: 'Other', links: ['Privacy Policy', 'Sitemap', 'Subscriptions'] },
    ],
  },
});

const INTRO =
  "At our shop, we believe in the power of herbs to heal and nourish the body. That's why we've carefully curated a selection of the finest herbal teas from around the world.";

const bestsellers = () =>
  Section(
    { tone: 'band' },
    Grid(
      '1fr 1.4fr',
      { gap: 32 },
      VStack({ gap: 12 }, h('h2', { class: 'wf-section__title' }, 'Try our bestsellers'), Text(INTRO, { muted: true, size: 'sm' })),
      Carousel(
        [
          MediaCard({ title: 'Earl Grey', price: '$9', text: 'Bold and Fruit Taste', align: 'center' }),
          MediaCard({ title: 'Jasmine Tea', price: '$9', text: 'Light and Refreshing Taste', align: 'center' }),
          MediaCard({ title: 'Chai', price: '$11', text: 'Warm and Spicy', align: 'center' }),
        ],
        { visible: 2 },
      ),
    ),
  );

export const Home: StoryObj = {
  render: () =>
    SiteShell(
      shell(''),
      Hero({ title: 'Welcome to our Herbal Tea Shop!', text: INTRO, action: Button('Shop now', { variant: 'primary', size: 'sm' }) }),
      Section(
        {},
        Grid(
          3,
          { gap: 48 },
          ['Tea', 'Bundles', 'Subscription'].map((t) => MediaCard({ title: t, media: 110, align: 'center' })),
        ),
      ),
      Section(
        { tone: 'band', align: 'center', title: 'Just in!', subtitle: 'Browse our newest products' },
        Grid(
          3,
          { gap: 16 },
          [
            ['Peppermint Tea', 'New product'],
            ['Rooibos Tea', undefined],
            ['Ginger Tea', 'New product'],
          ].map(([name, badge]) =>
            MediaCard({
              title: name!,
              badge,
              media: 110,
              align: 'center',
              text: 'This refreshing blend is invigorating and soothing. Perfect for settling an upset stomach.',
              action: Button('Buy now', { variant: 'primary', size: 'sm' }),
            }),
          ),
        ),
      ),
      Section(
        { align: 'center', title: 'Love our tea?', subtitle: 'Join our yearly subscription and save 40%! Also, get one extra tea as a bonus. No strings attached, simple one click cancellation.' },
        HStack({ justify: 'center', gap: 64 }, FeatureTile('pipette', 'Pick your favorite tea'), FeatureTile('refresh', 'Choose periodicity'), FeatureTile('x', 'Cancel anytime')),
        HStack({ justify: 'center' }, Button('Subscribe now', { variant: 'primary', size: 'sm' })),
        HStack({ justify: 'center' }, Text('Existing subscriber?', { muted: true, size: 'xs' }), Link('Change your preferences here.', () => {})),
      ),
      bestsellers(),
    ),
};

const PRODUCTS: [string, string][] = [
  ['Green Tea', '$15'], ['White Tea', '$31'], ['Super Matcha', '$12'], ['Rooibos Fruit Tea', '$12'],
  ['White Tea', '$10'], ['Black Tea', '$10'], ['Green Jasmine Tea', '$12'], ['Christmas Rooibos', '$17'],
  ['Green Tea', '$15'], ['White Tea', '$31'], ['Super Matcha', '$12'], ['Rooibos Fruit Tea', '$12'],
];

export const Listing: StoryObj = {
  render: () =>
    SiteShell(
      shell('shop'),
      Hero({ title: 'Green Tea Selection', media: 'right', height: 220 }),
      Section(
        {},
        Grid(
          '180px 1fr',
          { gap: 24 },
          VStack(
            { gap: 12 },
            Heading('Filter', 3),
            Accordion([
              { title: 'Tea type' },
              { title: 'Size' },
              { title: 'Strength' },
              { title: 'Caffeine', open: true, content: [Checkbox('Caffeinated'), Checkbox('Decaffeinated')] },
              { title: 'Source' },
            ]),
          ),
          VStack(
            { gap: 12 },
            ChipGroup({ options: ['Black Tea', 'Green tea', 'Rooibos tea', 'White tea'], active: 'Green tea' }),
            Grid(4, { bordered: true }, PRODUCTS.map(([name, price]) => MediaCard({ title: name, price, media: 64, onClick: () => {} }))),
          ),
        ),
      ),
      bestsellers(),
    ),
};
