// import React, { useRef } from 'react';

// const reviews = [
//   {
//     initials: 'AR', bg: '#E1F5EE', color: '#0F6E56',
//     name: 'Ananya R.', course: 'Constitutional Law (LB-301)', stars: 5, date: 'March 2025',
//     text: 'The video lectures are incredibly concise and exam-focused. I went from being completely lost to scoring in the top 10% of my batch. The case summaries alone are worth it.',
//   },
//   {
//     initials: 'KS', bg: '#EEEDFE', color: '#534AB7',
//     name: 'Karan S.', course: 'Criminal Law (LB-201)', stars: 5, date: 'February 2025',
//     text: 'Sample answers for past 5 years of question papers is a game changer. Saved me weeks of preparation time. Highly recommend to every DU law student.',
//   },
//   {
//     initials: 'PM', bg: '#FAEEDA', color: '#854F0B',
//     name: 'Priya M.', course: 'Environmental Law (LB-603', stars: 4, date: 'January 2025',
//     text: 'Really well-structured content. The topic notes are clear and easy to revise from.',
//   },
//   {
//     initials: 'RV', bg: '#FAECE7', color: '#993C1D',
//     name: 'Rohit V.', course: 'Environmental Law (LB-603)', stars: 5, date: 'April 2025',
//     text: "Varsha ma'am's teaching style is brilliant. Complex environmental law concepts explained in simple language. Perfectly aligned to the DU syllabus.",
//   },
//   {
//     initials: 'SJ', bg: '#E6F1FB', color: '#185FA5',
//     name: 'Sneha J.', course: 'ADR (LB-602)', stars: 5, date: 'March 2025',
//     text: 'Best investment I made for my semester prep. The structured approach helped me clear ADR with distinction. Thank you Lumin!',
//   },
//   {
//     initials: 'DK', bg: '#EAF3DE', color: '#3B6D11',
//     name: 'Dev K.', course: 'Law Of Evidence(LB-201)', stars: 5, date: 'May 2025',
//     text: "Perfect for last-minute revision.Notes are concise and to the point.",
//   },
// ];

// const Stars = ({ count }) => (
//   <div style={{ display: 'flex', gap: '2px' }}>
//     {[1, 2, 3, 4, 5].map((i) => (
//       <span key={i} style={{ color: i <= count ? '#f59e0b' : '#d1d5db', fontSize: '14px' }}>★</span>
//     ))}
//   </div>
// );

// const Reviews = () => {
//   const scrollRef = useRef(null);

//   const scroll = (dir) => {
//     const container = scrollRef.current;
//     if (!container) return;
//     const cardWidth = container.offsetWidth / 4 + 16; // quarter container + gap
//     container.scrollBy({ left: dir === 'left' ? -cardWidth : cardWidth, behavior: 'smooth' });
//   };

//   return (
//     <section className="reveal" id="reviews" style={{ padding: '3rem 0 4rem', background: 'var(--bg)', width: '100%' }}>

//       {/* Header */}
//       <div style={{ padding: '0 3rem 2rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
//         <div>
//           <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.4rem' }}>What Our Students Say</h2>
//           <p style={{ color: 'var(--text-muted)', fontSize: '1rem', margin: 0 }}>
//             Trusted by LL.B. students across Delhi University
//           </p>
//         </div>

//         {/* Arrow buttons */}
//         <div style={{ display: 'flex', gap: '0.5rem' }}>
//           <button
//             onClick={() => scroll('left')}
//             aria-label="Scroll left"
//             style={{
//               width: '40px', height: '40px', borderRadius: '50%',
//               border: '2px solid var(--green)', background: 'transparent',
//               color: 'var(--green)', fontSize: '1.1rem', cursor: 'pointer',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               transition: 'all 0.15s', padding: 0, marginTop: 0,
//             }}
//             onMouseEnter={e => { e.currentTarget.style.background = 'var(--green)'; e.currentTarget.style.color = '#fff'; }}
//             onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--green)'; }}
//           >
//             ←
//           </button>
//           <button
//             onClick={() => scroll('right')}
//             aria-label="Scroll right"
//             style={{
//               width: '40px', height: '40px', borderRadius: '50%',
//               border: '2px solid var(--green)', background: 'var(--green)',
//               color: '#fff', fontSize: '1.1rem', cursor: 'pointer',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               transition: 'all 0.15s', padding: 0, marginTop: 0,
//             }}
//             onMouseEnter={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--green)'; }}
//             onMouseLeave={e => { e.currentTarget.style.background = 'var(--green)'; e.currentTarget.style.color = '#fff'; }}
//           >
//             →
//           </button>
//         </div>
//       </div>

//       {/* Horizontal scroll track */}
//       <div
//         ref={scrollRef}
//         style={{
//           display: 'flex',
//           flexDirection: 'row',
//           gap: '1.25rem',
//           overflowX: 'auto',
//           scrollSnapType: 'x mandatory',
//           padding: '0.5rem 3rem 1.5rem',
//           scrollbarWidth: 'none',       /* Firefox */
//           msOverflowStyle: 'none',      /* IE/Edge */
//         }}
//       >
//         {reviews.map((r, i) => (
//           <div
//             key={i}
//             style={{
//               flex: '0 0 calc(25% - 0.95rem)',  /* exactly 4 visible */
//               minWidth: '280px',
//               scrollSnapAlign: 'start',
//               background: 'var(--white)',
//               border: '1px solid var(--border)',
//               borderRadius: '12px',
//               padding: '1.5rem',
//               display: 'flex',
//               flexDirection: 'column',
//               gap: '0.85rem',
//               boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
//               transition: 'box-shadow 0.2s, transform 0.2s',
//             }}
//             onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.10)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
//             onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}
//           >
//             {/* Reviewer info */}
//             <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//               <div style={{
//                 width: '42px', height: '42px', borderRadius: '50%',
//                 background: r.bg, color: r.color,
//                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//                 fontSize: '13px', fontWeight: 700, flexShrink: 0,
//               }}>
//                 {r.initials}
//               </div>
//               <div>
//                 <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)', margin: 0 }}>{r.name}</p>
//                 <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>{r.course}</p>
//               </div>
//             </div>

//             {/* Stars */}
//             <Stars count={r.stars} />

//             {/* Review text */}
//             <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.7', margin: 0, flex: 1 }}>
//               "{r.text}"
//             </p>

//             {/* Date */}
//             <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>{r.date}</p>
//           </div>
//         ))}
//       </div>

//       {/* Hide scrollbar for webkit */}
//       <style>{`
//         #reviews-track::-webkit-scrollbar { display: none; }
//       `}</style>
//     </section>
//   );
// };

// export default Reviews;