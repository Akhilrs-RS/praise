import hydraulicImg from '../assets/hydraulic-brick-machine.jpg';
import hopperImg from '../assets/hopper-concrete-mixer.jpg';
import interlockImg from '../assets/interlock-vibrator-table.jpg';
import panMixerImg from '../assets/pan-mixer.jpg';
import soilSievingImg from '../assets/soil-sieving-machine.jpg';
import mudBrickImg from '../assets/mud-brick-machine.jpg';
import twoWheelTrolleyImg from '../assets/arbana-trolley-two-wheels.jpg';
import singleWheelTrolleyImg from '../assets/arbana-trolley-single-wheel.jpg';

export const WHATSAPP_NUMBER = '910000000000';

export const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#machines', label: 'Products' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export const HERO_TITLE_LINES = [
  {
    className: 'l1',
    words: [
      { text: 'Engineering', highlight: false },
      { text: 'Strength', highlight: true },
    ],
  },
  {
    className: 'l2',
    words: [
      { text: 'Building', highlight: false },
      { text: 'Trust', highlight: true },
    ],
  },
  {
    className: 'l3',
    words: [
      { text: 'Shaping', highlight: false },
      { text: 'the', highlight: false },
      { text: 'Future', highlight: true },
    ],
  },
];

export const HERO_SENTENCE =
  'We Don’t Just Build Machines; We Build The Foundation Of Tomorrow That Build The Future';

export const ABOUT_CARDS = [
  {
    title: 'Our mission',
    description:
      'To build dependable, affordable machinery that helps brick and block makers produce better products with less effort.',
  },
  {
    title: 'Our vision',
    description:
      'To be a trusted name in brick and block making machinery, known for strength, honest service and long machine life.',
  },
  {
    title: 'Our expertise',
    description:
      'Design, fabrication, assembly, installation and after-sales support, all from one workshop.',
  },
];

export const WHY_CARDS = [
  {
    title: 'One supplier, full line',
    description:
      'Get the press, mixers, sieve and trolleys from one maker, so every machine works together.',
  },
  {
    title: 'Made to your sizes',
    description: 'Moulds and accessories are made for the bricks and blocks your market buys.',
  },
  {
    title: 'Spares and support',
    description: 'Accessories and replacement parts are available for every machine we make.',
  },
];

export const MANUFACTURING_CARDS = [
  {
    title: 'Fabrication',
    description: 'Steel is cut, bent, welded and machined to the design of each machine.',
  },
  {
    title: 'Assembly',
    description: 'Frames, hydraulics, motors, moulds and fittings are assembled and aligned.',
  },
  {
    title: 'Testing & quality control',
    description: 'Each machine is run and checked before it leaves the workshop.',
  },
  {
    title: 'Production capability',
    placeholders: true,
  },
];

export const SERVICE_CARDS = [
  {
    title: 'Installation',
    description: 'Delivery, setting up and commissioning of your machine at site.',
  },
  {
    title: 'Maintenance',
    description: 'Routine checks and servicing to keep output steady.',
  },
  {
    title: 'Repair',
    description: 'Quick repair of hydraulics, motors, moulds and frames.',
  },
  {
    title: 'Technical support',
    description: 'Phone and WhatsApp guidance for operators.',
  },
  {
    title: 'Custom engineering',
    description: 'Moulds and machine changes made to your block and brick sizes.',
  },
  {
    title: 'Spare parts',
    description: 'Spare parts and replacement components for every machine we make.',
  },
];

export const GALLERY_TILES = [
  { title: 'Factory & workshop', placeholder: 'Add factory photos' },
  { title: 'Customer installations', placeholder: 'Add delivered machines and project photos' },
  { title: 'Machines in operation', placeholder: 'Add product videos' },
];

export const CLIENT_CARDS = [
  { placeholder: 'Add customer feedback', title: 'Customer name, company' },
  { placeholder: 'Add customer feedback', title: 'Customer name, company' },
  { placeholder: 'Add client companies and business partners', title: 'Partners' },
];

export const ENQUIRY_OPTIONS = [
  'Hydraulic brick machine',
  'Brick moulds',
  'Hopper concrete mixer',
  'Interlock vibrator table',
  'Pan mixer',
  'Soil sieving machine',
  'Mud brick machine',
  'Arbana trolley, two wheels',
  'Arbana trolley, single wheel',
  'Spare parts or service',
  'Other',
];

