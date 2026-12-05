import BestSeller from '../components/BestSeller'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import NewsletterBox from '../components/NewsletterBox'
import OutPolicy from '../components/OutPolicy'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <Hero/>
      <LatestCollection/>
      <BestSeller/>
      <section className='my-16 grid gap-5 md:grid-cols-2'>
        <Link to='/fit-check' className='group border border-gray-200 bg-[#eaf3ee] p-7 transition hover:-translate-y-1 hover:shadow-lg sm:p-10'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700'>Loom Lab / 01</p>
          <h2 className='prata-regular mt-4 text-3xl text-gray-900'>Fit Check</h2>
          <p className='mt-3 max-w-sm text-sm leading-6 text-gray-600'>Upload your photo and see how a piece could work with your shape before you order.</p>
          <span className='mt-8 inline-flex border-b border-gray-900 pb-1 text-sm font-medium text-gray-900'>Try the preview <span className='ml-2 transition group-hover:translate-x-1'>→</span></span>
        </Link>
        <Link to='/create-design' className='group border border-gray-200 bg-[#f5eee3] p-7 transition hover:-translate-y-1 hover:shadow-lg sm:p-10'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-amber-700'>Loom Lab / 02</p>
          <h2 className='prata-regular mt-4 text-3xl text-gray-900'>Design Studio</h2>
          <p className='mt-3 max-w-sm text-sm leading-6 text-gray-600'>Build your own silhouette, color story, and surface pattern into a production-ready brief.</p>
          <span className='mt-8 inline-flex border-b border-gray-900 pb-1 text-sm font-medium text-gray-900'>Start creating <span className='ml-2 transition group-hover:translate-x-1'>→</span></span>
        </Link>
      </section>
      <OutPolicy/>
      <NewsletterBox/>
      </div>
  )
}

export default Home