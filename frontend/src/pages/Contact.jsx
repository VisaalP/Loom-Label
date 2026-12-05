const Contact = () => {
  return (
    <div className='py-12'>
      <div className='mb-10 text-center'>
        <p className='mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>Contact us</p>
        <h1 className='text-3xl font-semibold text-gray-800'>We’d love to hear from you</h1>
      </div>

      <div className='grid gap-10 md:grid-cols-[1.2fr_0.8fr]'>
        <form className='space-y-5 rounded-2xl border border-gray-200 bg-gray-50 p-6'>
          <div>
            <label className='mb-2 block text-sm font-medium text-gray-700'>Name</label>
            <input type='text' className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500' placeholder='Your name' />
          </div>

          <div>
            <label className='mb-2 block text-sm font-medium text-gray-700'>Email</label>
            <input type='email' className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500' placeholder='you@example.com' />
          </div>

          <div>
            <label className='mb-2 block text-sm font-medium text-gray-700'>Message</label>
            <textarea rows='5' className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500' placeholder='Tell us how we can help' />
          </div>

          <button type='submit' className='rounded-md bg-black px-6 py-3 text-sm font-medium text-white'>Send message</button>
        </form>

        <div className='rounded-2xl border border-gray-200 bg-white p-6'>
          <p className='mb-4 text-xl font-semibold text-gray-800'>Store details</p>
          <ul className='space-y-3 text-gray-600'>
            <li>📍 24 Marketplace Street, Bengaluru</li>
            <li>📞 +91-987-654-321</li>
            <li>✉️ hello@loomandlabel.com</li>
            <li>⏰ Mon - Sat, 9:00 AM - 8:00 PM</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Contact;