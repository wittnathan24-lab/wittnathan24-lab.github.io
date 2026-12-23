const projectData = {
  fridge: {
    title: 'Smart Fridge Nutrition', label: '02 / FULL-STACK APPLICATION',
    intro: 'Turning a personal ingredient inventory into recipe ideas and a daily nutrition journal, with authenticated accounts and user-specific data.',
    tags: ['Python', 'FastAPI', 'Supabase Auth', 'PostgreSQL', 'SQLite', 'Pydantic'],
    sections: [
      {title: 'THE PROJECT', text: 'A full-stack meal-planning application with a private food inventory, recipe suggestions and a nutrition journal. The repository includes integrations with TheMealDB and USDA FoodData Central.'},
      {title: 'SECURITY IN THE IMPLEMENTATION', items: ['Supabase authentication and PostgreSQL row-level security policies tied to the authenticated user.', 'A local fallback with scrypt password hashing and expiring JWTs.', 'Input validation, authentication-route throttling and tests covering token expiry, tampering and isolation between accounts.']},
      {title: 'WHAT THIS WORK EXPLORES', text: 'Connecting a Python API to authentication, persistent storage and external data, while keeping each user’s information separate. The repository is designed for local demonstration.'}
    ],
    url: 'https://github.com/wittnathan24-lab/Smart-Fridge-Nutrition'
  },
  cinescope: {
    title: 'CineScope', label: '03 / FRONT-END & API INTEGRATION',
    intro: 'A film-discovery application with search, detailed movie pages and a personal collection, powered by the TMDB API.',
    tags: ['React', 'TypeScript', 'Vite', 'React Router', 'TMDB API', 'Vitest'],
    sections: [
      {title: 'THE EXPERIENCE', text: 'Discover films, browse their details, save favourites, track watch status and record personal ratings. Collections and profiles stay in the browser, with JSON export for a portable copy.'},
      {title: 'TECHNICAL FOCUS', items: ['Typed API requests, client-side routes and shared React state.', 'Local persistence with validation of saved data.', 'Error states for API failures and unavailable images, plus component and interaction tests.']},
      {title: 'WHAT THIS WORK EXPLORES', text: 'Turning an external data source into a coherent interface and making local state predictable. This project uses browser storage; it does not include a backend account system.'}
    ],
    url: 'https://github.com/wittnathan24-lab/CineScope'
  },
  groupie: {
    title: 'Groupie Tracker', label: '04 / COLLABORATIVE GO PROJECT',
    intro: 'Exploring the connections between artists, band members, first albums and concert dates through a Go web application.',
    tags: ['Go', 'net/http', 'HTML templates', 'REST API', 'JSON', 'CSS'],
    sections: [
      {title: 'THE PROJECT', text: 'An application built around the Groupie Tracker API, with artist search, filters, a theme preference and dedicated error pages.'},
      {title: 'TECHNICAL FOCUS', items: ['HTTP routes and server-rendered templates in Go.', 'Fetching external API data, decoding JSON and connecting related records.', 'Search and filter interactions, with handling for HTTP errors.']},
      {title: 'COLLABORATION', text: 'Created with Allan Kartner. The repository credits both Nathan Witt and Allan Kartner. This project is an opportunity to practise building a complete application together.'}
    ],
    url: 'https://github.com/wittnathan24-lab/Groupie_Tracker_Kartner_Witt'
  },
  forum: {
    title: 'ProjetForum', label: '01 / PRIVATE REPOSITORY · TEAM PROJECT', private: true,
    intro: 'A server-rendered community forum built with Go and MySQL, bringing accounts, discussions and moderation into one application.',
    tags: ['Go', 'MySQL', 'net/http', 'HTML templates', 'Sessions', 'Authorization'],
    sections: [
      {title: 'THE PROJECT', text: 'A collaborative forum with account registration, cookie-based sessions, tagged discussions, search, pagination, message reactions and administrator moderation.'},
      {title: 'MY CONTRIBUTIONS', items: ['Registration, login and session middleware.', 'Topic ownership checks and message reactions.', 'Pagination and integration within the Go/MySQL application.']},
      {title: 'COLLABORATION & LEARNING', text: 'A two-person project with Gabriel Schmitt, developed in a private fork of the team repository. This work is part of my learning in authentication, authorization and database-backed web applications.'},
      {title: 'PRIVATE SOURCE', text: 'The repository remains private. I can discuss the implementation and my contributions in a project walkthrough.'}
    ],
    url: 'mailto:nathanwitt@outlook.fr?subject=ProjetForum%20project%20walkthrough'
  },
  power4: {
    title: 'Power 4', label: '05 / PRIVATE REPOSITORY · TEAM PROJECT', private: true,
    intro: 'A collaborative Connect Four web game built with Go and server-rendered HTML, adding playful variations to a familiar set of rules.',
    tags: ['Go', 'HTML', 'CSS', 'Game logic', 'Server rendering'],
    sections: [
      {title: 'THE GAME', text: 'Choose from several board sizes, add optional obstacles and try a gravity-reversal mode. The application also tracks scores and offers a rematch.'},
      {title: 'TECHNICAL FOCUS', items: ['Game rules and turn handling in Go’s standard library.', 'Server-rendered interfaces and player-name setup.', 'Board presets, optional obstacles and a gravity change every five turns.']},
      {title: 'COLLABORATION', text: 'Created with Timothée Camara. The game uses in-memory state for a shared game session, giving us a practical way to explore server-side logic and user interaction.'},
      {title: 'PRIVATE SOURCE', text: 'The repository remains private. Get in touch to discuss the game and the work behind it.'}
    ],
    url: 'mailto:nathanwitt@outlook.fr?subject=Power%204%20project%20walkthrough'
  },
  bounty: {
    title: 'BountyHunter Nemesis', label: '06 / PRIVATE REPOSITORY · JAVA PROTOTYPE', private: true,
    intro: 'A Minecraft server-plugin prototype that adds public and hunter-specific bounty contracts, in-game rewards and compass guidance.',
    tags: ['Java 21', 'Spigot API', 'Vault', 'Maven', 'Event-driven code'],
    sections: [
      {title: 'THE PROTOTYPE', text: 'Players can create bounty contracts and follow targets with a compass. The project connects gameplay events to rewards, experience and claim tracking.'},
      {title: 'TECHNICAL FOCUS', items: ['Event-driven Java with the Spigot server API.', 'Integration with an in-game economy through Vault.', 'Contract handling, claim checks and basic anti-abuse rules.']},
      {title: 'DEVELOPMENT CONTEXT', text: 'A private prototype for exploring server-plugin architecture and gameplay systems. Active contract state is held in memory; persistent storage is not a completed feature.'},
      {title: 'PRIVATE SOURCE', text: 'The repository remains private. I can share a walkthrough of the design and current implementation.'}
    ],
    url: 'mailto:nathanwitt@outlook.fr?subject=BountyHunter%20Nemesis%20project%20walkthrough'
  }
};