export const MACHINE_CATEGORIES = [
  {
    title: 'Concrete brick making machines',
    description: 'Presses and mixers for making concrete bricks and blocks.',
    products: [
      {
        name: 'Hydraulic brick machine',
        image: hydraulicImg,
        alt: 'Hydraulic brick machine',
        description:
          'Presses strong, uniform hollow blocks, solid concrete blocks and bricks with hydraulic force. Built for steady daily production.',
        accessories: 'moulds in your brick sizes, pallets, hydraulic fittings',
        specs: [
          { label: 'Capacity (units / hour):', value: 'add' },
          { label: 'Motor / power:', value: 'add' },
          { label: 'Size and weight:', value: 'add' },
        ],
      },
      {
        name: 'Hopper concrete mixer',
        image: hopperImg,
        alt: 'Hopper concrete mixer',
        description:
          'Mixes concrete evenly and tips it through a hopper so batches are fast and consistent.',
        accessories: 'hopper, drive unit, spare blades',
        specs: [
          { label: 'Capacity (units / hour):', value: 'add' },
          { label: 'Motor / power:', value: 'add' },
          { label: 'Size and weight:', value: 'add' },
        ],
      },
      {
        name: 'Brick moulds',
        image: null,
        alt: 'Brick moulds',
        description:
          'Precision moulds for the hydraulic brick machine, made to the brick and block sizes you sell.',
        accessories: 'mould liners, spare mould sets',
        specs: [
          { label: 'Block / brick sizes:', value: 'add' },
          { label: 'Material:', value: 'add' },
          { label: 'Fits machine:', value: 'add' },
        ],
      },
    ],
  },
  {
    title: 'Interlockings',
    description: 'Equipment for making interlocking bricks and pavers.',
    products: [
      {
        name: 'Interlock vibrator table',
        image: interlockImg,
        alt: 'Interlock vibrator table',
        description:
          'Vibrates the mould to compact material for dense interlocking bricks and pavers.',
        accessories: 'interlock moulds, vibrator motor',
        specs: [
          { label: 'Capacity (units / hour):', value: 'add' },
          { label: 'Motor / power:', value: 'add' },
          { label: 'Size and weight:', value: 'add' },
        ],
      },
      {
        name: 'Pan mixer',
        image: panMixerImg,
        alt: 'Pan mixer',
        description:
          'Blends pigment and material thoroughly so colour stays even across every batch.',
        accessories: 'mixing blades, discharge gate',
        specs: [
          { label: 'Capacity (units / hour):', value: 'add' },
          { label: 'Motor / power:', value: 'add' },
          { label: 'Size and weight:', value: 'add' },
        ],
      },
    ],
  },
  {
    title: 'Mud brick machine',
    description: 'Preparing soil and making mud bricks.',
    products: [
      {
        name: 'Soil sieving machine',
        image: soilSievingImg,
        alt: 'Soil sieving machine',
        description:
          'Removes stones and lumps from soil so you get clean, fine material for brick making.',
        accessories: 'sieve meshes in several sizes',
        specs: [
          { label: 'Capacity (units / hour):', value: 'add' },
          { label: 'Motor / power:', value: 'add' },
          { label: 'Size and weight:', value: 'add' },
        ],
      },
      {
        name: 'Mud brick machine',
        image: mudBrickImg,
        alt: 'Mud brick machine',
        description:
          'Forms mud and stabilised soil bricks quickly, with less labour than hand moulding.',
        accessories: 'mud brick moulds',
        specs: [
          { label: 'Capacity (units / hour):', value: 'add' },
          { label: 'Motor / power:', value: 'add' },
          { label: 'Size and weight:', value: 'add' },
        ],
      },
    ],
  },
  {
    title: 'Arbana trolleys',
    description: 'Trolleys for moving bricks, soil and concrete around the site.',
    products: [
      {
        name: 'Arbana trolley, two wheels',
        image: twoWheelTrolleyImg,
        alt: 'Two-wheel Arbana trolley',
        description:
          'A deep steel tray on two pneumatic wheels. Carries heavier loads of bricks, soil and concrete with stable balance.',
        accessories: 'wheels, tyres, handles',
        specs: [
          { label: 'Tray capacity:', value: 'add' },
          { label: 'Wheels / tyres:', value: 'add' },
          { label: 'Weight:', value: 'add' },
        ],
      },
      {
        name: 'Arbana trolley, single wheel',
        image: singleWheelTrolleyImg,
        alt: 'Single-wheel Arbana trolley',
        description:
          'A light single-wheel barrow that turns easily in tight spaces and on uneven ground.',
        accessories: 'wheel, tyre, handles',
        specs: [
          { label: 'Tray capacity:', value: 'add' },
          { label: 'Wheel / tyre:', value: 'add' },
          { label: 'Weight:', value: 'add' },
        ],
      },
    ],
  },
];

export const GALLERY_SHOTS = MACHINE_CATEGORIES.flatMap((cat) =>
  cat.products.filter((p) => Boolean(p.image)).map((p) => ({ src: p.image, alt: p.alt }))
);
