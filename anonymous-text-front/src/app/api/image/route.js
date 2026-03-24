import { ImageResponse } from '@vercel/og'

export const runtime = "edge"

export async function GET(req) {
    const { searchParams } = req.nextUrl
    const title = searchParams.get('title')
    return new ImageResponse(
        (
            <div
                style={{
                    fontSize: 60,
                    color: '#f3cc26',
                    background: 'black',
                    width: '100%',
                    height: '100%',
                    padding: 5,
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    display: 'flex',
                }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    alt="avatar"
                    width="400"
                    src={`https://whispermailbox.com/logo_main.png`}
                />
                <h3 style={{textAlign:"center"}}>{title || "Whisper Mail Box"}</h3>
            </div>
        ),
        {
            width: 1200,
            height: 630,
        }
    )
}