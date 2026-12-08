contenidoEntrada = `
<section>
    <h2>Matrices inversa, Cramer y Ecuaciones Cuadráticas</h2>
    <p>En esta entrada resolveremos sistemas usando la matriz inversa y la regla de Cramer, y también veremos ecuaciones cuadráticas que van más allá que las ecuaciones lineales comúnes.</p>

    <div class="links">
        <a href="#inversa">Matriz inversa</a>
        <a href="#cramer">Regla de Cramer</a>
        <a href="#cuadratica">Ecuaciones cuadráticas</a>
    </div>

    <h3 id="inversa">Método de la matriz inversa</h3>
    <p>Si un sistema se escribe como <strong>AX = B</strong>, podemos despejar <strong>X</strong> multiplicando ambos lados por la inversa de <strong>A</strong>, por la izquierda. El resultado es <strong>X = A⁻¹B</strong>.</p>
    <p>El procedimiento tiene tres pasos:</p>
    <ol>
        <li>Escribir <strong>A</strong>, <strong>X</strong> y <strong>B</strong>.</li>
        <li>Calcular <strong>A⁻¹</strong>: con la fórmula de 2×2 o con Gauss-Jordan si es 3×3.</li>
        <li>Multiplicar <strong>A⁻¹</strong> por <strong>B</strong>.</li>
    </ol>
    <p class="adv">Importante: el orden importa. <strong>A⁻¹B ≠ BA⁻¹</strong>, porque en matrices el orden altera el producto.</p>

    <h4>Ejemplos con la matriz inversa</h4>

    <h5>Ejemplo 1: Sistema 2×2</h5>
    <div class="scroll">
        <p>Sistema:</p>
        <img class="centro" src="multimedia/matrices/M3-14.png">
    </div>
    <div class="scroll">
        <p>La matriz de coeficientes es:</p>
        <img class="centro" src="multimedia/matrices/M3-15.png">
    </div>
    <div class="scroll">
        <p>Y su inversa es:</p>
        <img class="centro" src="multimedia/matrices/M4-1.png">
    </div>
    <div class="scroll">
        <p>Vector de constantes:</p>
        <img class="centro" src="multimedia/matrices/M4-3.png">
    </div>
    <div class="scroll">
        <p>Multiplicación:</p>
        <img class="centro" src="multimedia/matrices/M4-2.png">
        <p><strong>Solución: (x, y) = (1, 2)</strong></p>
        <p>Comprobación: 3(1) + 5(2) = 13 ✓, 1 + 2(2) = 5 ✓</p>
    </div>

    <div class="scroll">
        <h3 id="cramer">Regla de Cramer</h3>
        <p>La regla de Cramer expresa cada incógnita como un <strong>cociente de determinantes</strong>:</p>
        <img class="centro" src="multimedia/matrices/CRA.png">
    </div>
    <div class="scroll">
        <p>Donde <strong>Dx</strong>, <strong>Dy</strong> son la matriz <strong>D</strong> con la columna respectiva reemplazada por <strong>B</strong>.</p>
        <p class="adv">Solo funciona si <strong>det(A) ≠ 0</strong>, porque no se puede dividir entre cero.</p>
        <h4>Ejemplos con Cramer</h4>

        <h5>Ejemplo 1: Sistema 2×2</h5>
    </div>
    <div class="scroll">
        <p>Sistema: </p>
        <img class="centro" src="multimedia/matrices/M4-4.png">
    </div>
    <div class="scroll">
        <p>Matriz de coeficientes:</p>
        <img class="centro" src="multimedia/matrices/M4-5.png">
    </div>
    <div class="scroll">
        <p>Para <strong>x</strong>, reemplazamos columna 1 por <strong>B</strong>:</p>
        <img class="centro" src="multimedia/matrices/M4-6.png">
    </div>
    <div class="scroll">
        <p>Para <strong>y</strong>, reemplazamos columna 2: <strong>B</strong></p>
        <img class="centro" src="multimedia/matrices/M4-7.png">
        <p><strong>Solución: (x, y) = (3, 2)</strong></p>
        <p>Comprobación: 2(3) + 2 = 8 ✓, 3 − 2(2) = −1 ✓</p>
    </div>

    <div class="scroll">
        <h5>Ejemplo 2: Sistema 3×3 con det positivo</h5>
        <p>Sistema del Ejemplo 1 de Matrices III: <strong>x + y + z = 6</strong>, <strong>2x − y + z = 3</strong>, <strong>x + 2y − z = 2</strong></p>
        <img class="centro" src="multimedia/matrices/M4-8.png">
        <p>Como vimos, <strong>det(A) = 7</strong>.</p>
        <p><strong>Columnas reemplazadas:</strong></p>
    </div>
    <div class="scroll">
        <img class="centro" src="multimedia/matrices/m4-9.png">
        <img class="centro" src="multimedia/matrices/M4-10.png">
        <img class="centro" src="multimedia/matrices/M4-11.png">
    </div>
    <div class="scroll">
        <p>Sus determinantes (calculados con Sarrus): det(Ax) = 7, det(Ay) = 14, det(Az) = 21</p>
        <p><strong>x = 7/7 = 1</strong>, <strong>y = 14/7 = 2</strong>, <strong>z = 21/7 = 3</strong></p>
        <p><strong>Solución: (x, y, z) = (1, 2, 3)</strong></p>
    </div>

    <div class="scroll">
        <h3 id="comparacion">¿Qué método usar?</h3>
        <table>
            <tr><th>Método</th><th>Ventaja</th><th>Desventaja</th><th>Usar cuando...</th></tr>
            <tr>
                <td><strong>Gauss</strong></td>
                <td>Pocas operaciones</td>
                <td>Requiere sustitución hacia atrás</td>
                <td>Resolver a mano rápido</td>
            </tr>
            <tr>
                <td><strong>Gauss-Jordan</strong></td>
                <td>Solución directa, buen para programar</td>
                <td>Más operaciones</td>
                <td>Calcular inversas o automatizar</td>
            </tr>
            <tr>
                <td><strong>Matriz inversa</strong></td>
                <td>Una vez calculada <strong>A⁻¹</strong>, resolver para cualquier <strong>B</strong> es rápido</td>
                <td>Calcular <strong>A⁻¹</strong> cuesta trabajo</td>
                <td>Mismo <strong>A</strong>, múltiples <strong>B</strong> (ej: computadoras)</td>
            </tr>
            <tr>
                <td><strong>Cramer</strong></td>
                <td>Calcular una sola incógnita</td>
                <td>Muchos determinantes</td>
                <td>Sistema 2×2 o solo quiero una variable</td>
            </tr>
        </table>
        <p class="adv">Importante: si <strong>det(A) = 0</strong>, ni la inversa ni Cramer sirven. Vuelve a Gauss para ver si hay infinitas o ninguna solución.</p>
    </div>

    <div class="scroll">
        <h3 id="cuadratica">Ecuaciones cuadráticas</h3>
        <p>Una <strong>ecuación cuadrática</strong> (o de segundo grado) tiene la forma <strong>ax² + bx + c = 0</strong> (con <strong>a ≠ 0</strong>). Puede tener dos soluciones reales, una sola o ninguna real.</p>
        <p>Ya no es un sistema lineal porque aparece <strong>x²</strong>, pero se resuelve con los métodos de la Unidad II.</p>

        <h4>Los tres métodos para resolver</h4>

        <h5>1. Despeje directo</h5>
    </div>
    <div class="scroll">
        <p>Sirve cuando <strong>b = 0</strong>. Se despeja <strong>x²</strong> y se saca raíz cuadrada.</p>
        <p class="adv">Recordar el signo <strong>±</strong>, porque dos números opuestos elevados al cuadrado dan el mismo resultado.</p>
        <table class="factorc">
            <tr><th>Ejemplo 1</th><th>Ejemplo 2</th><th>Ejemplo 3</th></tr>
            <tr>
                <td><strong>x² − 49 = 0</strong><br>x² = 49<br>x = ±7<br><strong>Soluciones: x = 7, x = −7</strong></td>
                <td><strong>3x² − 75 = 0</strong><br>x² = 25<br>x = ±5<br><strong>Soluciones: x = 5, x = −5</strong></td>
                <td><strong>2x² + 18 = 0</strong><br>x² = −9<br><strong>Sin solución real</strong><br>Soluciones complejas: x = ±3i</td>
            </tr>
        </table>
    </div>

    <div class="scroll">
        <h5>2. Factorización</h5>
        <p>Si el producto de dos factores es cero, <strong>al menos uno debe valer cero</strong>. Se factoriza, se iguala cada factor a cero y se despeja.</p>

        <table class="factorc">
            <tr><th>Ejemplo 1</th><th>Ejemplo 2</th><th>Ejemplo 3</th></tr>
            <tr>
                <td><strong>2x² + 6x = 0</strong><br>Factor común: 2x(x + 3) = 0<br>x = 0 o x = −3</td>
                <td><strong>x² − 5x − 14 = 0</strong><br>Buscar dos números que multiplican a −14 y suman a −5:<br>son −7 y +2<br>(x − 7)(x + 2) = 0<br>x = 7 o x = −2</td>
                <td><strong>x² − 6x + 9 = 0</strong><br>Trinomio cuadrado perfecto: (x − 3)² = 0<br><strong>x = 3</strong> (solución repetida)</td>
            </tr>
        </table>
    </div>

    <div class="scroll">
        <h5>3. Fórmula general</h5>
        <p>La <strong>fórmula general</strong> siempre funciona. Se identifican <strong>a</strong>, <strong>b</strong> y <strong>c</strong> (incluido su signo), y se sustituyen en:</p>
        <img class="centro" style="height: 300px; width: 400px;" src="multimedia/matrices/FORM.png">
    </div>
    <div class="scroll">
        <p>Donde <strong>D = b² − 4ac</strong> es el <strong>determinante</strong> o <strong>discriminante</strong>.</p>
        <p>El discriminante indica qué esperar:</p>
        <table class="factorc">
            <tr><th>Valor de D</th><th>Resultado</th></tr>
            <tr><td>D > 0</td><td>Dos soluciones reales distintas</td></tr>
            <tr><td>D = 0</td><td>Una solución real (repetida)</td></tr>
            <tr><td>D < 0</td><td>Dos soluciones complejas conjugadas</td></tr>
        </table>
    </div>

    <div class="scroll">
        <h5>Ejemplo 1: D > 0 (dos soluciones reales)</h5>
        <p>2x² − 7x + 3 = 0</p>
        <p>a = 2, b = −7, c = 3</p>
        <p>D = (−7)² − 4(2)(3) = 49 − 24 = 25</p>
        <p>x = (7 ± √25) / (2·2) = (7 ± 5) / 8</p>
        <p>x = (7 + 5)/8 = 12/8 = <strong>3/2</strong></p>
        <p>x = (7 − 5)/8 = 2/8 = <strong>1/2</strong></p>
        <p><strong>Soluciones: x = 3/2 o x = 1/2</strong></p>
    </div>
    <div class="scroll">
        <h5>Ejemplo 2: D = 0 (una solución)</h5>
        <p>x² − 6x + 9 = 0</p>
        <p>D = 36 − 36 = 0</p>
        <p>x = 6 / 4 = <strong>3/2</strong></p>
        <p><strong>Solución: x = 3</strong></p>
    </div>
    <div class="scroll">
        <h5>Ejemplo 3: D < 0 (soluciones complejas)</h5>
        <p>x² + 2x + 5 = 0</p>
        <p>D = 4 − 20 = −16</p>
        <p>x = (−2 ± √(−16)) / 4 = (−2 ± 4i) / 4</p>
        <p>x = −2/4 + i = <strong>−1/2 + i</strong></p>
        <p>x = −2/4 − i = <strong>−1/2 − i</strong></p>
        <p><strong>Soluciones: x = −1/2 ± i</strong></p>
        <p class="adv">Error común: mal sustituir los signos. Con <strong>b = −7</strong>, la fórmula usa <strong>−b = +7</strong> y <strong>b² = (−7)² = 49</strong>.</p>
    </div>

    <div class="scroll">
        <h3 id="resumen">Resumen del tema</h3>
        <table>
            <tr><th>Problema</th><th>Método(s)</th><th>Condición</th></tr>
            <tr>
                <td>Sistema lineal</td>
                <td>Matriz inversa, Cramer</td>
                <td>det(A) ≠ 0</td>
            </tr>
            <tr>
                <td>Sistema lineal (sin condición)</td>
                <td>Gauss, Gauss-Jordan</td>
                <td>—</td>
            </tr>
            <tr>
                <td>Ecuación cuadrática</td>
                <td>Despeje directo (b=0), factorización, fórmula general</td>
                <td>—</td>
            </tr>
        </table>
    </div>

    <div class="scroll">
        <p>En Matrices I vimos operaciones básicas, en Matrices II los determinantes, y en Matrices III los métodos de Gauss y Gauss-Jordan. Ahora completamos el círculo con la inversa y Cramer.</p>
        <p>En el graficador de matrices, veremos cómo aplicar matrices a transformaciones de imágenes.</p>
    </div>
    <p style="margin-bottom: 120px"></p>

    <footer style="text-align: center; font-size: 25px; font-weight: bold;">
        <p>Tema de matrices completado.</p>
        <p>Autor: <strong>Wilberth Yussef Solís Cruz</strong></p>
    </footer>
</section>`;