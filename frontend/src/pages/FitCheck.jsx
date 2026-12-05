import { useContext, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.js';

const getImage = (product) => (Array.isArray(product?.image) ? product.image[0] : product?.image);

const FitCheck = () => {
  const { products } = useContext(ShopContext);
  const fileInputRef = useRef(null);
  const [personImage, setPersonImage] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState(products[0]?._id ?? '');
  const [category, setCategory] = useState('upper_body');
  const [status, setStatus] = useState('idle');
  const [request, setRequest] = useState(null);

  const selectedProduct = useMemo(
    () => products.find((product) => product._id === selectedProductId) ?? products[0],
    [products, selectedProductId]
  );

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    setPersonImage({ name: file.name, url: URL.createObjectURL(file) });
    setStatus('idle');
    setRequest(null);
  };

  const runFitCheck = () => {
    if (!personImage || !selectedProduct) return;
    const nextRequest = {
      person_image: personImage.name,
      garment_image: selectedProduct.name,
      garment_description: selectedProduct.description,
      category,
    };
    setRequest(nextRequest);
    setStatus('complete');
  };

  return (
    <main className='py-10 sm:py-14'>
      <div className='mb-10 max-w-3xl'>
        <p className='mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700'>Loom Lab / 01</p>
        <h1 className='prata-regular text-4xl leading-tight text-gray-900 sm:text-6xl'>See the fit before you commit.</h1>
        <p className='mt-5 max-w-2xl text-base leading-7 text-gray-600'>Upload a clear photo, pick a Loom & Label piece, and prepare a virtual try-on request. Your image stays in this browser demo until a VTON provider is connected.</p>
      </div>

      <div className='grid gap-6 lg:grid-cols-[1.1fr_0.9fr]'>
        <section className='border border-gray-200 bg-white p-4 shadow-sm sm:p-6'>
          <div className='mb-5 flex items-center justify-between'>
            <div><p className='text-lg font-semibold text-gray-900'>Your photo</p><p className='text-sm text-gray-500'>Front-facing, good light works best.</p></div>
            <span className='text-xs font-medium text-gray-400'>STEP 01</span>
          </div>
          <div className='relative flex min-h-[360px] items-center justify-center overflow-hidden border border-dashed border-gray-300 bg-[#f2efe9]'>
            {personImage ? <img src={personImage.url} alt='Your uploaded fit check photo' className='h-full max-h-[520px] w-full object-contain' /> : <div className='px-8 text-center'><div className='mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl shadow-sm'>+</div><p className='font-medium text-gray-800'>Drop in a photo of yourself</p><p className='mt-2 text-sm text-gray-500'>JPG, PNG up to 10 MB</p></div>}
            <input ref={fileInputRef} type='file' accept='image/png,image/jpeg,image/webp' onChange={handlePhoto} className='hidden' />
          </div>
          <button type='button' onClick={() => fileInputRef.current?.click()} className='mt-4 w-full border border-gray-900 bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-700'>{personImage ? 'Replace photo' : 'Choose a photo'}</button>
          <p className='mt-3 text-xs leading-5 text-gray-500'>For an accurate result, use a full-body image with minimal occlusion. Avoid uploading sensitive images you do not have permission to use.</p>
        </section>

        <section className='border border-gray-200 bg-[#eef5f0] p-4 shadow-sm sm:p-6'>
          <div className='mb-5 flex items-center justify-between'><div><p className='text-lg font-semibold text-gray-900'>Pick your piece</p><p className='text-sm text-gray-500'>STEP 02</p></div><span className='text-2xl'>↗</span></div>
          <label className='mb-2 block text-sm font-medium text-gray-700' htmlFor='garment'>Garment</label>
          <select id='garment' value={selectedProduct?._id ?? ''} onChange={(event) => setSelectedProductId(event.target.value)} className='w-full border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-gray-900'>
            {products.slice(0, 12).map((product) => <option key={product._id} value={product._id}>{product.name}</option>)}
          </select>
          {selectedProduct && <div className='mt-4 flex gap-4 border border-gray-200 bg-white p-3'><img src={getImage(selectedProduct)} alt={selectedProduct.name} className='h-28 w-24 object-cover' /><div><p className='font-medium text-gray-900'>{selectedProduct.name}</p><p className='mt-1 text-sm text-gray-500'>{selectedProduct.category} / {selectedProduct.subCategory}</p><p className='mt-3 font-semibold text-gray-900'>₹{selectedProduct.price}</p></div></div>}
          <label className='mb-2 mt-6 block text-sm font-medium text-gray-700' htmlFor='category'>Try-on category</label>
          <select id='category' value={category} onChange={(event) => setCategory(event.target.value)} className='w-full border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-gray-900'><option value='upper_body'>Upper body</option><option value='lower_body'>Lower body</option><option value='full_body'>Full body</option></select>
          <button type='button' disabled={!personImage} onClick={runFitCheck} className='mt-8 w-full bg-emerald-800 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-gray-300'>Generate fit preview</button>
          {!personImage && <p className='mt-3 text-center text-xs text-gray-500'>Add your photo to unlock the preview.</p>}
        </section>
      </div>

      {status === 'complete' && request && <section className='mt-8 border border-emerald-200 bg-white p-5 shadow-sm sm:p-7'><div className='flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between'><div><p className='text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700'>Preview ready</p><h2 className='mt-2 text-2xl font-semibold text-gray-900'>Your fit check request is prepared.</h2><p className='mt-2 max-w-2xl text-sm leading-6 text-gray-600'>This front-end preview confirms the inputs and prompt contract. Connect an IDM-VTON, TryOnDiffusion, or Replicate endpoint to replace this state with the generated image.</p></div><div className='flex gap-3'><Link to={`/product/${selectedProduct?._id}`} className='border border-gray-900 px-4 py-3 text-sm font-medium text-gray-900'>View garment</Link><Link to='/support' className='bg-gray-900 px-4 py-3 text-sm font-medium text-white'>Need sizing help?</Link></div></div><pre className='mt-6 overflow-auto bg-gray-950 p-4 text-xs leading-6 text-emerald-100'>{JSON.stringify(request, null, 2)}</pre></section>}

      <div className='mt-10 grid gap-4 border-t border-gray-200 pt-7 text-sm text-gray-600 sm:grid-cols-3'><div><span className='font-semibold text-gray-900'>01 / Photo</span><p className='mt-1'>Use a clear, consented image.</p></div><div><span className='font-semibold text-gray-900'>02 / Garment</span><p className='mt-1'>The exact catalog item is passed as input.</p></div><div><span className='font-semibold text-gray-900'>03 / Provider</span><p className='mt-1'>A model endpoint returns the final render.</p></div></div>
    </main>
  );
};

export default FitCheck;
