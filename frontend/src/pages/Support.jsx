import { useEffect, useMemo, useState } from 'react';

const defaultFaqs = [
  {
    question: 'How do I track my order?',
    answer: 'Go to the Orders page after checkout. Your tracking status and order summary are saved there.',
  },
  {
    question: 'What payment methods are available?',
    answer: 'The checkout supports card payment and cash on delivery options, with a ready payment-method selection flow.',
  },
  {
    question: 'Can I cancel an order?',
    answer: 'Orders can be reviewed from the Orders page. If the status is still processing, you can contact support and we will help.',
  },
  {
    question: 'How do I return a product?',
    answer: 'Use the support form to raise a return request with your order ID and reason. Our team will guide the next steps.',
  },
];

const readStoredTickets = () => {
  const saved = localStorage.getItem('support-tickets');
  if (!saved) return [];

  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }
};

const Support = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    orderId: '',
    category: 'Order issue',
    message: '',
  });
  const [tickets, setTickets] = useState(readStoredTickets);

  useEffect(() => {
    localStorage.setItem('support-tickets', JSON.stringify(tickets));
  }, [tickets]);

  const recentTickets = useMemo(() => tickets.slice(0, 3), [tickets]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      alert('Please fill in your name, email, and message before submitting support request.');
      return;
    }

    const ticket = {
      id: `SUP-${Date.now().toString().slice(-6)}`,
      ...form,
      name: trimmedName,
      email: trimmedEmail,
      orderId: form.orderId.trim(),
      message: trimmedMessage,
      status: 'Open',
      createdAt: new Date().toLocaleString(),
    };

    setTickets((prev) => [ticket, ...prev]);
    setForm({
      name: '',
      email: '',
      orderId: '',
      category: 'Order issue',
      message: '',
    });
    alert('Support request sent successfully.');
  };

  return (
    <div className='py-12'>
      <div className='mb-10 text-center'>
        <p className='mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500'>Support center</p>
        <h1 className='text-3xl font-semibold text-gray-800'>We are here to help</h1>
      </div>

      <div className='grid gap-8 lg:grid-cols-[1.15fr_0.85fr]'>
        <section className='space-y-6'>
          <div className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
            <h2 className='mb-4 text-xl font-semibold text-gray-800'>Frequently asked questions</h2>
            <div className='space-y-4'>
              {defaultFaqs.map((item) => (
                <div key={item.question} className='rounded-xl border border-gray-200 bg-gray-50 p-4'>
                  <p className='font-medium text-gray-800'>{item.question}</p>
                  <p className='mt-2 text-sm leading-6 text-gray-600'>{item.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
            <h2 className='mb-5 text-xl font-semibold text-gray-800'>Submit a support ticket</h2>

            <div className='grid gap-5 md:grid-cols-2'>
              <div>
                <label className='mb-2 block text-sm font-medium text-gray-700'>Name</label>
                <input
                  name='name'
                  value={form.name}
                  onChange={handleChange}
                  className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500'
                  placeholder='Your name'
                />
              </div>

              <div>
                <label className='mb-2 block text-sm font-medium text-gray-700'>Email</label>
                <input
                  type='email'
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                  className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500'
                  placeholder='you@example.com'
                />
              </div>

              <div>
                <label className='mb-2 block text-sm font-medium text-gray-700'>Order ID</label>
                <input
                  name='orderId'
                  value={form.orderId}
                  onChange={handleChange}
                  className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500'
                  placeholder='Optional'
                />
              </div>

              <div>
                <label className='mb-2 block text-sm font-medium text-gray-700'>Issue type</label>
                <select
                  name='category'
                  value={form.category}
                  onChange={handleChange}
                  className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500'
                >
                  <option>Order issue</option>
                  <option>Payment issue</option>
                  <option>Delivery issue</option>
                  <option>Return / refund</option>
                  <option>Product question</option>
                </select>
              </div>
            </div>

            <div className='mt-5'>
              <label className='mb-2 block text-sm font-medium text-gray-700'>Message</label>
              <textarea
                name='message'
                value={form.message}
                onChange={handleChange}
                rows='5'
                className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500'
                placeholder='Tell us your problem or question'
              />
            </div>

            <button type='submit' className='mt-5 rounded-md bg-black px-6 py-3 text-sm font-medium text-white'>Send request</button>
          </form>
        </section>

        <aside className='space-y-6'>
          <div className='rounded-2xl border border-gray-200 bg-black p-6 text-white shadow-sm'>
            <p className='text-sm uppercase tracking-[0.2em] text-gray-300'>Quick help</p>
            <h2 className='mt-3 text-2xl font-semibold'>Need a fast response?</h2>
            <ul className='mt-5 space-y-3 text-sm text-gray-200'>
              <li>📞 +91-987-654-321</li>
              <li>✉️ hello@loomandlabel.com</li>
              <li>⏰ Mon - Sat, 9:00 AM - 8:00 PM</li>
            </ul>
          </div>

          <div className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>
            <h2 className='mb-4 text-xl font-semibold text-gray-800'>Recent support tickets</h2>
            {recentTickets.length ? (
              <div className='space-y-3'>
                {recentTickets.map((ticket) => (
                  <div key={ticket.id} className='rounded-xl border border-gray-200 bg-gray-50 p-3'>
                    <div className='flex items-center justify-between gap-3'>
                      <p className='font-medium text-gray-800'>{ticket.category}</p>
                      <span className='rounded-full bg-green-100 px-2 py-1 text-[10px] font-medium text-green-700'>{ticket.status}</span>
                    </div>
                    <p className='mt-2 text-sm text-gray-600'>{ticket.message}</p>
                    <p className='mt-2 text-[11px] text-gray-500'>{ticket.id} • {ticket.createdAt}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className='text-sm text-gray-500'>No tickets yet. Your latest support requests will appear here.</p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Support;
