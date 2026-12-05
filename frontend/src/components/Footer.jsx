import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <div>
      <div className='my-10 mt-40 flex flex-col gap-14 text-sm sm:grid sm:grid-cols-[3fr_1fr_1fr]'>
        <div>
          <img src={assets.logo} className='mb-5 h-10 w-auto object-contain' alt='Loom & Label logo' />
          <p className='w-full text-gray-600 md:w-2/3'>
            Premium essentials for everyday wear, combining clean silhouettes, premium comfort, and lasting quality.
          </p>
        </div>

        <div>
          <p className='mb-5 text-xl font-medium'>COMPANY</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/about'>About us</Link></li>
            <li><Link to='/collection'>Collection</Link></li>
            <li><Link to='/fit-check'>Fit Check</Link></li>
            <li><Link to='/create-design'>Design Studio</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className='mb-6 text-xl font-medium'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>+91-987-654-321</li>
            <li>hello@loomandlabel.com</li>
          </ul>
        </div>
      </div>

      <div>
        <hr />
        <p className='py-5 text-center text-sm'>Copyright 2026 © Loom & Label. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;