const lines = [
  "import { useState, useEffect } from 'react';",
  "import { motion } from 'framer-motion';",
  '',
  'export default function ProductGrid({ products }) {',
  '  const [cart, setCart] = useState([]);',
  "  const [query, setQuery] = useState('');",
  '',
  '  useEffect(() => {',
  '    document.title = `Cart (${cart.length})`;',
  '  }, [cart]);',
  '',
  '  const visible = products.filter((p) =>',
  '    p.name.toLowerCase().includes(query.toLowerCase()),',
  '  );',
  '',
  '  return (',
  '    <section className="grid gap-6 md:grid-cols-3">',
  '      {visible.map((p) => (',
  '        <motion.article key={p.id} whileHover={{ y: -6 }}>',
  '          <h3 className="text-lg font-semibold">{p.name}</h3>',
  '          <button onClick={() => setCart([...cart, p])}>',
  '            Add to cart',
  '          </button>',
  '        </motion.article>',
  '      ))}',
  '    </section>',
  '  );',
  '}',
  '',
  'const total = cart.reduce((sum, p) => sum + p.price, 0);',
  "localStorage.setItem('cart', JSON.stringify(cart));",
  '',
];
const block = lines.join('\n') + '\n\n';
export default function CodeBackground() {
  const col = (cls, dur) => (
    <div className={`absolute top-0 bottom-0 overflow-hidden ${cls}`}>
      <pre
        aria-hidden="true"
        className="code-scroll font-mono text-[11px] leading-5 text-accent-300/[0.2] whitespace-pre"
        style={{ animationDuration: dur }}
      >
        {block.repeat(4)}
      </pre>
    </div>
  );
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_80%,transparent)]"
    >
      {col('left-2 w-[300px]', '70s')}
      {col('left-[26%] w-[300px] hidden md:block', '95s')}
      {col('left-[52%] w-[300px] hidden lg:block', '80s')}
      {col('right-2 w-[300px] hidden xl:block', '105s')}
    </div>
  );
}
