import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const palette = [
  { name: 'Ink', value: '#18252a' },
  { name: 'Saffron', value: '#d69243' },
  { name: 'Rose', value: '#b96d76' },
  { name: 'Moss', value: '#65755b' },
  { name: 'Cloud', value: '#e9e7df' },
];

const patterns = [
  { name: 'Solid', className: 'bg-[var(--design-color)]' },
  { name: 'Pinstripe', className: 'bg-[repeating-linear-gradient(90deg,var(--design-color)_0,var(--design-color)_10px,#ffffff33_10px,#ffffff33_12px)]' },
  { name: 'Grid', className: 'bg-[linear-gradient(90deg,#ffffff33_1px,transparent_1px),linear-gradient(#ffffff33_1px,transparent_1px),var(--design-color)] bg-[size:16px_16px]' },
  { name: 'Speckle', className: 'bg-[radial-gradient(#ffffff66_1px,transparent_1px),var(--design-color)] bg-[size:9px_9px]' },
];

const readDesignDraft = () => {
  const fallback = { garment: 'Oversized tee', color: palette[0], pattern: patterns[0], fit: 'Relaxed', brief: 'A quiet everyday piece with a small mark at the chest.' };
  const savedDesign = window.localStorage.getItem('loom-design-draft');
  if (!savedDesign) return fallback;

  try {
    const parsed = JSON.parse(savedDesign);
    return {
      garment: parsed.garment ?? fallback.garment,
      color: palette.find((item) => item.name === parsed.color) ?? fallback.color,
      pattern: patterns.find((item) => item.name === parsed.pattern) ?? fallback.pattern,
      fit: parsed.fit ?? fallback.fit,
      brief: parsed.brief ?? fallback.brief,
    };
  } catch {
    window.localStorage.removeItem('loom-design-draft');
    return fallback;
  }
};

