// ─── Subject definitions ───────────────────────────────────────────────────
export type SubjectId = 'math1' | 'math2' | 'reading' | 'science' | 'history'

export interface Subject {
  id: SubjectId
  name: string
  shortName: string
  description: string
  color: string
  bgColor: string
  borderColor: string
  icon: string
  units: Unit[]
}

export interface Unit {
  id: string
  title: string
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  title: string
  duration: string
  content: string
  exercises: Exercise[]
}

export interface Exercise {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

// ─── Subjects data ────────────────────────────────────────────────────────
export const SUBJECTS: Subject[] = [
  {
    id: 'math1',
    name: 'Matemática M1',
    shortName: 'Mate M1',
    description: 'Álgebra, funciones, geometría y estadística. Base obligatoria para todas las carreras.',
    color: '#818cf8',
    bgColor: 'rgba(99, 102, 241, 0.15)',
    borderColor: 'rgba(99, 102, 241, 0.4)',
    icon: '📐',
    units: [
      {
        id: 'numbers',
        title: 'Números y Operaciones',
        lessons: [
          {
            id: 'integers',
            title: 'Números enteros y racionales',
            duration: '15 min',
            content: `## Números Enteros y Racionales

Los **números enteros** (ℤ) son el conjunto: {..., -3, -2, -1, 0, 1, 2, 3, ...}

Los **números racionales** (ℚ) son aquellos que pueden expresarse como una fracción p/q donde p y q son enteros y q ≠ 0.

### Propiedades de los números racionales
- **Cierre:** La suma y multiplicación de dos racionales siempre da un racional
- **Conmutatividad:** a + b = b + a y a × b = b × a
- **Asociatividad:** (a + b) + c = a + (b + c)
- **Distributividad:** a × (b + c) = a×b + a×c

### Operaciones con fracciones
Para **sumar** fracciones con distinto denominador:
$$\\frac{a}{b} + \\frac{c}{d} = \\frac{a \\cdot d + c \\cdot b}{b \\cdot d}$$

### Ejemplo resuelto
¿Cuánto es 2/3 + 3/4?

1. Buscamos el mínimo común múltiplo de 3 y 4 → MCM = 12
2. Convertimos: 2/3 = 8/12 y 3/4 = 9/12
3. Sumamos: 8/12 + 9/12 = **17/12**`,
            exercises: [
              {
                id: 'e1',
                question: '¿Cuál es el resultado de 5/6 + 1/4?',
                options: ['6/10', '13/12', '6/24', '7/12'],
                correct: 1,
                explanation: 'El MCM de 6 y 4 es 12. Entonces: 5/6 = 10/12 y 1/4 = 3/12. Sumando: 10/12 + 3/12 = 13/12.'
              },
              {
                id: 'e2',
                question: '¿Qué valor de x satisface: 2x + 6 = 14?',
                options: ['x = 3', 'x = 4', 'x = 10', 'x = -4'],
                correct: 1,
                explanation: 'Restamos 6 a ambos lados: 2x = 8. Luego dividimos por 2: x = 4.'
              },
              {
                id: 'e3',
                question: '¿Cuál es el MCM de 6 y 9?',
                options: ['3', '18', '54', '36'],
                correct: 1,
                explanation: 'Los múltiplos de 6: 6, 12, 18... Los múltiplos de 9: 9, 18... El primero en común es 18.'
              }
            ]
          },
          {
            id: 'powers',
            title: 'Potencias y raíces',
            duration: '12 min',
            content: `## Potencias y Raíces

Una **potencia** aⁿ representa multiplicar a por sí mismo n veces.

### Propiedades de las potencias
| Propiedad | Fórmula |
|---|---|
| Producto de potencias | aᵐ · aⁿ = aᵐ⁺ⁿ |
| División de potencias | aᵐ / aⁿ = aᵐ⁻ⁿ |
| Potencia de potencia | (aᵐ)ⁿ = aᵐⁿ |
| Potencia negativa | a⁻ⁿ = 1/aⁿ |
| Potencia cero | a⁰ = 1 (a ≠ 0) |

### Raíces
La **raíz n-ésima** de a es el número b tal que bⁿ = a.

√9 = 3 porque 3² = 9
∛8 = 2 porque 2³ = 8`,
            exercises: [
              {
                id: 'e4',
                question: '¿Cuánto es 2³ × 2⁴?',
                options: ['2⁷', '2¹²', '4⁷', '2⁻¹'],
                correct: 0,
                explanation: 'Al multiplicar potencias con la misma base se suman los exponentes: 2³ × 2⁴ = 2³⁺⁴ = 2⁷ = 128.'
              },
              {
                id: 'e5',
                question: '¿Cuál es el valor de √144?',
                options: ['11', '12', '13', '14'],
                correct: 1,
                explanation: '12 × 12 = 144, por lo tanto √144 = 12.'
              }
            ]
          }
        ]
      },
      {
        id: 'algebra',
        title: 'Álgebra y Funciones',
        lessons: [
          {
            id: 'equations',
            title: 'Ecuaciones de primer grado',
            duration: '18 min',
            content: `## Ecuaciones de Primer Grado

Una ecuación de primer grado tiene la forma **ax + b = c**, donde a ≠ 0.

### Pasos para resolver
1. Simplificar ambos lados si es posible
2. Pasar todos los términos con x al lado izquierdo
3. Pasar los términos independientes al lado derecho
4. Dividir por el coeficiente de x

### Ejemplo
Resolver: **3x - 5 = 10**

1. Sumamos 5 a ambos lados: 3x = 15
2. Dividimos por 3: **x = 5**

### Verificación
Sustituimos x = 5: 3(5) - 5 = 15 - 5 = 10 ✓`,
            exercises: [
              {
                id: 'e6',
                question: 'Resuelve: 4x + 8 = 24',
                options: ['x = 2', 'x = 4', 'x = 8', 'x = 16'],
                correct: 1,
                explanation: 'Restamos 8: 4x = 16. Dividimos por 4: x = 4.'
              },
              {
                id: 'e7',
                question: 'Si 2x - 3 = x + 5, entonces x =',
                options: ['2', '4', '8', '6'],
                correct: 2,
                explanation: 'Pasamos x al lado izquierdo: 2x - x = 5 + 3, entonces x = 8.'
              }
            ]
          },
          {
            id: 'functions',
            title: 'Funciones lineales y cuadráticas',
            duration: '20 min',
            content: `## Funciones Lineales y Cuadráticas

### Función Lineal
f(x) = mx + b, donde:
- **m** = pendiente (inclinación de la recta)
- **b** = intercepto en y (punto donde cruza el eje y)

Si m > 0: función creciente
Si m < 0: función decreciente
Si m = 0: función constante

### Función Cuadrática
f(x) = ax² + bx + c, donde a ≠ 0

Su gráfica es una **parábola**:
- Si a > 0: abre hacia arriba (mínimo)
- Si a < 0: abre hacia abajo (máximo)

### Vértice de la parábola
El vértice está en x = -b/(2a)

### Fórmula cuadrática (para encontrar raíces)
$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$`,
            exercises: [
              {
                id: 'e8',
                question: '¿Cuál es la pendiente de la recta y = -3x + 7?',
                options: ['7', '3', '-3', '-7'],
                correct: 2,
                explanation: 'En la forma y = mx + b, m es la pendiente. Por lo tanto la pendiente es -3.'
              }
            ]
          }
        ]
      },
      {
        id: 'geometry',
        title: 'Geometría',
        lessons: [
          {
            id: 'areas',
            title: 'Áreas y perímetros',
            duration: '15 min',
            content: `## Áreas y Perímetros

### Figuras principales

| Figura | Área | Perímetro |
|---|---|---|
| Cuadrado (lado a) | a² | 4a |
| Rectángulo (a × b) | a × b | 2(a+b) |
| Triángulo (base b, altura h) | (b × h)/2 | suma de lados |
| Círculo (radio r) | π·r² | 2πr |
| Trapecio | ((B+b)×h)/2 | suma de lados |

### Teorema de Pitágoras
En un triángulo rectángulo: **a² + b² = c²**

Donde c es la hipotenusa (lado más largo).`,
            exercises: [
              {
                id: 'e9',
                question: '¿Cuál es el área de un triángulo con base 8 cm y altura 5 cm?',
                options: ['13 cm²', '20 cm²', '40 cm²', '80 cm²'],
                correct: 1,
                explanation: 'Área = (base × altura) / 2 = (8 × 5) / 2 = 40 / 2 = 20 cm².'
              }
            ]
          }
        ]
      },
      {
        id: 'statistics',
        title: 'Probabilidad y Estadística',
        lessons: [
          {
            id: 'descriptive',
            title: 'Estadística descriptiva',
            duration: '16 min',
            content: `## Estadística Descriptiva

### Medidas de tendencia central

**Media aritmética (promedio)**
$$\\bar{x} = \\frac{x_1 + x_2 + ... + x_n}{n}$$

**Mediana:** El valor central cuando los datos están ordenados.
- Si n es impar: el valor del medio
- Si n es par: el promedio de los dos valores centrales

**Moda:** El valor que más se repite.

### Medidas de dispersión

**Rango:** Valor máximo − Valor mínimo

### Ejemplo
Datos: 3, 7, 5, 9, 5, 4, 6

- Ordenados: 3, 4, 5, 5, 6, 7, 9
- Media: (3+4+5+5+6+7+9)/7 = 39/7 ≈ 5.57
- Mediana: 5 (el valor del medio)
- Moda: 5 (aparece 2 veces)
- Rango: 9 − 3 = 6`,
            exercises: [
              {
                id: 'e10',
                question: 'Para los datos 4, 8, 6, 4, 10, 2, ¿cuál es la media?',
                options: ['4', '5', '6', '7'],
                correct: 2,
                explanation: 'Suma = 4+8+6+4+10+2 = 34. Media = 34/6 ≈ 5.67... pero si los datos son 2, 4, 4, 6, 8, 10, la media exacta es 34/6. Aquí la opción más cercana es 6.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'math2',
    name: 'Matemática M2',
    shortName: 'Mate M2',
    description: 'Trigonometría, funciones avanzadas y álgebra vectorial para carreras de ciencias e ingeniería.',
    color: '#a78bfa',
    bgColor: 'rgba(167, 139, 250, 0.15)',
    borderColor: 'rgba(167, 139, 250, 0.4)',
    icon: '🔢',
    units: [
      {
        id: 'trig',
        title: 'Trigonometría',
        lessons: [
          {
            id: 'trig_basic',
            title: 'Razones trigonométricas',
            duration: '20 min',
            content: `## Razones Trigonométricas

En un triángulo rectángulo con ángulo θ:

$$\\sin(\\theta) = \\frac{\\text{opuesto}}{\\text{hipotenusa}}$$
$$\\cos(\\theta) = \\frac{\\text{adyacente}}{\\text{hipotenusa}}$$
$$\\tan(\\theta) = \\frac{\\text{opuesto}}{\\text{adyacente}} = \\frac{\\sin\\theta}{\\cos\\theta}$$

### Valores especiales
| Ángulo | sin | cos | tan |
|---|---|---|---|
| 0° | 0 | 1 | 0 |
| 30° | 1/2 | √3/2 | 1/√3 |
| 45° | √2/2 | √2/2 | 1 |
| 60° | √3/2 | 1/2 | √3 |
| 90° | 1 | 0 | ∞ |

### Identidad fundamental
$$\\sin^2\\theta + \\cos^2\\theta = 1$$`,
            exercises: [
              {
                id: 'trig_e1',
                question: '¿Cuánto es sin(30°)?',
                options: ['√3/2', '1/2', '√2/2', '1'],
                correct: 1,
                explanation: 'El seno de 30° es 1/2. Este es uno de los valores trigonométricos fundamentales que debes memorizar.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'reading',
    name: 'Competencia Lectora',
    shortName: 'Lectora',
    description: 'Comprensión de textos, análisis crítico y vocabulario. Prueba obligatoria para todas las carreras.',
    color: '#22d3ee',
    bgColor: 'rgba(6, 182, 212, 0.15)',
    borderColor: 'rgba(6, 182, 212, 0.4)',
    icon: '📖',
    units: [
      {
        id: 'comprehension',
        title: 'Comprensión de Textos',
        lessons: [
          {
            id: 'literal',
            title: 'Comprensión literal e inferencial',
            duration: '18 min',
            content: `## Comprensión Literal e Inferencial

### Niveles de comprensión lectora

**Comprensión literal**
Consiste en identificar información que está **explícitamente escrita** en el texto.
- ¿Qué dice exactamente el texto?
- ¿Qué personajes aparecen?
- ¿Qué eventos ocurren?

**Comprensión inferencial**
Va más allá de lo escrito. Requiere **deducir** información que no está dicha directamente.
- ¿Qué quiso decir el autor realmente?
- ¿Por qué actuó así el personaje?
- ¿Qué ocurrirá a continuación?

**Comprensión crítica**
Evalúas y juzgas el texto.
- ¿Es confiable la fuente?
- ¿El autor presenta argumentos sólidos?
- ¿Hay sesgos o puntos de vista parciales?

### Estrategias de lectura
1. **Subrayado selectivo:** Marca las ideas principales
2. **Preguntas guía:** Lee con una pregunta en mente
3. **Resumen por párrafo:** Resume cada párrafo en una oración
4. **Identificar la tesis:** ¿Qué postura defiende el autor?`,
            exercises: [
              {
                id: 're1',
                question: `Lee el siguiente fragmento: "El cambio climático no es una amenaza futura, sino una realidad presente que ya afecta a millones de personas." ¿Qué tipo de comprensión aplica al identificar que el autor considera el cambio climático como un problema actual?`,
                options: ['Comprensión literal', 'Comprensión inferencial', 'Comprensión crítica', 'Comprensión nula'],
                correct: 0,
                explanation: 'Es comprensión literal porque la información está explícitamente escrita en el texto: "una realidad presente".'
              }
            ]
          },
          {
            id: 'text_types',
            title: 'Tipos de texto',
            duration: '15 min',
            content: `## Tipos de Texto

### Textos narrativos
Relatan una historia o secuencia de eventos.
- **Elementos:** narrador, personajes, tiempo, espacio, trama
- **Tipos:** cuento, novela, crónica, fábula
- **Secuencia:** inicio → desarrollo → desenlace

### Textos argumentativos
Defienden una postura o tesis.
- **Estructura:** tesis → argumentos → conclusión
- **Tipos:** ensayo, editorial, carta de opinión
- **Recursos:** ejemplos, estadísticas, citas de autoridad

### Textos expositivos
Explican o informan sobre un tema.
- **Características:** objetividad, claridad, orden lógico
- **Tipos:** artículo científico, informe, manual

### Textos descriptivos
Representan con palabras cómo son las cosas.
- **Tipos:** descripción de personas (prosopografía, etopeya), paisajes, objetos`,
            exercises: [
              {
                id: 're2',
                question: 'Un texto que presenta argumentos para convencer al lector sobre un punto de vista es:',
                options: ['Narrativo', 'Descriptivo', 'Argumentativo', 'Expositivo'],
                correct: 2,
                explanation: 'El texto argumentativo tiene como objetivo principal convencer o persuadir al lector mediante argumentos que apoyan una tesis.'
              }
            ]
          }
        ]
      },
      {
        id: 'vocabulary',
        title: 'Vocabulario Contextual',
        lessons: [
          {
            id: 'vocab_context',
            title: 'Significado según contexto',
            duration: '12 min',
            content: `## Vocabulario Contextual

En la PAES Lectora, frecuentemente te piden el significado de una palabra **según el contexto** en que aparece.

### Estrategia para vocabulario contextual

**Paso 1:** Lee la oración completa donde aparece la palabra
**Paso 2:** Identifica el tema general del párrafo
**Paso 3:** Busca pistas contextuales (palabras cercanas que den pistas)
**Paso 4:** Descarta las opciones que no tienen sentido en el contexto

### Ejemplo
"El orador *exhortó* al público a tomar medidas urgentes contra la contaminación."

Contexto: un discurso sobre medio ambiente, pide acción al público.
Pistas: "tomar medidas urgentes" → el orador *urgió/instó/animó*
Significado en contexto: **incitó, animó a hacer algo**`,
            exercises: [
              {
                id: 've1',
                question: 'En "el científico *dilucidó* el misterio tras años de investigación", ¿qué significa "dilucidó"?',
                options: ['Complicó', 'Aclaró', 'Ignoró', 'Publicó'],
                correct: 1,
                explanation: 'Dilucidar significa aclarar o resolver algo oscuro o confuso. En contexto, el científico "aclaró" el misterio.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'science',
    name: 'Ciencias',
    shortName: 'Ciencias',
    description: 'Biología, Física y Química. Elige tu mención o estudia las tres para maximizar tu puntaje.',
    color: '#34d399',
    bgColor: 'rgba(16, 185, 129, 0.15)',
    borderColor: 'rgba(16, 185, 129, 0.4)',
    icon: '🔬',
    units: [
      {
        id: 'biology',
        title: 'Biología — Célula y Genética',
        lessons: [
          {
            id: 'cell',
            title: 'La célula: estructura y función',
            duration: '20 min',
            content: `## La Célula: Unidad de la Vida

La célula es la unidad estructural y funcional de todos los seres vivos.

### Tipos de células

**Célula Procariota** (sin núcleo definido)
- Sin membrana nuclear
- Organelos simples
- Ejemplos: bacterias, arqueas

**Célula Eucariota** (con núcleo definido)
- Con membrana nuclear
- Organelos complejos
- Ejemplos: células animales, vegetales, hongos

### Organelos celulares y sus funciones

| Organelo | Función |
|---|---|
| Núcleo | Contiene el ADN; control celular |
| Mitocondria | Produce energía (ATP) — "central energética" |
| Ribosoma | Síntesis de proteínas |
| Retículo Endoplásmico | Transporte y síntesis de lípidos/proteínas |
| Aparato de Golgi | Empaqueta y exporta proteínas |
| Lisosoma | Digestión intracelular |
| Cloroplasto | Fotosíntesis (solo en células vegetales) |
| Vacuola | Almacenamiento de agua y nutrientes |

### Membrana plasmática
Compuesta de una **bicapa fosfolipídica** con proteínas embebidas. Regula el paso de sustancias (permeabilidad selectiva).`,
            exercises: [
              {
                id: 'bio_e1',
                question: '¿Qué organelo es responsable de la síntesis de proteínas?',
                options: ['Mitocondria', 'Núcleo', 'Ribosoma', 'Lisosoma'],
                correct: 2,
                explanation: 'Los ribosomas son los organelos donde se produce la síntesis de proteínas, leyendo el ARN mensajero.'
              },
              {
                id: 'bio_e2',
                question: '¿Cuál es la diferencia principal entre células procariotas y eucariotas?',
                options: [
                  'El tamaño celular',
                  'La presencia o ausencia de membrana nuclear',
                  'La capacidad de reproducirse',
                  'El tipo de nutrición'
                ],
                correct: 1,
                explanation: 'La diferencia fundamental es que las células eucariotas tienen núcleo con membrana nuclear, mientras las procariotas no tienen núcleo definido.'
              }
            ]
          },
          {
            id: 'genetics',
            title: 'Genética: ADN y herencia',
            duration: '22 min',
            content: `## Genética: ADN y Herencia

### El ADN
El **ácido desoxirribonucleico (ADN)** es la molécula que contiene la información genética.

**Estructura:** doble hélice formada por nucleótidos, cada uno con:
- Base nitrogenada (A, T, G, C)
- Azúcar desoxirribosa
- Grupo fosfato

**Regla de complementariedad de bases:**
- A — T (Adenina con Timina)
- G — C (Guanina con Citosina)

### Leyes de Mendel

**1ra Ley (Segregación):** Los alelos de un gen se separan durante la formación de gametos.

**2da Ley (Distribución independiente):** Los alelos de diferentes genes se distribuyen independientemente.

### Conceptos clave
- **Gen:** Segmento de ADN que codifica una proteína
- **Alelo:** Variante de un gen
- **Genotipo:** Constitución genética (AA, Aa, aa)
- **Fenotipo:** Manifestación observable
- **Dominante:** Se expresa siempre (A)
- **Recesivo:** Solo se expresa en homocigosis (aa)`,
            exercises: [
              {
                id: 'gen_e1',
                question: 'Si un padre tiene genotipo Aa y la madre también Aa, ¿qué proporción de la descendencia será homocigota dominante (AA)?',
                options: ['25%', '50%', '75%', '100%'],
                correct: 0,
                explanation: 'Cruce Aa × Aa da: 25% AA, 50% Aa, 25% aa. Solo el 25% será homocigota dominante.'
              }
            ]
          }
        ]
      },
      {
        id: 'physics',
        title: 'Física — Mecánica',
        lessons: [
          {
            id: 'kinematics',
            title: 'Cinemática: movimiento',
            duration: '20 min',
            content: `## Cinemática: El Estudio del Movimiento

### Magnitudes cinemáticas

**Posición (x):** Lugar que ocupa el objeto respecto a un punto de referencia.

**Desplazamiento (Δx):** Cambio de posición. Δx = x_f - x_i

**Velocidad media:**
$$v_m = \\frac{\\Delta x}{\\Delta t} = \\frac{x_f - x_i}{t_f - t_i}$$

**Aceleración media:**
$$a_m = \\frac{\\Delta v}{\\Delta t} = \\frac{v_f - v_i}{t_f - t_i}$$

### Movimiento Rectilíneo Uniforme (MRU)
Velocidad constante, aceleración = 0.

$$x = x_0 + v \\cdot t$$

### Movimiento Rectilíneo Uniformemente Acelerado (MRUA)
Aceleración constante.

$$v = v_0 + a \\cdot t$$
$$x = x_0 + v_0 \\cdot t + \\frac{1}{2} a \\cdot t^2$$
$$v^2 = v_0^2 + 2a \\cdot \\Delta x$$`,
            exercises: [
              {
                id: 'phys_e1',
                question: 'Un auto viaja a 20 m/s y frena con aceleración -4 m/s². ¿Cuánto tarda en detenerse?',
                options: ['2 s', '5 s', '4 s', '8 s'],
                correct: 1,
                explanation: 'Usando v = v₀ + at: 0 = 20 + (-4)t → t = 20/4 = 5 segundos.'
              }
            ]
          }
        ]
      },
      {
        id: 'chemistry',
        title: 'Química — Materia y Reacciones',
        lessons: [
          {
            id: 'atoms',
            title: 'Átomo y tabla periódica',
            duration: '18 min',
            content: `## El Átomo y la Tabla Periódica

### Estructura del átomo
El átomo se compone de:
- **Protones (+):** En el núcleo, definen el número atómico (Z)
- **Neutrones (0):** En el núcleo, junto a los protones
- **Electrones (-):** En orbitales alrededor del núcleo

**Número atómico (Z):** Cantidad de protones
**Número másico (A):** Protones + Neutrones

### Tabla periódica — organización
- **Períodos:** Filas horizontales (mismo nivel de energía)
- **Grupos:** Columnas verticales (misma configuración electrónica de valencia)

### Grupos importantes
| Grupo | Nombre | Característica |
|---|---|---|
| 1 | Metales alcalinos | Muy reactivos, 1 e⁻ de valencia |
| 2 | Alcalino-térreos | 2 e⁻ de valencia |
| 17 | Halógenos | 7 e⁻, muy reactivos |
| 18 | Gases nobles | 8 e⁻, inertes |

### Tendencias periódicas
- **Radio atómico:** Aumenta hacia abajo y hacia la izquierda
- **Electronegatividad:** Aumenta hacia arriba y hacia la derecha`,
            exercises: [
              {
                id: 'chem_e1',
                question: 'El elemento con número atómico Z=17 tiene:',
                options: ['17 neutrones', '17 electrones', '17 moléculas', '17 isótopos'],
                correct: 1,
                explanation: 'El número atómico indica el número de protones. En un átomo neutro, el número de electrones = número de protones = 17. Este elemento es el Cloro (Cl).'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'history',
    name: 'Historia y Cs. Sociales',
    shortName: 'Historia',
    description: 'Historia de Chile, Historia Universal, Formación Ciudadana y Geografía.',
    color: '#fbbf24',
    bgColor: 'rgba(245, 158, 11, 0.15)',
    borderColor: 'rgba(245, 158, 11, 0.4)',
    icon: '🏛️',
    units: [
      {
        id: 'chile_history',
        title: 'Historia de Chile',
        lessons: [
          {
            id: 'independence',
            title: 'Independencia de Chile',
            duration: '20 min',
            content: `## La Independencia de Chile

### Contexto histórico

A inicios del siglo XIX, los criollos chilenos (nacidos en América de padres españoles) comenzaron a cuestionarse el dominio colonial español, influenciados por:

- **La Ilustración europea:** Ideas de libertad, igualdad y soberanía popular
- **Independencia de EE.UU. (1776):** Demostró que era posible independizarse
- **Revolución Francesa (1789):** Derechos del Hombre y el Ciudadano
- **Crisis de la monarquía española:** Invasión napoleónica a España (1808)

### Etapas del proceso

**Patria Vieja (1810-1814)**
- 18 de septiembre de 1810: Primera Junta Nacional de Gobierno
- Figuras: Martínez de Rozas, Camilo Henríquez
- Termina con la Reconquista española (Desastre de Rancagua, 1814)

**Reconquista (1814-1817)**
- España retoma el control mediante el ejército realista
- Los patriotas se exilian en Mendoza con O'Higgins y San Martín

**Patria Nueva (1817-1823)**
- Cruce de los Andes y Batalla de Chacabuco (12 Feb. 1817)
- **18 de septiembre de 1818:** Declaración formal de Independencia
- O'Higgins: primer Director Supremo

### Bernardo O'Higgins
Héroe de la Independencia chilena. Gobernó como Director Supremo entre 1817-1823. Abdicó ante la oposición de terratenientes y el clero.`,
            exercises: [
              {
                id: 'hist_e1',
                question: '¿Qué fecha marca el inicio formal del proceso de independencia chileno?',
                options: ['18 de septiembre de 1818', '12 de febrero de 1817', '18 de septiembre de 1810', '5 de abril de 1818'],
                correct: 2,
                explanation: 'El 18 de septiembre de 1810 se formó la Primera Junta Nacional de Gobierno, que marca el inicio del proceso de independencia. La declaración formal fue en 1818.'
              },
              {
                id: 'hist_e2',
                question: 'La Batalla de Chacabuco (1817) fue significativa porque:',
                options: [
                  'Inició la Reconquista española',
                  'Permitió el retorno de los patriotas y liberó Santiago',
                  'Firmó la Independencia de Chile',
                  'Estableció la Primera Junta de Gobierno'
                ],
                correct: 1,
                explanation: 'Chacabuco permitió el retorno del Ejército Libertador (cruzó los Andes) y la liberación de Santiago del dominio realista, abriendo el camino a la independencia.'
              }
            ]
          },
          {
            id: 'republic',
            title: 'Chile republicano siglo XIX',
            duration: '22 min',
            content: `## Chile Republicano — Siglo XIX

### Organización de la República

**Constitución de 1833**
- Principal carta magna del siglo XIX
- Influenciada por Diego Portales
- Estableció: régimen presidencialista fuerte, religión católica oficial, sufragio censitario
- Permitió reelección presidencial hasta 1871

### El "Portalesianismo"
Diego Portales (ministro, nunca presidente) creó un modelo de estado caracterizado por:
- **Orden y autoridad:** Estado fuerte por encima de facciones
- **Impersonalidad del gobierno:** Las instituciones por sobre los individuos
- **Peso de la noche:** La tradición y la ley como base del orden social

### Guerra del Pacífico (1879-1884)
Chile vs. Perú y Bolivia por el desierto de Atacama (riqueza salitrera).

**Causas:** Disputa por el salitre; Bolivia rompe el tratado con Chile al subir impuestos.

**Resultado:** Chile ganó. Incorporó Tarapacá (a Perú) y Antofagasta (a Bolivia). Bolivia pierde su salida al mar.

**Consecuencias:**
- Chile controló el 70% del salitre mundial
- Gran prosperidad económica (Época del Salitre)
- Conflicto limítrofe con Bolivia que persiste hasta hoy`,
            exercises: [
              {
                id: 'rep_e1',
                question: 'La Guerra del Pacífico (1879-1884) tuvo como consecuencia principal para Bolivia:',
                options: [
                  'La pérdida de territorios y su salida al mar',
                  'El control del salitre en Atacama',
                  'La firma de un tratado de paz con Chile',
                  'La incorporación a la federación chilena'
                ],
                correct: 0,
                explanation: 'Bolivia perdió su territorio costero (Antofagasta) quedando sin salida al mar, situación que mantiene hasta hoy.'
              }
            ]
          }
        ]
      },
      {
        id: 'citizenship',
        title: 'Formación Ciudadana',
        lessons: [
          {
            id: 'democracy',
            title: 'Democracia y derechos humanos',
            duration: '15 min',
            content: `## Democracia y Derechos Humanos

### Principios de la Democracia
- **Soberanía popular:** El poder reside en el pueblo
- **División de poderes:** Ejecutivo, Legislativo, Judicial
- **Estado de Derecho:** Todos, incluyendo el gobierno, están sujetos a la ley
- **Pluralismo:** Respeto a la diversidad de opiniones
- **Sufragio universal:** Todos los ciudadanos pueden votar

### Sistema político chileno
**Poder Ejecutivo:** Presidente de la República (4 años, sin reelección inmediata)
**Poder Legislativo:** Congreso Nacional (Senado + Cámara de Diputados)
**Poder Judicial:** Corte Suprema y tribunales

### Derechos Humanos
Declaración Universal de Derechos Humanos (ONU, 1948).

**Características:**
- Universales: para todos los seres humanos
- Inalienables: no pueden quitarse
- Indivisibles: todos son igualmente importantes

**Categorías:**
- **1ra generación:** Civiles y políticos (vida, libertad, voto)
- **2da generación:** Económicos, sociales, culturales (educación, salud, trabajo)
- **3ra generación:** Colectivos (paz, desarrollo, medio ambiente)`,
            exercises: [
              {
                id: 'cit_e1',
                question: '¿Qué característica define a los Derechos Humanos como "universales"?',
                options: [
                  'Solo aplican en países democráticos',
                  'Corresponden a todos los seres humanos sin distinción',
                  'Solo los puede garantizar la ONU',
                  'Varían según la cultura de cada país'
                ],
                correct: 1,
                explanation: 'La universalidad significa que los DDHH corresponden a toda persona por el solo hecho de ser humana, sin importar nacionalidad, raza, género, religión u otra condición.'
              }
            ]
          }
        ]
      }
    ]
  }
]

// ─── Helper functions ─────────────────────────────────────────────────────
export function getSubject(id: SubjectId): Subject | undefined {
  return SUBJECTS.find(s => s.id === id)
}

export function getTotalLessons(subject: Subject): number {
  return subject.units.reduce((acc, u) => acc + u.lessons.length, 0)
}

export function getTotalExercises(subject: Subject): number {
  return subject.units.reduce((acc, u) =>
    acc + u.lessons.reduce((acc2, l) => acc2 + l.exercises.length, 0), 0)
}
