/**
 * js/questions.js
 * Quiz categories, difficulty time limits, 60-question bank across all
 * categories and difficulties, async loading with Promises/async-await,
 * and safe shuffling with preserved correctIndex mapping.
 */

export const CATEGORIES = [
  {
    name: 'JavaScript',
    icon: '⚡',
    description: 'Closures, event loop, Promises, array methods, and ES6+ fundamentals.'
  },
  {
    name: 'HTML',
    icon: '🧱',
    description: 'Semantic markup, forms, accessibility, media, and document structure.'
  },
  {
    name: 'CSS',
    icon: '🎨',
    description: 'Flexbox, Grid, specificity, custom properties, and responsive layouts.'
  },
  {
    name: 'General Knowledge',
    icon: '🌍',
    description: 'Science, geography, history, inventions, and world facts.'
  }
];

export const DIFFICULTY_TIME_LIMITS = {
  Easy: 90,
  Medium: 120,
  Hard: 150
};

const QUESTION_BANK = {
  JavaScript: {
    Easy: [
      {
        id: 'js-e-1',
        question: 'Which keyword declares a block-scoped variable that cannot be reassigned?',
        options: ['const', 'var', 'let', 'static'],
        correctIndex: 0,
        explanation: '`const` declares a block-scoped binding whose reference cannot be reassigned.'
      },
      {
        id: 'js-e-2',
        question: 'What does `typeof null` return in JavaScript?',
        options: ['"object"', '"null"', '"undefined"', '"boolean"'],
        correctIndex: 0,
        explanation: 'A historical quirk in JavaScript causes `typeof null` to return `"object"`.'
      },
      {
        id: 'js-e-3',
        question: 'Which array method creates a new array with elements that pass a test?',
        options: ['filter()', 'forEach()', 'splice()', 'push()'],
        correctIndex: 0,
        explanation: '`filter()` returns a new array containing only elements for which the predicate returns truthy.'
      },
      {
        id: 'js-e-4',
        question: 'Which operator checks both value and type equality without type coercion?',
        options: ['===', '==', '=', '!='],
        correctIndex: 0,
        explanation: 'Strict equality (`===`) requires both operands to have the same type and value.'
      },
      {
        id: 'js-e-5',
        question: 'Which method converts a JSON string into a JavaScript object?',
        options: ['JSON.parse()', 'JSON.stringify()', 'JSON.toObject()', 'JSON.decode()'],
        correctIndex: 0,
        explanation: '`JSON.parse()` parses valid JSON text into a JavaScript value or object.'
      }
    ],
    Medium: [
      {
        id: 'js-m-1',
        question: 'What is the output order of: Promise.resolve().then(() => console.log(1)); console.log(2);?',
        options: ['2 then 1', '1 then 2', 'Only 2', 'Throws ReferenceError'],
        correctIndex: 0,
        explanation: 'Synchronous code (`2`) executes on the call stack before Promise microtasks (`1`).'
      },
      {
        id: 'js-m-2',
        question: 'What does a closure allow a function to do?',
        options: [
          'Access variables from its outer lexical scope even after the outer function returns',
          'Access only global variables declared with `var`',
          'Modify `const` variables declared in other modules',
          'Run on a separate OS thread automatically'
        ],
        correctIndex: 0,
        explanation: 'Closures capture references to variables in their lexical scope chain.'
      },
      {
        id: 'js-m-3',
        question: 'Which operator safely accesses a nested property if an intermediate value is null or undefined?',
        options: ['Optional chaining (`?.`)', 'Nullish coalescing (`??`)', 'Logical OR (`||`)', 'Spread syntax (`...`)'],
        correctIndex: 0,
        explanation: 'Optional chaining (`?.`) short-circuits and evaluates to `undefined` instead of throwing.'
      },
      {
        id: 'js-m-4',
        question: 'What does the nullish coalescing operator (`??`) return on the left side?',
        options: [
          'The right-hand value only when the left-hand value is `null` or `undefined`',
          'The right-hand value for any falsy value including `0` and `""`',
          'A boolean true/false comparison',
          'The left-hand value only if it is an object'
        ],
        correctIndex: 0,
        explanation: '`??` treats only `null` and `undefined` as nullish, preserving `0`, `false`, and `""`.'
      },
      {
        id: 'js-m-5',
        question: 'Which array method reduces all elements into a single accumulated value?',
        options: ['reduce()', 'map()', 'some()', 'find()'],
        correctIndex: 0,
        explanation: '`reduce()` runs a reducer callback across each element to build a single result.'
      }
    ],
    Hard: [
      {
        id: 'js-h-1',
        question: 'What does `await` do inside an `async` function?',
        options: [
          'Pauses that async function until the Promise settles without blocking the main thread',
          'Freezes the entire browser UI until the Promise resolves',
          'Moves loops onto a Web Worker automatically',
          'Retries rejected Promises three times by default'
        ],
        correctIndex: 0,
        explanation: '`await` suspends execution of the async function and yields control back to the event loop.'
      },
      {
        id: 'js-h-2',
        question: 'What does `Object.freeze(obj)` enforce on an object?',
        options: [
          'Prevents adding, deleting, or changing direct properties (shallowly)',
          'Deep-freezes all nested objects and arrays recursively',
          'Converts every property into a non-enumerable getter',
          'Prevents reading properties from `obj`'
        ],
        correctIndex: 0,
        explanation: '`Object.freeze()` is shallow—nested objects inside `obj` can still be mutated.'
      },
      {
        id: 'js-h-3',
        question: 'Why does `[10, 2, 1].sort()` return `[1, 10, 2]` without a comparator?',
        options: [
          'Default `sort()` converts values to UTF-16 strings and sorts lexicographically',
          'It sorts numbers from smallest to largest by default',
          'It places even numbers before odd numbers',
          'It mutates only positive integers'
        ],
        correctIndex: 0,
        explanation: 'Without `(a, b) => a - b`, elements are compared as strings (`"1"`, `"10"`, `"2"`).'
      },
      {
        id: 'js-h-4',
        question: 'What does `Promise.allSettled([p1, p2])` resolve to?',
        options: [
          'An array of outcome objects (`status`, `value`/`reason`) after every Promise settles',
          'Only the first fulfilled Promise value',
          'Immediately rejects if any single Promise rejects',
          'A single boolean indicating overall success'
        ],
        correctIndex: 0,
        explanation: '`Promise.allSettled()` waits for all Promises to finish and reports each one’s status.'
      },
      {
        id: 'js-h-5',
        question: 'In a regular function call `fn()`, what is `this` in strict mode or ES modules?',
        options: ['`undefined`', 'Always the `document` object', 'The calling button element', 'A new empty object'],
        correctIndex: 0,
        explanation: 'In strict mode and ES modules, standalone function calls leave `this` as `undefined`.'
      }
    ]
  },

  HTML: {
    Easy: [
      {
        id: 'html-e-1',
        question: 'Which HTML element represents the primary dominant content of a page?',
        options: ['<main>', '<section>', '<aside>', '<header>'],
        correctIndex: 0,
        explanation: '`<main>` contains the central content unique to the document.'
      },
      {
        id: 'html-e-2',
        question: 'Which attribute provides fallback text when an `<img>` cannot load?',
        options: ['alt', 'title', 'aria-label', 'placeholder'],
        correctIndex: 0,
        explanation: 'The `alt` attribute provides alternative text for images and screen readers.'
      },
      {
        id: 'html-e-3',
        question: 'Which `<input>` type masks characters as the user types?',
        options: ['password', 'hidden', 'secret', 'masked'],
        correctIndex: 0,
        explanation: '`<input type="password">` obscures entered text on screen.'
      },
      {
        id: 'html-e-4',
        question: 'Which tag creates a numbered list?',
        options: ['<ol>', '<ul>', '<dl>', '<list>'],
        correctIndex: 0,
        explanation: '`<ol>` creates an ordered (numbered) list; `<ul>` creates an unordered list.'
      },
      {
        id: 'html-e-5',
        question: 'Which element defines a top-level page heading?',
        options: ['<h1>', '<h6>', '<head>', '<title>'],
        correctIndex: 0,
        explanation: '`<h1>` represents the highest-level heading in the heading hierarchy.'
      }
    ],
    Medium: [
      {
        id: 'html-m-1',
        question: 'Which `<script>` attribute downloads in parallel and executes after HTML parsing in order?',
        options: ['defer', 'async', 'nomodule', 'blocking'],
        correctIndex: 0,
        explanation: '`defer` downloads during parsing, maintains script order, and runs after parsing completes.'
      },
      {
        id: 'html-m-2',
        question: 'How do you explicitly link a `<label>` to an `<input>` element?',
        options: [
          'Set `for` on `<label>` to match the `id` of `<input>`',
          'Set `name` on `<label>` to match the `class` of `<input>`',
          'Wrap both inside a `<span>` with `data-link`',
          'Use `<label target="id">`'
        ],
        correctIndex: 0,
        explanation: 'Matching `label[for]` to `input[id]` links them for assistive tech and label clicks.'
      },
      {
        id: 'html-m-3',
        question: 'Which pairing represents an illustration with a caption?',
        options: ['<figure> with <figcaption>', '<article> with <summary>', '<details> with <caption>', '<picture> with <label>'],
        correctIndex: 0,
        explanation: '`<figure>` wraps self-contained media and `<figcaption>` provides its caption.'
      },
      {
        id: 'html-m-4',
        question: 'Which attribute makes an `<input>` mandatory before form submission?',
        options: ['required', 'validate', 'mandatory', 'needed'],
        correctIndex: 0,
        explanation: 'The boolean `required` attribute tells browsers to enforce a non-empty value on submit.'
      },
      {
        id: 'html-m-5',
        question: 'Which semantic element is best for navigation links?',
        options: ['<nav>', '<section>', '<aside>', '<address>'],
        correctIndex: 0,
        explanation: '`<nav>` identifies major navigation link blocks.'
      }
    ],
    Hard: [
      {
        id: 'html-h-1',
        question: 'Why should interactive buttons use `<button type="button">` instead of a clickable `<div>`?',
        options: [
          'Native buttons include keyboard activation (Enter/Space), focusability, and button role semantics',
          '`<div>` elements cannot listen to click events in modern browsers',
          'Browsers ignore CSS styles applied to `<div>` elements',
          '`<button>` automatically disables form submission'
        ],
        correctIndex: 0,
        explanation: 'Semantic `<button>` elements provide built-in accessibility and keyboard support.'
      },
      {
        id: 'html-h-2',
        question: 'What does `rel="noopener"` on a `target="_blank"` link prevent?',
        options: [
          'The opened page from accessing or changing `window.opener`',
          'Search engines from following the link',
          'CSS stylesheets from loading on the new tab',
          'Cookies from being sent over HTTPS'
        ],
        correctIndex: 0,
        explanation: '`noopener` prevents the newly opened tab from referencing or redirecting the opening page.'
      },
      {
        id: 'html-h-3',
        question: 'Which `<meta>` tag configures responsive viewport width and scaling?',
        options: [
          '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
          '<meta name="responsive" content="true">',
          '<meta charset="utf-8" scale="1.0">',
          '<meta http-equiv="viewport" content="auto">'
        ],
        correctIndex: 0,
        explanation: 'The viewport meta tag sets layout width to the device width at 1.0 scale.'
      },
      {
        id: 'html-h-4',
        question: 'What is the purpose of `<fieldset>` and `<legend>` inside a form?',
        options: [
          'Group related form controls and give the group an accessible caption',
          'Encrypt form data before sending over HTTP',
          'Create a multi-column CSS Grid automatically',
          'Add client-side regex validation'
        ],
        correctIndex: 0,
        explanation: '`<fieldset>` groups related inputs and `<legend>` labels that group for users and screen readers.'
      },
      {
        id: 'html-h-5',
        question: 'Which attribute on `<script type="module">` is enabled by default in browsers?',
        options: ['Deferred execution (`defer`-like behavior)', 'Synchronous parser blocking', 'Global variable pollution', 'Automatic minification'],
        correctIndex: 0,
        explanation: 'Module scripts download in parallel and execute after the HTML document is parsed.'
      }
    ]
  },

  CSS: {
    Easy: [
      {
        id: 'css-e-1',
        question: 'Which CSS property sets text color?',
        options: ['color', 'text-color', 'font-color', 'foreground'],
        correctIndex: 0,
        explanation: '`color` controls the foreground color of text and currentColor.'
      },
      {
        id: 'css-e-2',
        question: 'Which layout system is designed for two-dimensional rows and columns?',
        options: ['CSS Grid', 'Float', 'Inline', 'Static positioning'],
        correctIndex: 0,
        explanation: 'CSS Grid manages rows and columns simultaneously in two dimensions.'
      },
      {
        id: 'css-e-3',
        question: 'How do you declare a CSS custom property named `--brand`?',
        options: ['--brand: #7c3aed;', '$brand: #7c3aed;', '@brand: #7c3aed;', 'var(--brand): #7c3aed;'],
        correctIndex: 0,
        explanation: 'CSS custom properties use `--` prefixes and are accessed with `var(--brand)`.'
      },
      {
        id: 'css-e-4',
        question: 'Which property rounds the corners of a box?',
        options: ['border-radius', 'corner-curve', 'box-round', 'outline-radius'],
        correctIndex: 0,
        explanation: '`border-radius` rounds the corners of an element’s outer border edge.'
      },
      {
        id: 'css-e-5',
        question: 'Which property controls spacing inside an element’s border?',
        options: ['padding', 'margin', 'gap', 'inset'],
        correctIndex: 0,
        explanation: '`padding` adds space inside the border around content; `margin` adds space outside.'
      }
    ],
    Medium: [
      {
        id: 'css-m-1',
        question: 'Under `box-sizing: border-box`, what does `width` include?',
        options: ['Content, padding, and border', 'Content only', 'Content and margin', 'Padding and margin only'],
        correctIndex: 0,
        explanation: '`border-box` includes content, padding, and border inside the declared width and height.'
      },
      {
        id: 'css-m-2',
        question: 'In a flex container with `flex-direction: row`, which axis does `justify-content` align?',
        options: ['Main axis (horizontal)', 'Cross axis (vertical)', 'Z-axis', 'Baseline only'],
        correctIndex: 0,
        explanation: '`justify-content` aligns items along the main axis; `align-items` aligns along the cross axis.'
      },
      {
        id: 'css-m-3',
        question: 'Which selector has higher specificity: `#nav-btn` or `.btn-primary`?',
        options: ['#nav-btn (ID selector)', '.btn-primary (Class selector)', 'Equal specificity', 'Neither has specificity'],
        correctIndex: 0,
        explanation: 'ID selectors outrank class, attribute, and pseudo-class selectors in specificity.'
      },
      {
        id: 'css-m-4',
        question: 'Which property sets space between flex or grid items without outer edges?',
        options: ['gap', 'item-margin', 'cell-spacing', 'track-space'],
        correctIndex: 0,
        explanation: '`gap` (or `row-gap` / `column-gap`) creates gutters strictly between grid or flex items.'
      },
      {
        id: 'css-m-5',
        question: 'Which `position` value makes an element stick within its scroll container past a threshold?',
        options: ['sticky', 'fixed', 'relative', 'static'],
        correctIndex: 0,
        explanation: '`position: sticky` toggles between relative and fixed positioning based on scroll offset.'
      }
    ],
    Hard: [
      {
        id: 'css-h-1',
        question: 'Which properties animate smoothly on the compositor without triggering layout reflow?',
        options: ['`transform` and `opacity`', '`width` and `height`', '`top` and `left`', '`margin` and `padding`'],
        correctIndex: 0,
        explanation: '`transform` and `opacity` can be composited efficiently without layout recalculation.'
      },
      {
        id: 'css-h-2',
        question: 'What does `repeat(auto-fit, minmax(240px, 1fr))` do in CSS Grid?',
        options: [
          'Fits as many columns as possible at least 240px wide and stretches them evenly with `1fr`',
          'Creates a fixed 240-column grid',
          'Hides all cards narrower than 240px',
          'Disables wrapping on small screens'
        ],
        correctIndex: 0,
        explanation: '`auto-fit` with `minmax(240px, 1fr)` creates responsive wrapping tracks that fill row space.'
      },
      {
        id: 'css-h-3',
        question: 'What does the `clamp(min, preferred, max)` function do?',
        options: [
          'Clamps a responsive preferred value between a minimum and maximum bound',
          'Locks a value to the average of three numbers',
          'Rounds pixel values to the nearest integer',
          'Applies styles only in landscape mode'
        ],
        correctIndex: 0,
        explanation: '`clamp(MIN, VAL, MAX)` evaluates to `MIN` if `VAL` is smaller, `MAX` if larger, or `VAL` otherwise.'
      },
      {
        id: 'css-h-4',
        question: 'Which pseudo-class matches an element only when a user navigates to it with keyboard focus?',
        options: [':focus-visible', ':hover', ':target', ':active'],
        correctIndex: 0,
        explanation: '`:focus-visible` highlights keyboard/visible focus without forcing focus rings on every mouse click.'
      },
      {
        id: 'css-h-5',
        question: 'What creates a new stacking context in CSS?',
        options: [
          'Positioned elements with non-auto `z-index`, or `opacity` less than 1, or `transform`',
          'Setting `display: block` on text',
          'Using `font-weight: 700`',
          'Adding a `box-sizing` rule'
        ],
        correctIndex: 0,
        explanation: 'Properties such as non-auto `z-index` on positioned elements, `opacity` less than 1, and `transform` create stacking contexts.'
      }
    ]
  },

  'General Knowledge': {
    Easy: [
      {
        id: 'gk-e-1',
        question: 'Which planet is known as the Red Planet?',
        options: ['Mars', 'Venus', 'Jupiter', 'Mercury'],
        correctIndex: 0,
        explanation: 'Iron oxide dust on Mars gives it a reddish hue.'
      },
      {
        id: 'gk-e-2',
        question: 'What is the chemical formula for water?',
        options: ['H2O', 'CO2', 'NaCl', 'O2'],
        correctIndex: 0,
        explanation: 'Water consists of two hydrogen atoms bonded to one oxygen atom.'
      },
      {
        id: 'gk-e-3',
        question: 'How many continents are commonly recognized on Earth?',
        options: ['7', '5', '6', '8'],
        correctIndex: 0,
        explanation: 'The seven continents are Africa, Antarctica, Asia, Australia/Oceania, Europe, North America, and South America.'
      },
      {
        id: 'gk-e-4',
        question: 'Which gas do plants absorb from the atmosphere for photosynthesis?',
        options: ['Carbon dioxide', 'Oxygen', 'Argon', 'Neon'],
        correctIndex: 0,
        explanation: 'Plants use carbon dioxide, water, and sunlight to produce glucose and oxygen.'
      },
      {
        id: 'gk-e-5',
        question: 'How many hours are in a standard day?',
        options: ['24', '12', '36', '48'],
        correctIndex: 0,
        explanation: 'A standard day is divided into 24 hours.'
      }
    ],
    Medium: [
      {
        id: 'gk-m-1',
        question: 'Which organs primarily filter waste products from human blood?',
        options: ['Kidneys', 'Lungs', 'Spleen', 'Gallbladder'],
        correctIndex: 0,
        explanation: 'The kidneys filter metabolic waste and excess water from the blood.'
      },
      {
        id: 'gk-m-2',
        question: 'Who formulated the three laws of motion and universal gravitation?',
        options: ['Isaac Newton', 'Galileo Galilei', 'Johannes Kepler', 'Nikola Tesla'],
        correctIndex: 0,
        explanation: 'Isaac Newton published these laws in *Philosophiæ Naturalis Principia Mathematica* in 1687.'
      },
      {
        id: 'gk-m-3',
        question: 'Which ocean is the largest on Earth?',
        options: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
        correctIndex: 0,
        explanation: 'The Pacific Ocean is the largest and deepest ocean on Earth.'
      },
      {
        id: 'gk-m-4',
        question: 'Which instrument is used to measure atmospheric pressure?',
        options: ['Barometer', 'Anemometer', 'Hygrometer', 'Seismograph'],
        correctIndex: 0,
        explanation: 'A barometer measures air pressure; an anemometer measures wind speed.'
      },
      {
        id: 'gk-m-5',
        question: 'What is the capital city of Japan?',
        options: ['Tokyo', 'Kyoto', 'Osaka', 'Sapporo'],
        correctIndex: 0,
        explanation: 'Tokyo is the capital and largest metropolitan area of Japan.'
      }
    ],
    Hard: [
      {
        id: 'gk-h-1',
        question: 'Which chemical element has the highest electrical conductivity at room temperature?',
        options: ['Silver', 'Gold', 'Copper', 'Aluminum'],
        correctIndex: 0,
        explanation: 'Silver has higher electrical conductivity than copper and gold.'
      },
      {
        id: 'gk-h-2',
        question: 'In which year did Tim Berners-Lee write the initial World Wide Web proposal at CERN?',
        options: ['1989', '1969', '1983', '1995'],
        correctIndex: 0,
        explanation: 'Tim Berners-Lee drafted the initial World Wide Web proposal at CERN in 1989.'
      },
      {
        id: 'gk-h-3',
        question: 'What is the bending of light as it passes between media of different optical densities called?',
        options: ['Refraction', 'Diffraction', 'Polarization', 'Reflection'],
        correctIndex: 0,
        explanation: 'Refraction occurs because light changes speed when entering a medium with a different refractive index.'
      },
      {
        id: 'gk-h-4',
        question: 'Which planet in our solar system has the shortest day (rotation period)?',
        options: ['Jupiter', 'Mars', 'Venus', 'Earth'],
        correctIndex: 0,
        explanation: 'Jupiter completes a full rotation on its axis in under 10 hours.'
      },
      {
        id: 'gk-h-5',
        question: 'What is the SI unit of electrical resistance?',
        options: ['Ohm', 'Volt', 'Ampere', 'Henry'],
        correctIndex: 0,
        explanation: 'Electrical resistance is measured in ohms (Ω).'
      }
    ]
  }
};

