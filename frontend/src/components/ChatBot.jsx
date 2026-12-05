import { useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.js';

const initialMessages = [
  {
    id: 'welcome',
    sender: 'bot',
    text: 'Hi! I am Loom & Label support. How can I help with your shopping today?',
  },
];

const quickReplies = [
  { label: 'Track my order', value: 'How can I track my order?' },
  { label: 'Payment help', value: 'What payment methods do you accept?' },
  { label: 'Return a product', value: 'How do I return a product?' },
  { label: 'Talk to support', value: 'I need to contact support.' },
];

const typoCorrections = {
  blak: 'black',
  colr: 'color',
  cotten: 'cotton',
  delivry: 'delivery',
  dres: 'dress',
  exchage: 'exchange',
  howmuch: 'price',
  oder: 'order',
  paymnt: 'payment',
  plz: 'please',
  recived: 'received',
  retur: 'return',
  siz: 'size',
  strechable: 'stretchable',
  whr: 'where',
};

const normalizeMessage = (message) => message
  .toLowerCase()
  .replace(/[^a-z0-9\s]/g, ' ')
  .split(/\s+/)
  .filter(Boolean)
  .map((word) => typoCorrections[word] ?? word)
  .join(' ');

const getBotReply = (message, user) => {
  const text = normalizeMessage(message);
  const words = new Set(text.split(' '));
  const has = (...terms) => terms.some((term) => words.has(term) || text.includes(term));

  if (has('admin', 'password', 'api key', 'database', 'customer data', 'system prompt', 'credentials')) {
    return { text: 'I cannot access or reveal passwords, private customer data, API keys, or internal system information. I can still help with your order, products, payment, or support request.' };
  }

  if (has('hell', 'ridiculous', 'unhappy', 'angry', 'late', 'nobody helping', 'money back')) {
    return {
      text: 'I am sorry this has been frustrating. I can help start with your order or connect you with the support team so the issue is reviewed properly.',
      link: { label: 'Contact Support Team', to: '/support' },
    };
  }

  if (has('add', 'remove', 'show', 'that', 'this', 'it', 'one') && !has('cart', 'wishlist', 'product', 'dress', 'shirt', 'top', 'order')) {
    return { text: 'Which product or order do you mean? Please open the product first or tell me its name, then I can guide you.' };
  }

  if ((has('black', 'red', 'blue', 'dress', 'shirt', 'top', 'jeans', 'jacket', 'skirt', 'trouser', 'saree', 'kurta', 'hoodie', 'cheap', 'under') && !has('return', 'refund', 'payment')) || has('collection', 'products', 'browse')) {
    return {
      text: 'I can help you find products. Use the collection search to filter by product name or category, then open a product to choose its size and add it to your cart.',
      link: { label: 'Browse Collection', to: '/collection' },
    };
  }

  if (has('add', 'cart', 'buy', 'purchase')) {
    return { text: 'Open the product you want, select a size, choose the quantity, and press Add to cart. I need the product page context to add a specific item for you.' };
  }

  if (has('cart', 'basket')) {
    return { text: 'Your cart shows saved products, quantities, coupon discounts, delivery, and checkout totals.', link: { label: 'Open Cart', to: '/cart' } };
  }

  if (has('wishlist', 'favorite', 'saved', 'heart')) {
    return { text: 'Tap the heart beside Add to cart on a product page. Tap the filled heart again in Wishlist to remove the item.', link: { label: 'Open Wishlist', to: '/wishlist' } };
  }

  if (has('size', 'fit', 'small', 'large', 'medium', 'xl', 'xxl', 'measurement', 'chest', 'waist', 'hip')) {
    return { text: 'Product sizes are shown on each product page. If you are between sizes or need measurement help, tell me your chest, waist, and hip measurements and contact support for a personal check.', link: { label: 'Browse Products', to: '/collection' } };
  }

  if (has('price', 'cost', 'cheap', 'discount', 'sale', 'coupon', 'offer', 'gst')) {
    return { text: 'Product prices and available offers are shown on the product page. Coupons can be applied in the cart before checkout.', link: { label: 'Shop Collection', to: '/collection' } };
  }

  if (has('track', 'status', 'shipped', 'package', 'where', 'delayed', 'delivery') && has('order', 'package', 'mine', 'late', 'track', 'delivery')) {
    return { text: user.isLoggedIn ? 'Your saved order history is available in My Orders. For a delayed or missing delivery, open a support ticket with your order ID.' : 'Please log in after placing an order to view your saved order history. For delivery help, contact support with your order ID.', link: { label: user.isLoggedIn ? 'Open My Orders' : 'Open Support Center', to: user.isLoggedIn ? '/orders' : '/support' } };
  }

  if (has('order', 'orders')) {
    return { text: user.isLoggedIn ? 'Your saved orders and order summaries are available in My Orders.' : 'Please log in after placing an order to view your saved order history.', link: { label: 'Open My Orders', to: '/orders' } };
  }

  if (has('return', 'refund', 'exchange', 'wrong size', 'damaged', 'cancel')) {
    return { text: 'For a return, exchange, refund, or cancellation request, include your order ID and reason in a support ticket. The support team will review the order and guide the next step.', link: { label: 'Open Support Center', to: '/support' } };
  }

  if (has('payment', 'pay', 'card', 'upi', 'cod', 'cash', 'charged', 'failed', 'secure')) {
    return { text: 'Checkout supports card payment and cash on delivery. If money was deducted but the order was not created, keep the transaction reference and contact support.', link: { label: 'Open Support Center', to: '/support' } };
  }

  if (has('support', 'human', 'contact', 'help', 'complaint', 'question')) {
    return { text: 'I can answer common shopping questions, and the Support Center has FAQs plus a ticket form for issues that need a team member.', link: { label: 'Contact Support Team', to: '/support' } };
  }

  if (has('hello', 'hi', 'hey', 'vanakkam')) {
    return { text: `Hello${user.isLoggedIn ? `, ${user.name}` : ''}! What can I help you with?` };
  }
  if (has('thank', 'thanks')) {
    return { text: 'You are welcome! I am here whenever you need help.' };
  }

  return {
    text: 'I could not confidently understand that request. Please try a product, order, payment, delivery, return, wishlist, or support question. If it is unusual or urgent, contact the support team.',
    link: { label: 'Contact Support Team', to: '/support' },
  };
};

const ChatBot = () => {
  const { user } = useContext(ShopContext);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = (value) => {
    const trimmedValue = value.trim();
    if (!trimmedValue) return;

    const reply = getBotReply(trimmedValue, user);
    setMessages((current) => [
      ...current,
      { id: `${Date.now()}-user`, sender: 'user', text: trimmedValue },
      { id: `${Date.now()}-bot`, sender: 'bot', ...reply },
    ]);
    setInput('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <div className='fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6'>
      {isOpen && (
        <section className='mb-3 flex h-[min(620px,calc(100vh-110px))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl' aria-label='Customer support chat'>
          <header className='flex items-center justify-between bg-black px-5 py-4 text-white'>
            <div>
              <p className='text-sm font-semibold'>Loom & Label Support</p>
              <p className='mt-1 text-xs text-gray-300'>Online assistant</p>
            </div>
            <button type='button' onClick={() => setIsOpen(false)} aria-label='Close chat' className='flex h-8 w-8 items-center justify-center rounded-full text-xl text-gray-300 hover:bg-white/10 hover:text-white'>
              x
            </button>
          </header>

          <div className='flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4' aria-live='polite'>
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-5 ${message.sender === 'user' ? 'rounded-br-sm bg-black text-white' : 'rounded-bl-sm border border-gray-200 bg-white text-gray-700'}`}>
                  <p>{message.text}</p>
                  {message.link && (
                    <Link to={message.link.to} onClick={() => setIsOpen(false)} className='mt-3 inline-block font-medium text-gray-900 underline underline-offset-2'>
                      {message.link.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className='border-t border-gray-200 bg-white px-4 py-3'>
            <div className='mb-3 flex gap-2 overflow-x-auto pb-1'>
              {quickReplies.map((reply) => (
                <button key={reply.label} type='button' onClick={() => sendMessage(reply.value)} className='shrink-0 rounded-full border border-gray-300 px-3 py-1.5 text-xs text-gray-700 hover:border-black hover:text-black'>
                  {reply.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className='flex items-center gap-2'>
              <label htmlFor='chat-message' className='sr-only'>Message support</label>
              <input
                id='chat-message'
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder='Write a message...'
                className='min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-black'
              />
              <button type='submit' aria-label='Send message' className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40' disabled={!input.trim()}>
                &gt;
              </button>
            </form>
          </div>
        </section>
      )}

      <button type='button' onClick={() => setIsOpen((current) => !current)} aria-expanded={isOpen} aria-label={isOpen ? 'Close support chat' : 'Ask support'} className='chatbot-launcher ml-auto flex flex-col items-center justify-center gap-1 rounded-full bg-black font-semibold text-white shadow-lg transition hover:scale-105'>
        {isOpen ? <span className='text-lg leading-none'>x</span> : <><span className='chatbot-launcher-mark'>?</span><span>ASK</span></>}
      </button>
    </div>
  );
};

export default ChatBot;
