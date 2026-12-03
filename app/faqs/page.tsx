import Nav from "../../components/Nav";
const groups = [
  [
    "Getting started",
    [
      [
        "What is Book an Instructor?",
        "Book an Instructor connects people and organisations with instructors, teachers, trainers and coaches for lessons and group experiences."
      ],
      [
        "What is the difference between Lessons and Experiences?",
        "Lessons focus on learning a skill, whether privately or in a group. Experiences focus on bringing people together for activities, celebrations, workshops and events."
      ],
      [
        "What activities can I request?",
        "Explore dance, music, fitness, yoga, sports, tutoring, creative arts, performing arts and transport instruction, as well as group experiences. Availability depends on your location and participating instructors."
      ],
      [
        "Do I need an account?",
        "You can explore categories without signing in. Sign in to post a request or create an instructor profile."
      ],
      [
        "Is it free to join?",
        "There is no upfront fee for joining. Review any applicable booking or service charges before confirming a transaction."
      ]
    ]
  ],
  [
    "Finding and booking an instructor",
    [
      [
        "How do I find an instructor?",
        "Choose Lessons or Experiences, select an activity and enter your location. You can also post a request describing your requirements."
      ],
      [
        "What happens after I post a request?",
        "Your request is reviewed before being shared with suitable approved instructors, who may respond with offers."
      ],
      [
        "Can I speak to an instructor before booking?",
        "Use platform messaging to discuss availability, experience, equipment and other requirements before accepting an offer."
      ],
      [
        "Can I book a regular weekly lesson?",
        "Yes, describe your preferred frequency and schedule in your request and agree the arrangement with your instructor."
      ],
      [
        "Can I request an instructor for a private party or corporate event?",
        "Yes. Include your group size, venue, preferred dates, activity and any special requirements."
      ],
      [
        "Can I request online lessons?",
        "Include your preference for online delivery in your request and confirm whether the instructor can accommodate it."
      ],
      [
        "What if no instructor responds?",
        "Availability is not guaranteed. Consider adjusting your dates, location or budget and checking whether your request is sufficiently detailed."
      ],
      [
        "Can I request transport instruction?",
        "Yes, select Transport and specify Bus, Truck, Flight or Car. Confirm that the provider holds the appropriate licences and approvals for the training you need."
      ]
    ]
  ],
  [
    "Payments and changes",
    [
      [
        "How much does an instructor cost?",
        "Pricing depends on the activity, instructor, duration, location and group size. Review the proposed fee and inclusions before accepting an offer."
      ],
      [
        "How do payments work?",
        "Follow the payment instructions presented during booking. Check the total, payment timing and applicable terms before confirming."
      ],
      [
        "Is equipment or venue hire included?",
        "Not necessarily. Ask the instructor to specify what is included and whether additional equipment, travel or venue costs apply."
      ],
      [
        "Can I change or cancel a booking?",
        "Contact the instructor through the platform as soon as possible. Any changes, cancellation charges or refunds depend on the applicable booking terms and consumer law."
      ],
      [
        "What if my instructor cancels or I have a problem?",
        "Keep your booking details and messages, contact the instructor and seek platform support if the issue cannot be resolved. Your statutory consumer rights are not excluded."
      ]
    ]
  ],
  [
    "Becoming an instructor",
    [
      [
        "How do I become an instructor?",
        "Select Become an instructor, sign in and complete your profile with your activities, experience, location and relevant qualifications."
      ],
      [
        "Do I need qualifications?",
        "Requirements depend on the activity. You must hold any qualifications, licences, registrations and clearances legally required for your services."
      ],
      [
        "Can I teach more than one activity?",
        "List the activities you are competent and appropriately qualified to teach in your profile."
      ],
      [
        "How do I receive work?",
        "Approved instructors can respond to suitable customer requests with their availability, proposed fee and relevant details."
      ],
      [
        "Can I set my own rates and availability?",
        "Specify your proposed rates and availability when responding to requests, and confirm the agreed arrangements before booking."
      ],
      [
        "Do I need insurance?",
        "Check the insurance requirements for your activity, venue and business. Do not assume that platform membership provides insurance cover."
      ],
      [
        "When will I be paid?",
        "Review the payment and payout terms applicable to your booking before accepting work. Timing may depend on completion and payment processing."
      ]
    ]
  ],
  [
    "Safety, qualifications and accounts",
    [
      [
        "Are instructors reviewed?",
        "Instructor profiles are subject to review. Customers should also confirm relevant qualifications, licences, insurance and suitability before booking."
      ],
      [
        "Can I book lessons for children?",
        "A parent or guardian should arrange the booking and confirm supervision, suitability and any required child-safety clearances."
      ],
      [
        "Do instructors need a Working with Children Check?",
        "Requirements vary by state or territory, activity and exemptions. Instructors must comply with the applicable local requirements before undertaking regulated child-related work. See the official links below."
      ],
      [
        "How do I sign in?",
        "Use the Google sign-in or email sign-in link on the sign-in page."
      ],
      [
        "Can I update my profile?",
        "Sign in and use your account or instructor profile to manage your details."
      ],
      [
        "What if I cannot sign in?",
        "Check your email address, spam folder and whether your sign-in link has expired. Try requesting a fresh link or signing in with the original method."
      ]
    ]
  ]
];
const childrenCheckLinks = [
  { label: "QLD", href: "https://www.qld.gov.au/bluecard" },
  { label: "NSW", href: "https://ocg.nsw.gov.au/" },
  { label: "VIC", href: "https://www.workingwithchildren.vic.gov.au/" },
  { label: "WA", href: "https://workingwithchildren.wa.gov.au/" },
  {
    label: "NT",
    href: "https://nt.gov.au/emergency/child-safety/working-with-children-clearance-before-you-apply",
  },
  { label: "SA", href: "https://screening.sa.gov.au/" },
  {
    label: "TAS",
    href: "https://www.cbos.tas.gov.au/topics/licensing-and-registration/work-with-vulnerable-people",
  },
  {
    label: "ACT",
    href: "https://www.accesscanberra.act.gov.au/s/article/working-with-vulnerable-people-wwvp-registration-tab-overview",
  },
];
const faqJsonLd = {"@context":"https://schema.org","@type":"FAQPage",mainEntity:groups.flatMap(([,items])=> (items as string[][]).map(([question,answer])=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}})))};
export default function FAQs(){return <main className="faqRedesign"><Nav/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqJsonLd)}}/><style>{`
.faqRedesign{background:#f7f7f0;color:#18332d;min-height:100vh;overflow:hidden}.faqHero{background:linear-gradient(90deg,rgba(16,46,37,.96),rgba(16,46,37,.58)),url('/hero-group-experiences.webp') center/cover;color:white;padding:76px 24px}.faqInner{max-width:1216px;margin:auto}.faqHero h1{font-size:clamp(40px,6vw,72px);line-height:1.05;letter-spacing:-2px;margin:12px 0}.faqHero p{max-width:650px;line-height:1.6}.faqKicker{font-size:12px;font-weight:800;letter-spacing:2px}.faqBody{display:grid;grid-template-columns:240px minmax(0,1fr);gap:48px;padding:48px 24px}.faqSide{align-self:start;position:sticky;top:24px;background:white;border:1px solid #dce4dc;border-radius:12px;padding:20px}.faqSide a{display:block;color:#267b60;padding:10px 0;text-decoration:none;font-weight:650}.faqGroup{margin-bottom:40px;scroll-margin-top:30px}.faqGroup h2{font-size:30px;letter-spacing:-.7px;margin:0 0 18px}.faqGroup details{background:white;border:1px solid #dce4dc;border-radius:9px;margin:10px 0}.faqGroup summary{cursor:pointer;list-style:none;padding:19px 48px 19px 20px;font-weight:700;position:relative}.faqGroup summary::-webkit-details-marker{display:none}.faqGroup summary:after{content:'+';position:absolute;right:20px;color:#267b60;font-size:22px;top:14px}.faqGroup details[open] summary:after{content:'−'}.faqGroup details p{padding:0 20px 20px;margin:0;color:#52665c;line-height:1.65}.faqGroup summary:focus-visible,.faqSide a:focus-visible{outline:2px solid #267b60;outline-offset:3px}.faqLinks{display:flex;flex-wrap:wrap;gap:10px}.faqLinks a,.faqActions a{border:1px solid #267b60;border-radius:7px;padding:10px 16px;color:#267b60;background:white;text-decoration:none;font-weight:700}.faqEnd{background:#e8efe5;padding:28px;border-radius:12px}.faqActions{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}.faqActions a:first-child{background:#267b60;color:white}@media(max-width:760px){.faqBody{grid-template-columns:1fr;gap:28px}.faqSide{position:static}.faqHero{padding:52px 20px}}
`}</style><section className="faqHero"><div className="faqInner"><p className="faqKicker">HERE TO HELP</p><h1>Frequently asked questions.</h1><p>Everything you need to know about finding an instructor, booking an experience or sharing your skills.</p></div></section><div className="faqInner faqBody"><aside className="faqSide"><strong>Browse by topic</strong>{groups.map(([name],i)=><a key={i} href={"#faq-"+i}>{name as string}</a>)}<a href="#child-safety">Child safety resources</a></aside><div>{groups.map(([name,items],i)=><section className="faqGroup" id={"faq-"+i} key={i}><h2>{name as string}</h2>{(items as string[][]).map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>)}<section className="faqGroup" id="child-safety"><h2>Working with children resources</h2><p>Check the official requirements in your state or territory.</p><div className="faqLinks">{childrenCheckLinks.map(l=><a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</div></section><section className="faqEnd"><h2>Ready to get started?</h2><p>Find your next lesson or experience, or share your skills as an instructor.</p><div className="faqActions"><a href="/site-preview/lessons.html">Explore lessons</a><a href="/site-preview/experiences.html">Explore experiences</a><a href="/instructor-signup">Become an instructor</a></div></section></div></div></main>}