export function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function prepareRandomizedQuestions(rawQuestions) {
  const shuffledQuestions = shuffleArray(rawQuestions);

  return shuffledQuestions.map((q) => {
    const indexedOptions = q.options.map((text, originalIndex) => ({
      text,
      isCorrect: originalIndex === q.correctIndex
    }));

    const shuffledOptions = shuffleArray(indexedOptions);
    const newCorrectIndex = shuffledOptions.findIndex((opt) => opt.isCorrect);

    return {
      id: q.id,
      question: q.question,
      options: shuffledOptions.map((opt) => opt.text),
      correctIndex: newCorrectIndex,
      explanation: q.explanation
    };
  });
}

export function getTotalQuestionCount() {
  return Object.values(QUESTION_BANK).reduce((sum, diffs) => {
    return (
      sum +
      Object.values(diffs).reduce((diffSum, list) => diffSum + list.length, 0)
    );
  }, 0);
}

function fetchQuestionsFromSimulatedApi(category, difficulty, options = {}) {
  const { delayMs = 600, simulateFailure = false } = options;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (simulateFailure) {
        reject(new Error(`Simulated network error while loading ${category} (${difficulty}).`));
        return;
      }

      const categoryPool = QUESTION_BANK[category];
      const difficultyPool = categoryPool ? categoryPool[difficulty] : null;

      if (!Array.isArray(difficultyPool) || difficultyPool.length === 0) {
        reject(new Error(`No questions found for ${category} — ${difficulty}.`));
        return;
      }

      resolve(difficultyPool);
    }, delayMs);
  });
}

export async function loadQuizQuestions(category, difficulty, options = {}) {
  try {
    const rawQuestions = await fetchQuestionsFromSimulatedApi(category, difficulty, options);
    return prepareRandomizedQuestions(rawQuestions);
  } catch (error) {
    throw new Error(error?.message || 'Failed to load quiz questions.');
  }
}

export default QUESTION_BANK;