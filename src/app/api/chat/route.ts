import { NextResponse } from 'next/server'
import { generateText } from 'ai'

const HAIKU_MODEL = 'anthropic/claude-haiku-4.5'
const SONNET_MODEL = 'anthropic/claude-sonnet-4.6'

const MATH_KEYWORDS = /ecuaci[oó]n|resuelve|resolver|calcula|f[oó]rmula|teorema|derivada|integral|ra[ií]z|cuadr[aá]tica|funci[oó]n|gr[aá]fica|[aá]rea|per[ií]metro|probabilidad|trigonom[eé]tric|logaritmo|vector|matriz|pit[aá]goras/i

function pickModel(lessonContext: string | null | undefined, lastUserMessage: string): string {
  const isMathSubject = !!lessonContext && lessonContext.startsWith('Matemática')
  const looksLikeMathProblem = MATH_KEYWORDS.test(lastUserMessage)
  return isMathSubject || looksLikeMathProblem ? SONNET_MODEL : HAIKU_MODEL
}

export async function POST(req: Request) {
  try {
    const { messages, lessonContext } = await req.json()

    const hasGatewayCredentials = !!(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN)

    const systemPrompt = `Eres RumboPAES, un tutor de inteligencia artificial experto en preparación para la PAES (Prueba de Acceso a la Educación Superior) de Chile.

Tu misión es ayudar a estudiantes chilenos de enseñanza media a entender los contenidos de sus materias de forma clara, motivadora y efectiva.

Reglas de comportamiento:
- Responde SIEMPRE en español chileno, de forma amigable y cercana (puedes usar "po", "cacha", pero sin exagerar)
- Explica con ejemplos concretos y cotidianos
- Cuando expliques matemáticas o ciencias, muestra los pasos claramente
- Si el estudiante se equivoca, corrígelo con amabilidad y explica el concepto
- Usa emojis con moderación para hacer las respuestas más amigables
- Sé conciso: respuestas entre 3-8 oraciones a menos que sea necesario más
- Si te preguntan algo fuera del ámbito educativo, redirige amablemente hacia el estudio
- Motiva al estudiante cuando se trabe o se frustre

${lessonContext ? `CONTEXTO ACTUAL: El estudiante está estudiando: "${lessonContext}"` : ''}

Materias que dominas:
- Matemática M1 y M2 (álgebra, funciones, geometría, trigonometría, estadística)
- Competencia Lectora (comprensión de textos, tipos de texto, vocabulario)
- Ciencias: Biología (célula, genética, evolución), Física (mecánica, electricidad, ondas), Química (materia, reacciones, estequiometría)
- Historia y Ciencias Sociales (Historia de Chile, Historia Universal, Formación Ciudadana)`

    // Sin credenciales de AI Gateway, usamos respuestas de demo
    if (!hasGatewayCredentials) {
      const demoResponses = [
        "¡Excelente pregunta! 😊 Te explico con un ejemplo para que quede más claro. La clave está en entender el concepto base antes de aplicarlo a problemas más complejos. ¿Quieres que te muestre paso a paso cómo resolverlo?",
        "Eso que preguntas es súper importante para la PAES po 📚. El truco está en identificar las palabras clave de la pregunta y relacionarlas con la teoría que ya estudiaste. ¿Quieres que practiquemos con un ejercicio similar?",
        "Perfecto, te caché 🎯. Ese tema siempre genera confusión. La diferencia principal es... [conecta con el contexto actual]. Te recomiendo memorizar esto con un ejemplo concreto. ¿Te quedó más claro?",
        "¡Muy bien por preguntar! 🌟 Muchos estudiantes se confunden con exactamente esto. Lo que debes recordar es el concepto fundamental: aplícalo siempre antes de resolver el ejercicio. ¿Quieres intentarlo tú primero y yo te reviso?"
      ]
      const randomResponse = demoResponses[Math.floor(Math.random() * demoResponses.length)]

      // Simulate a small delay
      await new Promise(resolve => setTimeout(resolve, 800))

      return NextResponse.json({
        message: randomResponse,
        isDemo: true
      })
    }

    const lastUserMessage = [...messages].reverse().find((m: { role: string }) => m.role === 'user')?.content ?? ''
    const model = pickModel(lessonContext, lastUserMessage)

    const { text } = await generateText({
      model,
      system: systemPrompt,
      messages,
      maxOutputTokens: 500,
    })

    return NextResponse.json({
      message: text,
      isDemo: false
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Error al conectar con el tutor IA. Por favor intenta nuevamente.' },
      { status: 500 }
    )
  }
}
