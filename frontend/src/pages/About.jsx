import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className='py-12'>
      <div className='mb-10 flex flex-col gap-8 md:flex-row md:items-center'>
        <div className='md:w-1/2'>
          <p className='mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>Our Story</p>
          <h1 className='mb-4 text-3xl font-semibold text-gray-800'>Built for comfort, style, and everyday confidence</h1>
          <p className='text-base leading-7 text-gray-600'>
            Loom & Label started with a simple idea: premium essentials should feel personal,
            affordable, and made for real life. We design everyday fashion pieces that balance
            clean silhouettes, durable quality, and easy versatility.
          </p>
        </div>

        <div className='md:w-1/2'>
          <img src={assets.about_img} alt='About Loom & Label' className='w-full rounded-2xl object-cover shadow-lg' />
        </div>
      </div>

      <div className='grid gap-8 md:grid-cols-3'>
        <div className='rounded-2xl border border-gray-200 bg-gray-50 p-6'>
          <p className='mb-3 text-xl font-semibold text-gray-800'>Quality First</p>
          <p className='text-gray-600'>We source fabrics and finishes that hold up to frequent wear without sacrificing style.</p>
        </div>

        <div className='rounded-2xl border border-gray-200 bg-gray-50 p-6'>
          <p className='mb-3 text-xl font-semibold text-gray-800'>Thoughtful Design</p>
          <p className='text-gray-600'>Each collection is built around effortless layering, flattering fits, and timeless color palettes.</p>
        </div>

        <div className='rounded-2xl border border-gray-200 bg-gray-50 p-6'>
          <p className='mb-3 text-xl font-semibold text-gray-800'>Customer Care</p>
          <p className='text-gray-600'>Our support team is here to help with sizing, returns, styling advice, and delivery updates.</p>
        </div>
      </div>
    </div>
  );
};

export default About;