const CreateDesign = () => {
  const [initialDraft] = useState(readDesignDraft);
  const [garment, setGarment] = useState(initialDraft.garment);
  const [color, setColor] = useState(initialDraft.color);
  const [pattern, setPattern] = useState(initialDraft.pattern);
  const [fit, setFit] = useState(initialDraft.fit);
  const [brief, setBrief] = useState(initialDraft.brief);
  const [saved, setSaved] = useState(false);

  const design = useMemo(() => ({ garment, color: color.name, pattern: pattern.name, fit, brief }), [garment, color, pattern, fit, brief]);

  const saveDesign = () => {
    window.localStorage.setItem('loom-design-draft', JSON.stringify(design));
    setSaved(true);
  };

  return (
    <main className='py-10 sm:py-14'>
      <div className='mb-10 max-w-3xl'><p className='mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-700'>Loom Lab / 02</p><h1 className='prata-regular text-4xl leading-tight text-gray-900 sm:text-6xl'>Make the piece you keep looking for.</h1><p className='mt-5 max-w-2xl text-base leading-7 text-gray-600'>Shape a wearable idea from a few choices, then save the brief for a future custom-production flow. This studio keeps the creative part tactile and the specs structured.</p></div>

      <div className='grid gap-6 lg:grid-cols-[0.95fr_1.05fr]'>
        <section className='relative flex min-h-[520px] items-center justify-center overflow-hidden bg-[#eeeae2] p-8'><div className='absolute left-6 top-6 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500'>Live canvas</div><div className='relative mt-7 h-[370px] w-[280px]'><div className='absolute left-1/2 top-0 h-14 w-24 -translate-x-1/2 rounded-b-[40%] bg-gray-100 shadow-inner' /><div style={{ '--design-color': color.value }} className={`absolute left-1/2 top-8 h-[310px] w-[245px] -translate-x-1/2 [clip-path:polygon(19%_0,36%_8%,50%_11%,64%_8%,81%_0,100%_14%,88%_42%,82%_100%,18%_100%,12%_42%,0_14%)] ${pattern.className} shadow-2xl`}><span className='absolute left-1/2 top-[45%] -translate-x-1/2 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80'>Loom<br />Label</span></div><div className='absolute bottom-1 left-1/2 h-5 w-72 -translate-x-1/2 rounded-[50%] bg-gray-400/30 blur-md' /></div><div className='absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-gray-500'><span>{garment} / {fit}</span><span>{color.name} / {pattern.name}</span></div></section>

        <section className='border border-gray-200 bg-white p-5 shadow-sm sm:p-7'><div className='mb-7 flex items-center justify-between'><div><p className='text-lg font-semibold text-gray-900'>Design controls</p><p className='text-sm text-gray-500'>Every choice updates the canvas.</p></div><span className='text-xs font-medium text-gray-400'>DRAFT 001</span></div>
          <label className='mb-2 block text-sm font-medium text-gray-700' htmlFor='garment-type'>Garment type</label><select id='garment-type' value={garment} onChange={(event) => setGarment(event.target.value)} className='mb-6 w-full border border-gray-300 px-3 py-3 text-sm outline-none focus:border-gray-900'><option>Oversized tee</option><option>Classic shirt</option><option>Everyday hoodie</option><option>Relaxed trousers</option></select>
          <p className='mb-2 text-sm font-medium text-gray-700'>Base color</p><div className='mb-6 flex flex-wrap gap-3'>{palette.map((item) => <button type='button' key={item.name} onClick={() => setColor(item)} aria-label={`Choose ${item.name}`} className={`h-9 w-9 rounded-full border-2 ${color.name === item.name ? 'border-gray-900 ring-2 ring-gray-300 ring-offset-2' : 'border-white shadow-sm'}`} style={{ backgroundColor: item.value }} />)}</div>
          <p className='mb-2 text-sm font-medium text-gray-700'>Surface</p><div className='mb-6 grid grid-cols-2 gap-2'>{patterns.map((item) => <button type='button' key={item.name} onClick={() => setPattern(item)} className={`border px-3 py-2 text-left text-sm ${pattern.name === item.name ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-200 text-gray-600'}`}>{item.name}</button>)}</div>
          <p className='mb-2 text-sm font-medium text-gray-700'>Silhouette</p><div className='mb-6 grid grid-cols-3 gap-2'>{['Fitted', 'Relaxed', 'Oversized'].map((item) => <button type='button' key={item} onClick={() => setFit(item)} className={`border px-2 py-2 text-sm ${fit === item ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-200 text-gray-600'}`}>{item}</button>)}</div>
          <label className='mb-2 block text-sm font-medium text-gray-700' htmlFor='design-brief'>Your creative brief</label><textarea id='design-brief' value={brief} onChange={(event) => { setBrief(event.target.value); setSaved(false); }} rows='4' className='w-full resize-none border border-gray-300 px-3 py-3 text-sm leading-6 outline-none focus:border-gray-900' placeholder='Describe the mood, graphic, fabric, or detail you want...' />
          <div className='mt-6 flex flex-col gap-3 sm:flex-row'><button type='button' onClick={saveDesign} className='flex-1 bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-700'>{saved ? 'Draft saved' : 'Save design brief'}</button><Link to='/collection' className='flex-1 border border-gray-900 px-5 py-3 text-center text-sm font-medium text-gray-900'>Shop existing pieces</Link></div>
        </section>
      </div>

      <section className='mt-8 border border-gray-200 bg-[#f6f3ed] p-5 sm:p-7'><div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'><div><p className='text-xs font-semibold uppercase tracking-[0.2em] text-amber-700'>What happens next</p><h2 className='mt-2 text-xl font-semibold text-gray-900'>A production-ready brief, not a vague moodboard.</h2><p className='mt-2 max-w-2xl text-sm leading-6 text-gray-600'>Your choices are saved locally as a draft. A future custom-order API can use this same object to generate a preview, confirm fabric availability, and quote the piece.</p></div><pre className='overflow-auto bg-gray-900 p-4 text-xs leading-5 text-amber-100'>{JSON.stringify(design, null, 2)}</pre></div></section>
    </main>
  );
};

export default CreateDesign;
