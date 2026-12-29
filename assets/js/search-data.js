// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed journal articles, conference papers and workshop papers.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "University courses, guest lectures, teaching materials and student supervision.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-community-service",
          title: "community service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "nav-science-outreach",
          title: "science outreach",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/outreach/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather.html";
            },},{id: "news-i-defended-my-phd-and-i-am-now-a-postdoctoral-researcher-at-the-university-of-trieste",
          title: 'I defended my PhD and I am now a postdoctoral researcher at the...',
          description: "",
          section: "News",},{id: "news-i-am-serving-as-local-chair-for-evostar-2025-which-will-be-held-in-trieste",
          title: 'I am serving as Local Chair for EvoStar 2025, which will be held...',
          description: "",
          section: "News",},{id: "news-i-am-organizing-the-women-at-gecco-workshop-at-the-gecco-2025-conference-in-málaga",
          title: 'I am organizing the Women at GECCO workshop at the GECCO 2025 conference...',
          description: "",
          section: "News",},{id: "news-i-was-invited-to-serve-as-a-guest-lecturer-for-the-phd-course-on-deep-learning-at-nova-university",
          title: 'I was invited to serve as a guest lecturer for the PhD course...',
          description: "",
          section: "News",},{id: "news-i-was-invited-to-the-workshop-learned-methods-for-operations-research-at-cwi-in-amsterdam",
          title: 'I was invited to the workshop Learned Methods for Operations Research at CWI...',
          description: "",
          section: "News",},{id: "news-i-started-my-postdoctoral-research-position-at-centrum-wiskunde-amp-amp-informatica-cwi",
          title: 'I started my postdoctoral research position at Centrum Wiskunde &amp;amp;amp; Informatica (CWI).',
          description: "",
          section: "News",},{id: "news-i-was-invited-to-the-wrap-up-meeting-of-democratizing-real-world-problem-tailored-optimization-at-cwi-in-amsterdam",
          title: 'I was invited to the wrap-up meeting of Democratizing real-world problem tailored optimization...',
          description: "",
          section: "News",},{id: "news-i-co-organized-the-women-gecco-workshop-with-eva-tuba-in-san-josé-costa-rica",
          title: 'I co-organized the Women+ @ GECCO workshop with Eva Tuba in San José,...',
          description: "",
          section: "News",},{id: "news-i-was-invited-to-the-permedfh-symposium-on-personalised-medicine-in-familial-hypercholesterolaemia-in-sintra-portugal",
          title: 'I was invited to the PerMedFH Symposium on personalised medicine in familial hypercholesterolaemia...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/ScientificCV_Pietropolli.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%67%6C%6F%72%69%61.%70%69%65%74%72%6F%70%6F%6C%6C%69@%63%77%69.%6E%6C", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/gpietrop", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/gloria-pietropolli-2b99701b8", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=-iUZFA4AAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
