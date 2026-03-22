export const siteData = {
  siteName: 'Mnemosyne Vidya',
  siteAccent: 'Vidya',
  subtitle: 'memory · knowledge · the space between',
  established: 'Est. 2025',
  topbar: {
    featuredLabel: 'New Post',
    items: [
      { label: 'Essays', value: 'Capitalism' },
      { label: 'Reading', value: 'The Second Sex' },
      { label: '🇩🇪 German', value: 'B2→C1' }
    ]
  },
  hero: {
    kicker: 'Featured Essay',
    title: 'The Exhaustion is the Point.',
    dek: 'On capitalism, productivity guilt, and why the tired person is made to feel like the moral failure.',
    postId: 1
  },
  about: {
    label: 'About this space',
    heading: "Writing through ideas that won't leave me alone.",
    body: "I'm a student. I write about feminism, socialism, and capitalism — and sometimes about light novels, learning languages, and what it feels like to be twenty with too many thoughts. This is where the thinking happens out loud.",
    tags: ['Feminism', 'Socialism', 'Capitalism', 'Light Novels', 'Language']
  },
  sidebar: {
    reading: {
      title: 'The Second Sex',
      author: 'Simone de Beauvoir',
      progress: 63
    },
    learning: {
      flag: '🇩🇪',
      name: 'German',
      level: 'B2 → C1 · in progress'
    },
    quote: {
      text: 'One is not born, but rather becomes, a woman.',
      by: 'Simone de Beauvoir'
    }
  }
};

export const categories = ['All', 'Essays', 'Novel Reviews', 'Personal'];

export const posts = [
  {
    id: 1,
    category: 'Essays',
    typeLabel: 'Essay',
    dateShort: '14 Mar 2025',
    dateLong: '14 March 2025',
    readTime: '8 min read',
    title: 'The Exhaustion is the Point: Notes on Capitalism and the Performance of Productivity',
    excerpt:
      'We are told, from a very young age, that hard work is a virtue. Not just useful — virtuous. The tired person is the worthy person. I want to push back on this, carefully and with some anger.',
    body: [
      'We are told, from a very young age, that hard work is a virtue. Not just useful — virtuous. Morally good. The tired person is the worthy person. I want to push back on this, carefully and with some anger.',
      'There is a concept in Marxist theory — the alienation of labour — that describes the way workers become estranged from the products of their work, from the process itself, and eventually from each other and themselves. Marx wrote about factory workers in the nineteenth century, but I find myself thinking about it every time I watch someone apologise for not responding to an email fast enough, or see a student describe their exhaustion like a badge of honour.',
      'The logic of capitalism is not simply that you work to survive. It is that you are your work. Your worth — as a person, as a citizen, as someone who deserves rest, healthcare, love — is contingent on your productivity. The person who cannot be productive is not just inconvenient to the economy. They become, in this logic, morally suspect.',
      'This is not accidental. The exhaustion is the point. A workforce too tired to think critically, too precarious to organise, too individually anxious to imagine collective alternatives — that is not a bug. That is a feature.',
      'I do not want to romanticise laziness, or pretend rest is a radical act in itself. But I do want to name something: the shame we feel when we are not productive is not natural. It was cultivated. Installed in us. And recognising that seems like the beginning of something.',
      'When I am tired, I try to ask: tired from what? Tired in service of what? Tired because I chose to pour energy into something I believe in, or tired because I was told I had no choice? The answers matter.'
    ]
  },
  {
    id: 2,
    category: 'Novel Reviews',
    typeLabel: 'Novel Review',
    dateShort: '2 Feb 2025',
    dateLong: '2 February 2025',
    readTime: '5 min read',
    title: 'Re:Zero and the Weight of Dying Over and Over',
    excerpt:
      'I came to Re:Zero expecting a power fantasy. I left it feeling slightly haunted — and unsure whether Subaru Natsuki is the most sympathetic protagonist I have encountered or a case study in learned helplessness.',
    body: [
      'I came to Re:Zero expecting a power fantasy. The isekai genre trains you to expect that — the ordinary boy who becomes extraordinary, who acquires strength and narrative centrality by virtue of having been transported to a world where the rules are now in his favour.',
      'Re:Zero gives you something stranger. Subaru Natsuki does get a power, of sorts: Return by Death, the ability to reset to a checkpoint when he dies. But the series is almost perversely committed to making this as horrible as possible.',
      'What I found unexpectedly moving is the way the series handles Subaru\'s psychology. He does not become stoic and strategic through suffering. He breaks. Several times, visibly, messily.',
      'The series is not without its problems. The female characters often exist primarily in relation to Subaru\'s emotional arc. But the core question the series asks — what does it cost to keep trying, and at what point does perseverance become pathology? — stayed with me.'
    ]
  },
  {
    id: 3,
    category: 'Personal',
    typeLabel: 'Personal',
    dateShort: '19 Jan 2025',
    dateLong: '19 January 2025',
    readTime: '4 min read',
    title: 'On Learning German at Twenty and the Strange Intimacy of a New Language',
    excerpt:
      'There is a particular kind of humility involved in not being able to say what you mean. In German class, I become younger — smaller, fumbling, earnest in a way I had mostly forgotten how to be.',
    body: [
      'There is a particular kind of humility involved in not being able to say what you mean. In German class, I become younger — smaller, fumbling, earnest in a way I had mostly forgotten how to be.',
      'My first language is Turkish. My second is English, which I have spoken fluently for long enough that I mostly lost the memory of not being able to. German is different. German is a language I am still building a house in.',
      'And yet there is something I love about it. The way German builds meaning through compounding. Learning a language is also, quietly, an act of becoming — not a different person, but a person with more rooms.',
      'I am somewhere between B2 and C1 now, which means I understand almost everything and can say most things — but the gap between almost and everything is still, sometimes, a whole conversation. I am learning to be comfortable in that gap.'
    ]
  }
];
