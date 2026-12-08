contenidoEntrada = `
<section>
    <h2>Determinantes de Matrices II</h2>
    <p>En esta entrada calcularemos los determinantes de matrices cuadradas, una herramienta fundamental para entender si una matriz tiene inversa y para aplicar métodos de resolución de sistemas que veremos en las siguientes entradas.</p>

    <div class="links">
        <a href="#2x2">Determinante 2×2</a>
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
    <div class="scroll">
        <p>Si la matriz tiene elementos <strong>a, b, c, d</strong>:</p>
        <img class="centro" src="multimedia/matrices/M2-1.png">
    </div>
    <div class="scroll">
        <h4>Ejemplos del determinante 2×2</h4>
        <img class="centro" style="margin-bottom: 40px" src="multimedia/matrices/M2-2.png">
    </div>
    <div class="scroll">
        <img class="centro" style="margin-bottom: 40px" src="multimedia/matrices/M2-3.png">
    </div>
    <div class="scroll">    
        <img class="centro" style="margin-bottom: 40px" src="multimedia/matrices/M2-4.png">
        
        <p class="adv">¡Cuidado con los signos! En el segundo ejemplo, restar 15 es lo mismo que sumar -15.</p>
    </div>

    <div class="scroll">
        <h3 id="sarrus">Regla de Sarrus (matrices 3×3)</h3>
        <p>La regla de Sarrus sirve <strong>únicamente para matrices de 3×3</strong>. El procedimiento consiste en:</p>
        <ol>
            <li>Copiar las dos primeras filas debajo de la matriz.</li>
            <li>Sumar los productos de las tres diagonales que <strong>bajan hacia la derecha</strong>.</li>
            <li>Restar los productos de las tres diagonales que <strong>suben</strong>.</li>
        </ol>
    </div>
    <div class="scroll">
        <p>Para una matriz con elementos <strong>a, b, c, d, e, f, g, h, i</strong>:</p>
        <img class="centro" src="multimedia/matrices/M2-5.png">
    </div>

    <div class="scroll">
        <h4>Ejemplos con Sarrus</h4>
        <img class="centro" style="margin-bottom: 40px" src="multimedia/matrices/M2-6.png">
    </div>
    <div class="scroll">
        <img class="centro" src="multimedia/matrices/M2-7.png">
        <p class="adv">Error común: olvidar restar toda la suma de las diagonales que suben. Si esa suma es negativa, el signo cambia.</p>
    </div>

    <div class="scroll">
        <h3 id="cofactores">Método de cofactores</h3>
        <p>El método de cofactores funciona para matrices de <strong> cualquier tamaño</strong>. Consiste en elegir un renglón o columna, multiplicar cada elemento por su <strong>cofactor</strong> y sumar los resultados.</p>
    </div>

    <div class="scroll">
        <h4>Conceptos clave</h4>
        <table class="factorc">
            <tr><th>Concepto</th><th>Definición</th></tr>
            <tr><td><strong>Menor Mᵢⱼ</strong></td><td>El determinante que queda al tachar el renglón i y la columna j de la matriz.</td></tr>
            <tr><td><strong>Cofactor Cᵢⱼ</strong></td><td>El menor multiplicado por el signo que le corresponde en el tablero de signos.</td></tr>
            <tr><td><strong>Tablero de signos</strong></td><td>Alterna + y − comenzando con + en la esquina superior izquierda.</td></tr>
        </table>
        <p>La fórmula general es: <strong>det(A) = aᵢ₁Cᵢ₁ + aᵢ₂Cᵢ₂ + ... + aᵢₙCᵢₙ</strong></p>
        <p class="adv">Truco: <strong>elegir el renglón o columna con más ceros</strong>, porque cada cero evita calcular un cofactor.</p>
    </div>

    <div class="scroll">
        <h4>Ejemplos con cofactores</h4>
        <table class="factorc" style="padding-left: 25px; padding-right: 25px;">
            <tr><th>Ejemplo 1</th></tr>
            <tr>
                <td><strong>A = [ 2 -1  3]</strong><br>       [ 1  4 -2]<br>       [ 0  5  1]<br>(misma matriz del ejemplo 2 de Sarrus)</td>
            </tr>
            <tr>
                <td>
                    <img class="centro" style="max-width: 1000px" src="multimedia/matrices/M2-8.png">
                </td>
            </tr>
            <tr>
                <td><strong>C = [1  0  2  0]</strong><br>       [3  1  0  1]<br>       [0  2  1  0]<br>       [1  0  0  2]<br>(matriz 4×4)</td>
            </tr>
            <tr>
                <td>
                    <img class="centro" style="max-width: 1000px" src="multimedia/matrices/M2-9.png">
                </td>
            </tr>
        </table>
    </div>

    <div class="scroll">
        <h3 id="propiedades">Propiedades que ahorran trabajo</h3>
        <p>Los siguientes hechos permiten calcular determinantes sin hacer tantas operaciones:</p>
    </div>

    <div class="scroll">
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
    </div>

    <div class="scroll">
        <h4>Ejemplo: matriz triangular superior</h4>
        <p>La matriz <strong>A</strong> es triangular superior (todos los valores bajo la diagonal son ceros). No necesitamos aplicar Sarrus ni cofactores.</p>
        <img class="centro" src="multimedia/matrices/M2-10.png">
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

    <div class="scroll">
        <h4>Observaciones finales</h4>
        <p>Un determinante de cero indica que:</p>
        <ul>
            <li>La matriz no tiene inversa.</li>
            <li>Las filas/columnas son dependientes (una es combinación lineal de otras).</li>
            <li>El sistema de ecuaciones asociado puede no tener solución única.</li>
        </ul>
        <p>En la siguiente entrada veremos cómo resolver sistemas de ecuaciones usando <strong>Gauss-Jordan</strong> (<a href="entrada.html?id=07m3">Matrices III</a>).</p>
        <p>Volver a <a href="entrada.html?id=05m1">Matrices I</a> para repasar las operaciones básicas.</p>
    </div>
    <p style="margin-bottom: 120px"></p>

    <footer style="text-align: center; font-size: 25px; font-weight: bold;">
        <p>Siguiente entrada: <a href="entrada.html?id=07m3">Matrices III</a></p>
        <p>Autor: <strong>Wilberth Yussef Solís Cruz</strong></p>
    </footer>
</section>`;