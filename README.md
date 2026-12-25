# Click Click Click

How over-engineered can a clicker game be? Many people chose to make a clicker game when they start coding, and guess what, I was one of them too! My first ever clicker game was [this](https://game.rishaan.dev)! I know that's not much great and that's why I'm here with the beest, yes the beest of all the clicker games, [Click Click Click](https://rishaan.club)! The name has been inspired from.... the word click of course as it's a clicker game... There's a lot of features in this game which I'd like to show you around, so let's hop in without wasting any further time.

## Stack

This website has been made using [NEXT.js](https://next.org), which is a really great Typescript framework! There are some obvious reasons why I chose this as my web stack, the first one is that it's easy. The second thing is that... it's the only thing I know (Cmon, at least it ain't Vanilla JS and HTML). This website has been coded fully in Typescript. Fun fact, this is my first ever proper typescript project! Ok, I think that was enough of yapping, let's hop in to the file structure next.

## File Structure

```text
Click Click Click
│
├── app
│    │
│    ├── (logged_in)
│    │      │
│    │      ├── home
│    │      │    ├── fetch_feedbacks.ts
│    │      │    ├── page.tsx
│    │      │    └── submit.ts
│    │      │  
│    │      ├── upgrades
│    │      │       │
│    │      │       ├── broke
│    │      │       │    └──page.ts
│    │      │       │
│    │      │       ├── get_balance.tsx
│    │      │       ├── page.tsx
│    │      │       ├── sync_upgrades.ts
│    │      │       ├── upgrades_content.tsx
│    │      │       └── handle_purchase.ts
│    │      │  
│    │      ├── leaderboard
│    │      │       │
│    │      │       ├── leaderboard_content.tsx
│    │      │       ├── page.tsx
│    │      │       └── leaderboard_data.ts
│    │      │  
│    │      ├── feedback
│    │      │       │
│    │      │       ├── fetch_feedbacks.ts
│    │      │       ├── page.tsx
│    │      │       └── submit.ts
│    │      │       
│    │      ├── me
│    │      │   │
│    │      │   ├── input_image.ts
│    │      │   ├── page.tsx
│    │      │   └── me_data.ts
│    │      │
│    │      ├── milestones
│    │      │    ├── get_milestones.ts
│    │      │    └── page.tsx
│    │      │
│    │      └── stats
│    │          ├── loading.tsx
│    │          └── page.tsx 
│    ├── auth
│    │    └── callback 
│    │          └── route.ts 
│    │
│    ├── components
│    │    ├── bar_graph.tsx 
│    │    ├── line_graph.tsx 
│    │    └── pie_chart.tsx 
│    │
│    ├── error
│    │    └── page.tsx 
│    │
│    ├── guest
│    │    ├── create_guest_session.ts 
│    │    └── page.tsx 
│    │
│    ├── settings
│    │    └── page.tsx 
│    │
│    ├── slack
│    │    └── send_dm.ts 
│    │
│    ├── spotify
│    │    └── route.tsx 
│    │
│    ├── test
│    │    └── route.tsx 
│    │
│    ├── error.tsx
│    ├── global-error.tsx
│    ├── globals.css
│    ├── layout.tsx
│    ├── not-found.tsx
│    └── page.tsx
│
├── actions
│    ├── cdn_upload.ts
│    ├── change_pfp.ts
│    ├── get_cookie_info.ts
│    ├── get_db_data.ts
│    ├── get_user_info.ts
│    ├── set_milestone.ts
│    └── sync_money.ts
│
├── lib
│    └──mongodb.ts
│
├── proxy.ts
│
└── .env
``` 

## Getting Started

Firstly, install npm or bun or any other package manager of your choice.

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.


## ```.env``` Structure

```bash
# Hack Club Authorisation
NEXT_PUBLIC_HACKCLUB_CLIENT_ID=
HACKCLUB_CLIENT_SECRET=

# Slack Authorisation
SLACK_ACCESS_TOKEN=
SLACK_REFRESH_TOKEN=

# Database Integration
MONGODB_URI=

# CDN API Key
CDN_API_KEY=

# Redirect URIs
NEXT_PUBLIC_REDIRECT_URI=
SPOTIFY_REDIRECT_URI=

# Spotify
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIED_SECRET=
```
