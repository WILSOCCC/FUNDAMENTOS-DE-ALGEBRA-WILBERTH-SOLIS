contenidoEntrada = `
<section>
    <h2>Sistemas de Ecuaciones Lineales</h2>
    <p>En esta entrada resolveremos sistemas de ecuaciones lineales usando matrices. Desde ecuaciones con una incógnita hasta sistemas con cuatro o más incógnitas.</p>

    <div class="links">
        <a href="#matrizaaumentada">Matriz aumentada</a>
        <a href="#operaciones">Operaciones de renglón</a>
        <a href="#gauss">Método de Gauss</a>
        <a href="#gaussjordan">Método de Gauss-Jordan</a>
    </div>

    <h3 id="incognitas">De una incógnita a muchas</h3>
    <p>En la Unidad II resolvíamos ecuaciones con una sola incógnita, como <strong>3x + 5 = 20</strong>.</p>
    <p>Un <strong>sistema de ecuaciones lineales</strong> es un conjunto de varias ecuaciones que deben cumplirse <strong>al mismo tiempo</strong>. Son lineales porque cada incógnita aparece únicamente a la primera potencia: no hay <strong>x²</strong>, <strong>xy</strong> ni <strong>√x</strong>.</p>
    <p>En la vida real casi nunca hay una sola incógnita. Los precios de varios productos, las corrientes en un circuito o las coordenadas de un objeto en un videojuego se describen con varias ecuaciones a la vez. Todo esto se reduce a lo mismo: <strong>muchas ecuaciones, muchas incógnitas, y matrices para organizarlas</strong>.</p>

    <h3 id="tipossol">¿Cuántas soluciones puede tener?</h3>
    <p>Una ecuación con 3 incógnitas representa un plano en el espacio. La solución del sistema es el <strong>punto donde se cruzan todos los planos</strong>.</p>
    <div class="scroll">
        <table>
            <tr><th>Tipo de sistema</th><th>Cómo se reconoce</th><th>Resultado</th></tr>
            <tr>
                <td><strong>Compatible determinado</strong></td>
                <td>Matriz con determinante ≠ 0</td>
                <td><strong>Una solución</strong> (valores concretos)</td>
            </tr>
            <tr>
                <td><strong>Compatible indeterminado</strong></td>
                <td>0 = 0 (renglón de ceros)</td>
                <td><strong>Infinitas soluciones</strong></td>
            </tr>
            <tr>
                <td><strong>Incompatible</strong></td>
                <td>0 = número ≠ 0</td>
                <td><strong>No hay solución</strong></td>
            </tr>
        </table>
    </div>

    <h4>Ejemplo de comprobación</h4>
    <p>Sistema: <strong>x + y + z = 6</strong>, <strong>2x − y + z = 3</strong>, <strong>x + 2y − z = 2</strong></p>
    <p>Solución propuesta: <strong>x = 1</strong>, <strong>y = 2</strong>, <strong>z = 3</strong></p>
    <table class="factorc">
        <tr><th>Ecuación 1</th><th>Ecuación 2</th><th>Ecuación 3</th></tr>
        <tr>
            <td>1 + 2 + 3 = 6 ✓</td>
            <td>2(1) − 2 + 3 = 3 ✓</td>
            <td>1 + 2(2) − 3 = 2 ✓</td>
        </tr>
    </table>

    <h3 id="matrizaaumentada">Matriz de coeficientes y aumentada</h3>
    <p>Un sistema se escribe en forma matricial como <strong>AX = B</strong>, donde:</p>
    <ul>
        <li><strong>A</strong> = matriz de coeficientes</li>
        <li><strong>X</strong> = vector de incógnitas</li>
        <li><strong>B</strong> = vector de constantes</li>
    </ul>
    <p>Ejemplo: el sistema anterior se representa como:</p>
    <table class="factorc">
        <tr>
            <td>A = [ 1  1  1]</td>
            <td>X = [x]</td>
            <td>B = [6]</td>
        </tr>
        <tr>
            <td>    [ 2 -1  1]</td>
            <td>    [y]</td>
            <td>    [3]</td>
        </tr>
        <tr>
            <td>    [ 1  2 -1]</td>
            <td>    [z]</td>
            <td>    [2]</td>
        </tr>
    </table>
    <p>Al multiplicar A·X se recuperan las ecuaciones originales.</p>

    <h4>Matriz aumentada</h4>
    <p>La <strong>matriz aumentada</strong> pega B a la derecha de A, separada por una línea. Es la forma de trabajo que usamos.</p>
    <table class="factorc">
        <tr>
            <td> [ 1  1  1 | 6 ]</td>
        </tr>
        <tr>
            <td> [ 2 -1  1 | 3 ]</td>
        </tr>
        <tr>
            <td> [ 1  2 -1 | 2 ]</td>
        </tr>
    </table>

    <div class="scroll">
        <p><strong>Reglas para armarla sin errores</strong>:</p>
        <ol>
            <li>Ordenar las incógnitas <strong>igual</strong> en todas las ecuaciones (x, y, z).</li>
            <li>Si una incógnita falta, usar <strong>0</strong> como coeficiente.</li>
            <li>Si la incógnita aparece sola, su coeficiente es <strong>1</strong> (o −1 si tiene signo menos).</li>
            <li>Pasar todas las constantes al <strong>lado derecho</strong> del igual.</li>
        </ol>
    </div>

    <h3 id="operaciones">Operaciones elementales de renglón</h3>
    <p>Estas tres operaciones <strong>sí son permitidas</strong> y <strong>no cambian</strong> la solución del sistema.</p>

    <table class="factorc">
        <tr><th>Operación</th><th>Fórmula</th><th>Ejemplo</th></tr>
        <tr>
            <td><strong>Intercambiar</strong> renglones</td>
            <td>R₁ ↔ R₂</td>
            <td>Para poner un 1 arriba</td>
        </tr>
        <tr>
            <td><strong>Multiplicar</strong> por k ≠ 0</td>
            <td>R₁ → k·R₁</td>
            <td>Convertir 3 en 1: R₁ → (1/3)R₁</td>
        </tr>
        <tr>
            <td><strong>Sumar múltiplo</strong> a otro</td>
            <td>R₂ → R₂ − 2R₁</td>
            <td>Hacer un cero en posición (2,1)</td>
        </tr>
    </table>

    <p class="adv">Estas operaciones son lo mismo que sumar y restar ecuaciones, pero sin escribir x, y ni z.</p>

    <h3 id="gauss">Método de Gauss</h3>
    <p>Deja la matriz aumentada en <strong>forma escalonada</strong> (ceros debajo de la diagonal principal). Luego se usa <strong>sustitución hacia atrás</strong> para encontrar la solución.</p>
    <p>El procedimiento sigue este orden:</p>
    <ol>
        <li>Usar Renglón 1 para hacer ceros en columna 1.</li>
        <li>Usar Renglón 2 para hacer cero en columna 2.</li>
        <li>Continuar hasta que no queden ceros por hacer.</li>
        <li>Resolver de <strong>abajo hacia arriba</strong>.</li>
    </ol>

    <h4>Ejemplo 1: Solución única</h4>
    <p>Sistema:</p>
    <table class="factorc">
        <tr><td>R₁: x + y + z = 6</td></tr>
        <tr><td>R₂: 2x − y + z = 3</td></tr>
        <tr><td>R₃: x + 2y − z = 2</td></tr>
    </table>
    <p><strong>Paso 1:</strong> R₂ → R₂ − 2R₁</p>
    <table class="factorc">
        <tr><td>[ 1  1  1 | 6 ]</td></tr>
        <tr><td>[ 0 -3 -1 |-9 ]</td></tr>
        <tr><td>[ 1  2 -1 | 2 ]</td></tr>
    </table>
    <p><strong>Paso 2:</strong> R₃ → R₃ − R₁</p>
    <table class="factorc">
        <tr><td>[ 1  1  1 | 6 ]</td></tr>
        <tr><td>[ 0 -3 -1 |-9 ]</td></tr>
        <tr><td>[ 0  1 -2 |-4 ]</td></tr>
    </table>

    <div class="scroll">
        <p><strong>Paso 3:</strong> Usar R₂ para hacer cero en posición (3,2)</p>
        <p>R₃ → R₃ − (−1/3)R₂</p>
        <table class="factorc">
            <tr><td>[ 1  1   1 |  6 ]</td></tr>
            <tr><td>[ 0 -3  -1 | -9 ]</td></tr>
            <tr><td>[ 0  0  -7 |-21]</td></tr>
        </table>
        <p><strong>De arriba hacia abajo:</strong></p>
        <p><strong>de R₃:</strong> −7z = −21 → <strong>z = 3</strong></p>
        <p><strong>de R₂:</strong> −3y − 3 = −9 → −3y = −6 → <strong>y = 2</strong></p>
        <p><strong>de R₁:</strong> x + 2 + 3 = 6 → <strong>x = 1</strong></p>
        <p><strong>Solución: (x, y, z) = (1, 2, 3)</strong></p>
    </div>

    <h4>Ejemplo 2: Con pivotes fraccionarios</h4>
    <p>Sistema: <strong>2x + y − z = 8</strong>, <strong>−3x − y + 2z = −11</strong>, <strong>−2x + y + 2z = −3</strong></p>
    <table class="factorc">
        <tr><td>Paso a paso (resumido):</td></tr>
        <tr><td>R₃ → R₃ − R₁ → [0 0 −1 | −11]</td></tr>
        <tr><td>de donde z = −1</td></tr>
        <tr><td>Sustituyendo: y = 3, x = 2</td></tr>
    </table>
    <p><strong>Solución: (x, y, z) = (2, 3, −1)</strong></p>
    <p class="adv">Usar combinaciones como <strong>2R₂ + 3R₁</strong> evita fracciones.</p>

    <h4>Ejemplo 3: Sistema incompatible</h4>
    <p>Sistema: <strong>x + y + z = 2</strong>, <strong>x + 2y + 3z = 5</strong>, <strong>2x + 3y + 4z = 10</strong></p>
    <table class="factorc">
        <tr><td>Matriz aumentada escalonada:</td></tr>
        <tr><td>[ 1  1  1 | 2 ]</td></tr>
        <tr><td>[ 0  1  2 | 3 ]</td></tr>
        <tr><td>[ 0  0  0 | 3 ]</td></tr>
    </table>
    <p class="adv">El último renglón dice <strong>0 = 3</strong> → <strong>sistema incompatible</strong> → <strong>no hay solución</strong>.</p>
    <p>Si la constante fuera 7 en lugar de 10, el último renglón sería <strong>0 = 0</strong> y el sistema tendría <strong>infinitas soluciones</strong>.</p>

    <h3 id="gaussjordan">Método de Gauss-Jordan</h3>
    <p>Continúa el trabajo de Gauss: además de ceros <strong>abajo</strong>, hace ceros <strong>arriba</strong> y convierte cada pivote en <strong>1</strong>.</p>
    <p>Al terminar, la matriz izquierda es la <strong>identidad</strong> y la derecha contiene directamente la solución.</p>
    <p>Se le llama <strong>forma escalonada reducida</strong>.</p>

    <div class="scroll">
        <h4>Ejemplo 1: Misma solución que Gauss</h4>
        <p>Usando el sistema de Gauss (R₁, R₂, R₃):</p>
        <table class="factorc">
            <tr><td>Después de ceros abajo → hacemos ceros arriba</td></tr>
            <tr><td>R₂ → R₂ + 3R₃</td></tr>
            <tr><td>R₁ → R₁ − 4R₃</td></tr>
            <tr><td>Resultado: [1 0 0 | 1]</td></tr>
            <tr><td>            [0 1 0 | 2]</td></tr>
            <tr><td>            [0 0 1 | 3]</td></tr>
        </table>
        <p><strong>Solución directa: (x, y, z) = (1, 2, 3)</strong></p>
    </div>

    <h4>Ejemplo 2: División para pivotes</h4>
    <p>Sistema: <strong>x − y + 2z = 9</strong>, <strong>2x + y − z = 0</strong>, <strong>3x + 2y + z = 7</strong></p>
    <table class="factorc">
        <tr><td>Paso clave: Dividir R₁ entre 5 para usarlo como pivote en posición (2,1)</td></tr>
    </table>
    <table class="factorc">
        <tr><td>Forma final:</td><td>(x, y, z) = (2, −1, 3)</td></tr>
        <tr><td>[1 0 0 | 2]</td><td></td></tr>
        <tr><td>[0 1 0 | -1]</td><td></td></tr>
        <tr><td>[0 0 1 | 3]</td><td></td></tr>
    </table>

    <h4>Ejemplo 3: Sistema 4×4</h4>
    <p>Sistema con cuatro incógnitas (w, x, y, z) y cuatro ecuaciones:</p>
    <table class="factorc">
        <tr><td>w + x + y + z = 10</td></tr>
        <tr><td>2w + x + y + z = 15</td></tr>
        <tr><td>w + 2x + y + z = 20</td></tr>
        <tr><td>w + x + 2y + z = 25</td></tr>
    </table>
    <div class="scroll">
        <p>El procedimiento es el mismo, con una columna más. Se hace ceros en columna 1, luego 2, luego 3.</p>
        <table class="factorc">
            <tr><td>Forma final con identidad:</td><td>(w, x, y, z) = (1, 2, 3, 4)</td></tr>
            <tr><td>[1 0 0 0 | 1]</td><td></td></tr>
            <tr><td>[0 1 0 0 | 2]</td><td></td></tr>
            <tr><td>[0 0 1 0 | 3]</td><td></td></tr>
            <tr><td>[0 0 0 1 | 4]</td><td></td></tr>
        </table>
    </div>

    <h3 id="comparacion">Gauss vs Gauss-Jordan</h3>
    <div class="scroll">
        <table>
            <tr><th>Aspecto</th><th>Gauss</th><th>Gauss-Jordan</th></tr>
            <tr>
                <td><strong>Forma final</strong></td>
                <td>Escalonada (ceros abajo)</td>
                <td>Escalonada reducida (identidad)</td>
            </tr>
            <tr>
                <td><strong>Solución</strong></td>
                <td>Requiere sustitución hacia atrás</td>
                <td>Se lee directamente de la última columna</td>
            </tr>
            <tr>
                <td><strong>Operaciones</strong></td>
                <td>Menos operaciones</td>
                <td>Más operaciones</td>
            </tr>
            <tr>
                <td><strong>Uso</strong></td>
                <td>Calcular rápido a mano</td>
                <td>Programar y calcular inversas</td>
            </tr>
            <tr>
                <td><strong>Futuro</strong></td>
                <td>Semana 13</td>
                <td>Semana 14 (inversas)</td>
            </tr>
        </table>
    </div>

    <h3>Resumen del procedimiento</h3>
    <div class="scroll">
        <ol>
            <li><strong>Ordenar ecuaciones</strong> con mismas incógnitas en mismo orden.</li>
            <li><strong>Armar matriz aumentada</strong> [A | B].</li>
            <li><strong>Aplicar operaciones de renglón</strong>: intercambiar, multiplicar, sumar múltiplos.</li>
            <li><strong>Gauss</strong>: ceros abajo → sustitución hacia atrás.</li>
            <li><strong>Gauss-Jordan</strong>: ceros arriba y abajo → solución directa.</li>
            <li><strong>Verificar</strong> el último renglón antes de despejar.</li>
        </ol>
        <p><strong>Comprobar</strong> sustituyendo la solución en todas las ecuaciones originales.</p>
    </div>

    <div class="scroll">
        <h4>Consejo final</h4>
        <p>Antes de terminar, siempre revisa el <strong>último renglón</strong>:</p>
        <ul>
            <li><strong>0 = número</strong> → sistema <strong>incompatible</strong> (no hay solución).</li>
            <li><strong>0 = 0</strong> → sistema <strong>indeterminado</strong> (infinitas soluciones).</li>
            <li><strong>variable = número</strong> → sistema <strong>compatible determinado</strong>.</li>
        </ul>
    </div>

    <div class="scroll">
        <p>Volver a <a href="entrada.html?id=05m1">Matrices I</a> para repasar las operaciones básicas.</p>
        <p>Ver <a href="entrada.html?id=06m2">Matrices II</a> para los determinantes.</p>
        <p>Para matrices cuadradas con determinante ≠ 0, la inversa se calcula usando Gauss-Jordan.</p>
    </div>
    <p style="margin-bottom: 120px"></p>

    <footer style="text-align: center; font-size: 25px; font-weight: bold;">
        <p>Siguiente entrada: <a href="entrada.html?id=07m3">Matrices III</a></p>
        <p>Autor: <strong>Wilberth Yussef Solís Cruz</strong></p>
    </footer>
</section>`;