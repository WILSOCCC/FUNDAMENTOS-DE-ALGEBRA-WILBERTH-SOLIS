contenidoEntrada = `
<section>
    <h2>Determinantes de Matrices II</h2>
    <p>En esta entrada calcularemos los determinantes de matrices cuadradas, una herramienta fundamental para entender si una matriz tiene inversa y para aplicar métodos de resolución de sistemas.</p>

    <div class="links">
        <a href="#2x2">Determinante 2×2</a>
        <a href="#geometrica">Interpretación geométrica</a>
        <a href="#sarrus">Regla de Sarrus</a>
        <a href="#cofactores">Método de cofactores</a>
        <a href="#propiedades">Propiedades</a>
    </div>

    <h3 id="quefes">¿Qué es un determinante?</h3>
    <p>El <strong>determinante</strong> es un solo número que se calcula a partir de una matriz cuadrada. Se escribe <strong>det(A)</strong> o, con barras verticales, <strong>|A|</strong>.</p>
    <p class="adv">Importante: Las barras verticales NO significan valor absoluto aquí. Un determinante puede ser negativo, y las barras solo indican que se está calculando el determinante de la matriz.</p>
    <p>El determinante solo existe para matrices cuadradas: 2×2, 3×3, 4×4 o de cualquier otro tamaño cuadrado. Su utilidad principal es <strong>indicar si la matriz tiene inversa</strong>: si el determinante es cero, la matriz no la tiene.</p>

    <h3 id="2x2">Determinante de una matriz 2×2</h3>
    <p>Para una matriz de 2×2 el cálculo es sencillo: se multiplica la <strong>diagonal principal</strong> (de la esquina superior izquierda a la inferior derecha) y se le resta el <strong>producto de la diagonal secundaria</strong>.</p>
    <p>Si la matriz tiene elementos <strong>a, b, c, d</strong>:</p>
    <table class="factorc">
        <tr><td>| a  b |</td><td>det = a·d − b·c</td></tr>
        <tr><td>| c  d |</td><td></td></tr>
    </table>

    <h4>Ejemplos del determinante 2×2</h4>
    <table class="factorc">
        <tr><th>Ejemplo</th><th>Cálculo</th><th>Resultado</th></tr>
        <tr>
            <td><strong>A = [3  2]</strong><br>         [1  4]</td>
            <td>(3)(4) − (2)(1)</td>
            <td>12 − 2 = <strong>10</strong> (positivo)</td>
        </tr>
        <tr>
            <td><strong>B = [-2  5 ]</strong><br>         [ 3 -1 ]</td>
            <td>(-2)(-1) − (5)(3)</td>
            <td>2 − 15 = <strong>-13</strong> (negativo)</td>
        </tr>
        <tr>
            <td><strong>C = [6  4]</strong><br>         [3  2]</td>
            <td>(6)(2) − (4)(3)</td>
            <td>12 − 12 = <strong>0</strong> (sin inversa)</td>
        </tr>
    </table>
    <p class="adv">¡Cuidado con los signos! En el segundo ejemplo, restar 15 es lo mismo que sumar -15.</p>

    <h3 id="geometrica">Interpretación geométrica del determinante</h3>
    <p>La parte más interesante del tema es la interpretación geométrica. Cuando una matriz se aplica a una figura, el <strong>área de la figura se multiplica por el determinante</strong>.</p>
    <p>Ejemplo: Una figura cuadrada de área 1 se transforma con la matriz <strong>[2 0]</strong> en un rectángulo de área 6, porque el determinante es 2×3 = 6.</p>
    <table class="factorc">
        <tr><td>[2  0]</td><td>det = 2 × 3 = 6</td></tr>
        <tr><td>[0  3]</td><td></td></tr>
    </table>

    <div class="scroll">
        <p>¿Qué significa el valor del determinante?</p>
        <ul>
            <li><strong>det > 1</strong>: La figura <strong>cambia de tamaño</strong> (crece).</li>
            <li><strong>0 < det < 1</strong>: La figura se <strong>encoge</strong>.</li>
            <li><strong>det < 0</strong>: La figura se <strong>voltea</strong> como en un espejo.</li>
            <li><strong>det = 0</strong>: La figura se <strong>aplasta</strong> en una línea o punto, y se pierde información.</li>
        </ul>
        <p>Por eso una matriz con determinante cero no tiene inversa: lo que quedó aplastado ya no puede recuperarse en su forma original.</p>
    </div>

    <h3 id="sarrus">Regla de Sarrus (matrices 3×3)</h3>
    <p>La regla de Sarrus sirve <strong>únicamente para matrices de 3×3</strong>. El procedimiento consiste en:</p>
    <ol>
        <li>Copiar las dos primeras filas debajo de la matriz.</li>
        <li>Sumar los productos de las tres diagonales que <strong>bajan hacia la derecha</strong>.</li>
        <li>Restar los productos de las tres diagonales que <strong>suben</strong>.</li>
    </ol>
    <p>Para una matriz con elementos <strong>a, b, c, d, e, f, g, h, i</strong>:</p>
    <table class="factorc">
        <tr>
            <td>| a  b  c |</td>
            <td>det = (aei + dhc + gbf) − (gec + ahf + dbi)</td>
        </tr>
        <tr>
            <td>| d  e  f |</td>
            <td></td>
        </tr>
        <tr>
            <td>| g  h  i |</td>
            <td></td>
        </tr>
    </table>

    <h4>Ejemplos con Sarrus</h4>
    <table class="factorc" style="padding-left: 25px; padding-right: 25px;">
        <tr><th>Ejemplo 1</th><th>Ejemplo 2</th><th>Ejemplo 3</th></tr>
        <tr>
            <td><strong>M = [1  2  3]</strong><br>       [0  1  4]<br>       [5  6  0]</td>
            <td><strong>M = [ 2 -1  3]</strong><br>       [ 1  4 -2]<br>       [ 0  5  1]</td>
            <td><strong>M = [1  2  3]</strong><br>       [4  5  6]<br>       [7  8  9]</td>
        </tr>
        <tr>
            <td>Diagonales bajan: 0 + 0 + 40 = 40<br>Diagonales suben: 15 + 24 + 0 = 39<br><strong>det = 40 − 39 = 1</strong></td>
            <td>Diagonales bajan: 8 + 15 + 0 = 23<br>Diagonales suben: 0 − 20 − 1 = −21<br><strong>det = 23 − (−21) = 44</strong></td>
            <td>Diagonales bajan: 225<br>Diagonales suben: 225<br><strong>det = 225 − 225 = 0</strong></td>
        </tr>
    </table>
    <p class="adv">Error común: olvidar restar toda la suma de las diagonales que suben. Si esa suma es negativa, el signo cambia.</p>

    <h3 id="cofactores">Método de cofactores</h3>
    <p>El método de cofactores funciona para matrices de <strong> cualquier tamaño</strong>. Consiste en elegir un renglón o columna, multiplicar cada elemento por su <strong>cofactor</strong> y sumar los resultados.</p>

    <h4>Conceptos clave</h4>
    <table class="factorc">
        <tr><th>Concepto</th><th>Definición</th></tr>
        <tr><td><strong>Menor Mᵢⱼ</strong></td><td>El determinante que queda al tachar el renglón i y la columna j de la matriz.</td></tr>
        <tr><td><strong>Cofactor Cᵢⱼ</strong></td><td>El menor multiplicado por el signo que le corresponde en el tablero de signos.</td></tr>
        <tr><td><strong>Tablero de signos</strong></td><td>Alterna + y − comenzando con + en la esquina superior izquierda.</td></tr>
    </table>
    <p>La fórmula general es: <strong>det(A) = aᵢ₁Cᵢ₁ + aᵢ₂Cᵢ₂ + ... + aᵢₙCᵢₙ</strong></p>
    <p class="adv">Truco: <strong>elegir el renglón o columna con más ceros</strong>, porque cada cero evita calcular un cofactor.</p>

    <h4>Ejemplos con cofactores</h4>
    <table class="factorc" style="padding-left: 25px; padding-right: 25px;">
        <tr><th>Ejemplo 1</th><th>Ejemplo 2</th><th>Ejemplo 3</th></tr>
        <tr>
            <td><strong>A = [ 2 -1  3]</strong><br>       [ 1  4 -2]<br>       [ 0  5  1]<br>(misma matriz del ejemplo 2 de Sarrus)</td>
            <td><strong>B = [3  0  2]</strong><br>       [2  0 -2]<br>       [0  1  1]<br>(columna 2 tiene dos ceros)</td>
            <td><strong>C = [1  0  2  0]</strong><br>       [3  1  0  1]<br>       [0  2  1  0]<br>       [1  0  0  2]<br>(matriz 4×4)</td>
        </tr>
        <tr>
            <td>
                <p>Usar primera columna (tiene un cero):</p>
                <p>a₁₁ = 2, signo +: |4 -2| = 4(1) − (-2)(5) = 4 + 10 = 14 → 2(14) = 28</p>
                <p>a₂₁ = 1, signo -: |-1  3| = (-1)(1) − (3)(5) = -1 - 15 = -16 → -1(-16) = 16</p>
                <p>a₃₁ = 0 → no se calcula<br><strong>det = 28 + 16 = 44</strong></p>
            </td>
            <td>
                <p>Usar columna 2 (tiene dos ceros):</p>
                <p>a₃₂ = 1, signo -: |3  2|</p>
                <p>                  |2 -2| = 3(-2) − (2)(2) = -6 - 4 = -10</p>
                <p>cofactor = -(-10) = 10<br><strong>det = (1)(10) = 10</strong></p>
            </td>
            <td>
                <p>Usar renglón 1 (tiene dos ceros):</p>
                <p>C₁₁: |1  0  1| = 2 (se calcula con Sarrus)</p>
                <p>      |2  1  0|</p>
                <p>      |0  0  2|</p>
                <p>C₁₃: |3  1  1| = 10 (se calcula con Sarrus)</p>
                <p>      |0  2  0|</p>
                <p>      |1  0  2|</p>
                <p><strong>det = (1)(2) + (2)(10) = 22</strong></p>
            </td>
        </tr>
    </table>

    <h3 id="propiedades">Propiedades que ahorran trabajo</h3>
    <p>Los siguientes hechos permiten calcular determinantes sin hacer tantas operaciones:</p>

    <table class="factorc" style="padding-left: 25px; padding-right: 25px;">
        <tr><th>Propiedad</th><th>Ejemplo</th></tr>
        <tr>
            <td>Si tiene renglón o columna de ceros, det = 0</td>
            <td>|0  0| = 0</td>
        </tr>
        <tr>
            <td>Si dos renglones/columnas son iguales o proporcionales, det = 0</td>
            <td>|1  2| = 0 (R₂ = 2·R₁)</td>
        </tr>
        <tr>
            <td>Matriz triangular/diagonal: det = producto de diagonal principal</td>
            <td>|2  5 -1| = 2×3×6 = 36</td>
        </tr>
        <tr>
            <td>Intercambiar dos renglones cambia el signo del determinante</td>
            <td>det intercambiando = -det original</td>
        </tr>
        <tr>
            <td>Multiplicar un renglón por k: det se multiplica por k</td>
            <td>det(k·R) = k·det(A)</td>
        </tr>
        <tr>
            <td>Transponer la matriz: det no cambia</td>
            <td>det(Aᵀ) = det(A)</td>
        </tr>
        <tr>
            <td>det(A·B) = det(A)·det(B)</td>
            <td>Para matrices compatibles</td>
        </tr>
    </table>

    <div class="scroll">
        <h4>Ejemplo: matriz triangular superior</h4>
        <p>La matriz <strong>A = [2  5 -1]</strong> es triangular superior (todos los valores bajo la diagonal son ceros). No necesitamos aplicar Sarrus ni cofactores.</p>
        <table class="factorc">
            <tr><td>| 0  3  4 |</td><td>| 0  0  6 |</td></tr>
        </table>
        <p><strong>det(A) = (2)(3)(6) = 36</strong></p>
        <p>Sin necesidad de calcular diagonales ni cofactores.</p>
    </div>

    <div class="scroll">
        <h4>Resumen de métodos</h4>
        <table>
            <tr><th>Método</th><th>Aplica para</th><th>Ventaja</th></tr>
            <tr><td>Fórmula directa</td><td>2×2</td><td>Rápido: ad − bc</td></tr>
            <tr><td>Regla de Sarrus</td><td>3×3</td><td>Mecánico, sin signos complicados</td></tr>
            <tr><td>Método de cofactores</td><td>Cualquier tamaño</td><td>Flexible, elige renglón con ceros</td></tr>
        </table>
    </div>

    <h4>Observaciones finales</h4>
    <p>Un determinante de cero indica que:</p>
    <ul>
        <li>La matriz no tiene inversa.</li>
        <li>Las filas/columnas son dependientes (una es combinación lineal de otras).</li>
        <li>El sistema de ecuaciones asociado puede no tener solución única.</li>
    </ul>

    <div class="scroll">
        <p>En la siguiente entrada veremos cómo resolver sistemas de ecuaciones usando <strong>Gauss-Jordan</strong> (<a href="entrada.html?id=07m3">Matrices III</a>).</p>
        <p>Volver a <a href="entrada.html?id=05m1">Matrices I</a> para repasar las operaciones básicas.</p>
    </div>
    <p style="margin-bottom: 120px"></p>

    <footer style="text-align: center; font-size: 25px; font-weight: bold;">
        <p>Siguiente entrada: <a href="entrada.html?id=07m3">Matrices III</a></p>
        <p>Autor: <strong>Wilberth Yussef Solís Cruz</strong></p>
    </footer>
</section>`;