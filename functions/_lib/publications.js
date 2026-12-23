/**
 * Explicitly approved public articles only.
 * Jay retired the old automatic blog on November 15, 2026.
 * Keep old feed items out. New videos, transcripts and Reddit-derived articles
 * require Jay's review before adding a complete record here.
 *
 * Record fields: slug, title, author ('jay'), published_at (YYYY-MM-DD),
 * audience ('candidates', 'companies' or 'recruiters'), meta_description, body (Markdown). Include a source/video link in body.
 * Optional format: 'how-to' for a reply explaining how to solve a specific problem. Keep its audience.
 * Never invent personal experiences, client examples or quotations.
 */
// Reddit Hal: set this to one published slug to pin its card first. Clear to unpin.
// Keep the response evidence in the private Reddit queue; use the normal release PR.
export const PINNED_POST_SLUG = '';

export const PUBLISHED_POSTS = [
  {
    slug: 'steer-interviewer-shaky-topics-19tdybprjp337',
    format: 'how-to',
    title: 'How do you STEER an interviewer away from shaky topics?',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-11-30',
    meta_description: 'Have one decision and a specific result ready, and lean into the origin story rather than cramming the old project.',
    body: `Context: The poster has a senior software engineering interview this week and is worried about questions on a game startup still listed on their resume. They've forgotten much of the implementation and want to know if they can handle it without cramming.

Jay's reply in r/interviews

You’ve already got a good answer if they ask about the game - “The game is actually where I got interested in full-stack work. I got to take that further at [web startup], where I built [something specific that fits this role].”

I wouldn’t spend the next few days cramming the architecture. I’d have one decision you made and why you made it ready to talk through using a specific example with result, then lean into that 'origin story' that got you interested in full-stack work and ultimately the [relevant experience].

[Read Jay's reply on Reddit](https://www.reddit.com/r/interviews/comments/1y8mkr4/how_do_you_steer_an_interviewer_away_from_shaky/19tdybprjp337/)

[Read the original post and full discussion](https://www.reddit.com/r/interviews/comments/1y8mkr4/how_do_you_steer_an_interviewer_away_from_shaky/)`
  },
  {
    slug: 'finally-got-job-offer-recruiting-experiences-19tfqlh8ytsv8',
    title: 'Finally got a job offer. These are my recruiting experiences throughout almost a year of unemployment.',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-01',
    meta_description: 'Jay congratulates a job seeker after a rough search and argues recruiters should have basic licensing and shared standards.',
    body: `Context: The poster finally received a fully remote job offer after nearly a year of unemployment following a layoff, and shared a recap of their recruiting experiences during the search.

Jay's reply in r/recruitinghell

First of all - congratulations. It has to be a relief.

Second - I'm sorry you had such a tough journey. I really think there should be some kind of basic regulation or license to be a recruiter... the same way a realtor or insurance agent or hairstylist has to have to operate. A way to make sure we have a shared expectation of what's acceptable.

[Read Jay's reply on Reddit](https://www.reddit.com/r/recruitinghell/comments/1y9hks5/finally_got_a_job_offer_these_are_my_recruiting/19tfqlh8ytsv8/)

[Read the original post and full discussion](https://www.reddit.com/r/recruitinghell/comments/1y9hks5/finally_got_a_job_offer_these_are_my_recruiting/)`
  },
  {
    slug: 'vp-hiring-manager-another-week-or-so-19tjimmaggk6b',
    title: 'VP/Hiring manager asked for “another week or so” after my interview and follow-up. How would you read her reply?',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-03',
    meta_description: 'Jay says the extra week is either an honest delay or stalling for another candidate, so stay professional and set a specific follow-up cadence.',
    body: `Context: The poster interviewed with a VP the Friday before Thanksgiving and felt it went well. After a follow-up, the VP asked for "another week or so" to finalize a few things, and the poster wants to know whether that sounds promising.

Jay's reply in r/interviews

One of 2 things most likely- 
1- she's telling the truth. It does happen! 
2- There is another promising candidate and they are stalling. 

In my experience, there are a couple reasons for stalling. Sometimes hiring managers just 'want to make sure we have talked to enough people' which makes me CRAZY but it does happen. Sometimes, there's an offer on the table to someone else, and they are waiting to see if the other candidate accepts before they say yes or no to #2. 

Either way, not a lot you can do other than continue to be professional, top of mind, and available. I would definitely try to lock down specific follow-up cadence for your own sanity as much as anything. If she's going to be gone a week, something like "Hope you enjoy the trip, what day should I follow up?"

SOME people will tell you to try to pressure with something like 'I need to decide by ___ - you're my first choice but I do have another offer' but I have seen that backfire as much as work out. 

GOOD LUCK FELLOW INTERNET DENIZEN!

[Read Jay's reply on Reddit](https://www.reddit.com/r/interviews/comments/1yb8ot5/vphiring_manager_asked_for_another_week_or_so/19tjimmaggk6b/)

[Read the original post and full discussion](https://www.reddit.com/r/interviews/comments/1yb8ot5/vphiring_manager_asked_for_another_week_or_so/)`
  },
  {
    slug: 'contract-to-perm-exec-search-transition-19tl9fe2y13eq',
    title: 'Contract to Perm/Exec Search transition - any tips?',
    audience: 'recruiters',
    author: 'jay',
    published_at: '2026-12-04',
    meta_description: 'Executive search is a long game, so pick a niche and show up there long term.',
    body: `Context: The poster is a recruiter with seven years in contract staffing who has joined an agency placing software engineers at up to $350k. They find themselves still thinking "who can I find today" instead of "who do I already know," and ask how others made the shift.

Jay's reply in r/recruiting

I've worked internal, staffing, exec search.

Staffing is more grind for speed. Relationships form, but they're almost secondary.

Executive search is a long game - you can work it like staffing, starting new on every search, but that's hard mode. The magic happens when you grab a niche and show up there long term. You get to the point where you know where the managers are and where they and their people move. One of my first recruiting managers used to say, "We work with every company, it's just some are sources and some are destinations" - and what he meant was we know the market inside and out.

Show up, in person if you can.

Anyhow, good luck OP.

[Read Jay's reply on Reddit](https://www.reddit.com/r/recruiting/comments/1yc98wb/contract_to_permexec_search_transition_any_tips/19tl9fe2y13eq/)

[Read the original post and full discussion](https://www.reddit.com/r/recruiting/comments/1yc98wb/contract_to_permexec_search_transition_any_tips/)`
  },
  {
    slug: 'recruiters-believe-dutch-denmark-19tsll8uys0v5',
    title: 'Why do so many recruiters believe people speak Dutch in Denmark?',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-08',
    meta_description: 'Jay jokes that \'fluent in Dutch\' is also on the Swedish and Norwegian reqs, so at least the mix-up is consistent.',
    body: `Context: The poster keeps seeing US companies post jobs for the Danish market that require Dutch, and asks why so many recruiters mix up the two.

Jay's reply in r/recruitinghell

In fairness, 'fluent in Dutch' is also on our Swedish and Norwegian reqs. Consistency matters.

[Read Jay's reply on Reddit](https://www.reddit.com/r/recruitinghell/comments/1yf85dq/why_do_so_many_recruiters_believe_people_speak/19tsll8uys0v5/)

[Read the original post and full discussion](https://www.reddit.com/r/recruitinghell/comments/1yf85dq/why_do_so_many_recruiters_believe_people_speak/)`
  },
  {
    slug: 'interviews-ask-about-gap-on-resume-19tsnsf60fu03',
    title: 'Interviews that ask about gap on resume',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-08',
    meta_description: 'Jay says recruiters dwell on resume gaps because they are trying to figure out whether you got fired.',
    body: `Context: The poster, a former manager who recently moved, had an agency pre-screening call that felt like a quiz about the dates on their resume and a gap in their work history, and asks whether that kind of questioning is normal.

Jay's reply in r/recruitinghell

They’re just trying to figure out if you got fired. That’s usually why they dwell on it.

[Read Jay's reply on Reddit](https://www.reddit.com/r/recruitinghell/comments/1yef1zd/interviews_that_ask_about_gap_on_resume/19tsnsf60fu03/)

[Read the original post and full discussion](https://www.reddit.com/r/recruitinghell/comments/1yef1zd/interviews_that_ask_about_gap_on_resume/)`
  },
  {
    slug: 'drunk-company-christmas-party-er-19ttpiztk2aoz',
    title: 'Got extremely drunk at a company Christmas party and ended up in the ER – how badly could this affect my professional reputation?',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-08',
    meta_description: 'Jay\'s advice after a blackout at the office Christmas party: tell your manager and the office talker you\'re going to therapy, then actually go.',
    body: `Context: The poster blacked out at their company Christmas party and ended up in the ER, and asks whether to bring it up with their manager and how badly it could hurt their professional reputation.

Jay's reply in r/careerguidance

You’re in a tough spot. Key context here- how long have you been there and has anything remotely similar happened before?

Assuming you’ve been there a while and have relationships, I would consider telling your manager and a “sally talks too much” that you’ve decided to enter therapy to address any problems.

Your manager is your line of communication to leadership. “sally talks too much” is already talking about you and she gets the message to the people gossiping.

Then, do it. Go to therapy. And in the future, remember you have your whole life outside of the work Christmas party to drink. Don’t do it there.

[Read Jay's reply on Reddit](https://www.reddit.com/r/careerguidance/comments/1yfg9n4/got_extremely_drunk_at_a_company_christmas_party/19ttpiztk2aoz/)

[Read the original post and full discussion](https://www.reddit.com/r/careerguidance/comments/1yfg9n4/got_extremely_drunk_at_a_company_christmas_party/)`
  },
  {
    slug: 'just-get-any-job-awful-advice-19tvy3o2l25cx',
    title: '“Just get any job you can” is awful advice and I wish it’d stop being pushed',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-10',
    meta_description: 'Jay pushes back: if you need money, take the job, and you don\'t have to put every job on your resume.',
    body: `Context: The poster argues that “just get any job you can” is bad advice, since even low-wage jobs are hard to land now and taking one can feel like a step backward on a resume.

Jay's reply in r/recruitinghell

I don’t know if I agree on that. If ya need money, make the money. You don’t have to put everything on your resume.

[Read Jay's reply on Reddit](https://www.reddit.com/r/recruitinghell/comments/1ygw01m/just_get_any_job_you_can_is_awful_advice_and_i/19tvy3o2l25cx/)

[Read the original post and full discussion](https://www.reddit.com/r/recruitinghell/comments/1ygw01m/just_get_any_job_you_can_is_awful_advice_and_i/)`
  },
  {
    slug: 'recruiter-liquidated-damages-offer-19tw8jtx77ahs',
    title: 'Can an employer charge you liquidated damages equal to 25% of your salary for refusing a job offer in a state with at-will employment?',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-10',
    meta_description: 'Jay calls a recruiter\'s 25% liquidated-damages clause psycho, suggests telling the end company\'s HR, and argues recruiting should be licensed.',
    body: `Context: The poster got an offer letter from a recruiting agency, before any interview with the client company, saying they would owe liquidated damages of 25% of the salary if they signed and then didn't start, and asks whether that can be enforced in an at-will state.

Jay's reply in r/recruitinghell

That is psycho. Honestly, I would probably go direct to that end company’s HR to let them know what that recruiter is doing in their name.

This is why the recruiting profession should be licensed. A shared concept of acceptable behavior.

[Read Jay's reply on Reddit](https://www.reddit.com/r/recruitinghell/comments/1ygzy4v/can_an_employer_charge_you_liquidated_damages/19tw8jtx77ahs/)

[Read the original post and full discussion](https://www.reddit.com/r/recruitinghell/comments/1ygzy4v/can_an_employer_charge_you_liquidated_damages/)`
  },
  {
    slug: 'recruiter-resign-before-background-check-19u6jic6numao',
    title: 'Recruiter is telling me to put in my 2 weeks before background check clears & team won\'t budge on start date - what do I do? [US]',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-16',
    meta_description: 'Jay says resign only when you are comfortable, not when a recruiter pressures you, and notes a good employer will not rescind an offer because someone wants to give two weeks\' notice.',
    body: `Context: The poster has an offer contingent on a background check that may take another week, with a January 4 start date, and the recruiter is pushing them to resign from their current job now instead of waiting for the check to clear.

Jay's reply in r/careerguidance

Both things can be true. You’re fine if there’s nothing on your background - BUT you should resign when YOU are comfortable and not when some jerk wants you to.

I’ve never seen a good employer rescind an offer because someone wanted to give a 2-week notice. It would take longer than whatever that adds to your start date for them to replace you.

[Read Jay's reply on Reddit](https://www.reddit.com/r/careerguidance/comments/1ylowbv/recruiter_is_telling_me_to_put_in_my_2_weeks/19u6jic6numao/)

[Read the original post and full discussion](https://www.reddit.com/r/careerguidance/comments/1ylowbv/recruiter_is_telling_me_to_put_in_my_2_weeks/)`
  },
  {
    slug: 'reference-request-after-final-interview-19uafrau7plhh',
    title: 'Reference request after final job interview.',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-18',
    meta_description: 'Jay says reference requests are usually a good sign, notes they can also mean a close decision between candidates or a specific concern, and suggests asking which reference types are preferred and making sure references are ready for the call.',
    body: `Context: The poster's fiancé had a strong final interview for a help desk role, and the hiring manager just reached out for references even though the team said they had a few more interviews. They are asking whether others in a similar spot ended up getting the job.

Jay's reply in r/interviews

Hey! Congratulations on getting that far!

References are usually a good sign. Sometimes, they can also mean it is close between a couple candidates or there’s a specific concern. It’s ok to ask if they have a preference on types of reference, for example supervisors vs coworkers, etc. It’s a good time to be helpful, meaning make sure they get the answers they need (another way to say that is make sure your references are watching for the call, if possible).

Good luck and I hope he gets the job.

[Read Jay's reply on Reddit](https://www.reddit.com/r/interviews/comments/1ynkpq3/reference_request_after_final_job_interview/19uafrau7plhh/)

[Read the original post and full discussion](https://www.reddit.com/r/interviews/comments/1ynkpq3/reference_request_after_final_job_interview/)`
  },
  {
    slug: 'first-hr-screen-graduation-salary-steps-19uag9gzqfsu9',
    title: 'First full time job HR screening tomorrow, how should I discuss my graduation date and availability?',
    audience: 'candidates',
    format: 'how-to',
    author: 'jay',
    published_at: '2026-12-21',
    meta_description: 'Jay suggests being direct about the graduation date if it comes up, saying the posted salary range is comfortable without naming a number unless pressed, and asking what the interview process looks like from here.',
    body: `Context: A college senior graduating in spring 2027 has their first initial HR screening for a full-time entry-level role with a posted $65k–$75k range. They are asking how to handle their graduation date and availability, how to answer salary questions without giving a hard number, and whether to ask about interview rounds and timeline.

Jay's reply in r/interviews

To your question on the graduation date - they almost certainly understand it. College recruiters know to watch for that. If it does come up, just be direct about the date and what you’re able to do. Just don’t put your GPA or graduation at risk for a job. 

On salary - you can say something like, “I know Acme Corp. will make a fair offer. I’m comfortable with the posted range and am interested in focusing on my fit for the role.” Obviously in your own words. That will disarm most interviewers. If they press from there (which they almost never will) I’d have a general idea ready like “I’d be happy with High 60’s” or whatever is comfortable for you. If they don’t bring it up, I wouldn’t either. Especially not in a first screening. 

On the interview steps - yes absolutely! Something like, “what will the process look like from here” is a great way to say it. 

Remember, the interviewer is just a person with a job to do. The initial screen is more about making sure you check the boxes- so read the job ahead again, know your answers, have examples, and you’ll be fine. 

GOOD LUCK YOU’VE GOT THIS! 

[Read Jay's reply on Reddit](https://www.reddit.com/r/interviews/comments/1ynjqtl/first_full_time_job_hr_screening_tomorrow_how/19uag9gzqfsu9/)

[Read the original post and full discussion](https://www.reddit.com/r/interviews/comments/1ynjqtl/first_full_time_job_hr_screening_tomorrow_how/)`
  },
  {
    slug: 'ai-contrarian-recruiter-takes-19ub3obljphab',
    title: 'Some takes from an alleged recruiter when it comes to interviewing',
    audience: 'candidates',
    author: 'jay',
    published_at: '2026-12-22',
    meta_description: 'Jay says the alleged recruiter\'s interview tips read like an AI prompt for a contrarian recruiter take: a few real topics, plausible to someone new to recruiting, but utter bullshit.',
    body: `Context: Someone on r/recruitinghell shared a screenshot of generic numbered interview tips from an alleged recruiter, saying it adds more fuel to the recruiting hellfire.

Jay's reply in r/recruitinghell

That response/post is what I would expect from an AI prompt asking for a contrarian recruiter take- there’s a few real topics in there and it almost sounds plausible if you haven’t been a recruiter for long. Utter bullshit though.

[Read Jay's reply on Reddit](https://www.reddit.com/r/recruitinghell/comments/1yns6uo/some_takes_from_an_alleged_recruiter_when_it/19ub3obljphab/)

[Read the original post and full discussion](https://www.reddit.com/r/recruitinghell/comments/1yns6uo/some_takes_from_an_alleged_recruiter_when_it/)`
  },
  {
    slug: 'low-barrier-starting-recruiting-agency-19ubksjpwxaw1',
    title: 'Thinking of starting an recruitment agency',
    audience: 'recruiters',
    author: 'jay',
    published_at: '2026-12-23',
    meta_description: 'Jay says part of why so many people try to start recruiting agencies is that the barrier to entry is low compared with businesses like insurance or real estate that require a license or classes.',
    body: `Context: In a thread on r/RecruitmentAgencies from someone thinking of starting a recruiting agency, another commenter asked why these posts show up every day and whether a social media algorithm is pushing people to launch agencies.

Jay's reply in r/RecruitmentAgencies

I think part of is that the barrier to entry is low vs other similar 'job type' businesses people can open. Think insurance, Real Estate, etc where there is a license and/or classes you have to take to be in business. Recruiting has none of that in most places in the US. 

Some people genuinely have a good shot (experience, clients, etc) walking into their own firm. Others don't. 

[Read Jay's reply on Reddit](https://www.reddit.com/r/RecruitmentAgencies/comments/1ynynwd/thinking_of_starting_an_recruitment_agency/19ubksjpwxaw1/)

[Read the original post and full discussion](https://www.reddit.com/r/RecruitmentAgencies/comments/1ynynwd/thinking_of_starting_an_recruitment_agency/)`
  },
];
