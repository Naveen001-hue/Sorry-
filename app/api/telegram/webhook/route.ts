import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const secret = request.headers.get('x-telegram-bot-api-secret-token')

  if (
    !process.env.TELEGRAM_WEBHOOK_SECRET ||
    secret !== process.env.TELEGRAM_WEBHOOK_SECRET
  ) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const update = await request.json()
  const message = update?.message
  const text =
    typeof message?.text === 'string' ? message.text : ''

  if (text.startsWith('/start')) {
    return NextResponse.json({
      ok: true,
      action: 'provision_account',
    })
  }

  return NextResponse.json({ ok: true })
}