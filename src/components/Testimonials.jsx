import React from 'react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Prakash Electrical Service executed our High-Voltage substation project 100% on schedule with zero safety compromises. Truly outstanding engineering standards.",
      author: "Rajesh Varma",
      role: "Substation Operations Manager, Tata Power",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBt_r25xqU0mTuX6Vv9K4Mn23G-qR5q1NHE6HhlRc0Da904yXU5LxN199KQ48Nb8w4FhAyJuwad3Y3FqdYjvNX3YJOQhq9N3DZXY-2eZHeYevJMJYzisxQI9eErmoBsWiHp0HtYie8zIc5jjy3y_P9y0jY22lL8upHHCkl36ci11J45vs6CrPnxLVzhbLbSx4zi387zugrXbxpDVkFhbNsmOiQssMbrnb1AudPrnzZ-X1YP_JW99CHq1TcVoJSejSWBAaLdD2xhWfE"
    },
    {
      quote: "We renovated our corporate tech park and Prakash's team handled the complex busbar wiring and smart lighting with incredible precision and zero business downtime.",
      author: "Anand Patel",
      role: "Infrastructure Head, Infosys",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRUREt2qIHMkpkGbeYovDN6azY2aMLn4WbfVZ2uB6uhrMs70FKmfTntA2k5AGsiJXy0jR1s4LYg90gOvcFg3MNBJm65emWeQ4fRwUEidtKqvgJqDwOh27KiRKvLek-Kr3CmmKLlQRZmv0x2lb7KENdu1zOhuaj7ImYLNoBN3lptmAcaoqkVr88MsktFvRPWEzn6zM8BhBRIzBGlGO-5Yn1MPs_ddKvyBQNHnDzuJ3zvZkr1vjLyXOS5v27nS7JIVdHrxZ2_PiDf1s"
    },
    {
      quote: "Complete electrification for over 500 premium apartments executed flawlessly. Safe chemical earthing and clean labeled distribution boards across all towers.",
      author: "Amit Shah",
      role: "Project Vice President, Lodha Group",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgA-icnixIX1zgZPINLqCaC5u_WnECCtEIg9G-G_1jWyJSrPyyZQh8ye8ZY02fa5B11kf_sUB0291Nb2HZIxeOc_rayJ8fXUkneC3qnXG3RxQlsCrZQY9c5xFPt_RvwQ3tU98l6OYG9zj-3XkokVyUfMr5XGuaiwFjgJfP4No71AuGDIKhG2umqo8Zym8jsazopGoh373wttk8TLWPWrjzp8dypsj1iAeLHs3whkFDUGEIldbrYqRjU9Ik_c_-cOpKOzGuzCYNXec"
    }
  ];

  return (
    <section className="py-xl bg-surface-container border-t border-outline-variant/20" id="testimonials">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="text-center mb-xl">
          <span className="inline-block px-4 py-2 bg-secondary-container text-on-secondary-container font-label-caps text-label-caps rounded-full mb-md font-bold tracking-wider">
            CLIENT FEEDBACK
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-primary-fixed mb-md font-extrabold">
            Voices of Trust
          </h2>
          <p className="text-on-surface-variant font-body-lg">
            What our clients say about three decades of electrical service excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {testimonials.map((item, idx) => (
            <div key={idx} className="bg-surface-container-lowest p-lg rounded-[24px] shadow-sm relative italic border border-outline-variant/20 flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-primary-fixed-dim text-6xl absolute top-4 left-4 opacity-20">
                  format_quote
                </span>
                <p className="relative z-10 text-on-surface-variant mb-lg pt-4 leading-relaxed not-italic text-sm sm:text-base">
                  "{item.quote}"
                </p>
              </div>
              <div className="flex items-center gap-sm pt-4 border-t border-surface-container not-italic">
                <div className="w-12 h-12 rounded-full bg-surface-dim overflow-hidden flex-shrink-0 border border-outline-variant/30">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-on-surface text-sm">{item.author}</div>
                  <div className="text-xs text-on-surface-variant font-medium">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
