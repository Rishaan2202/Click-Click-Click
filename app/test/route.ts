import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const data = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString('base64')}`
    },
    body: new URLSearchParams({
      'grant_type': 'authorization_code',
      'code': await request.text(),
      'redirect_uri': process.env.SPOTIFY_REDIRECT_URI || 'http://localhost:3000/spotify/callback'
    })
});

  const spotify_data = await data.json();
  console.log(spotify_data)
  return NextResponse.json(spotify_data);
}