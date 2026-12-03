contenidoEntrada = `
<section>
    <h2>Matrices I</h2>
    <p>Una matriz es una tabla ordenada de números, como una hoja de cálculo. En esta entrada veremos qué son, cómo se clasifican y cómo operarlas.</p>

    <div class="links">
        <a href="#definicion">Definición</a>
        <a href="#tipos">Tipos de matrices</a>
        <a href="#operaciones">Operaciones</a>
        <a href="#ejemplos">Ejemplos</a>
    </div>

    <h3 id="definicion">Definición de una matriz</h3>
    <p>Una matriz de orden <strong>m × n</strong> tiene <strong>m</strong> renglones y <strong>n</strong> columnas. Cada número se llama <strong>elemento</strong> y se identifica con dos subíndices: <strong>aᵢⱼ</strong>, donde <em>i</em> indica el renglón y <em>j</em> la columna.</p>
    <p>Ejemplo: la matriz <strong>A</strong> de orden 2 × 3 es</p>
    <table class="factorc">
        <tr><td>a₁₁</td><td>a₁₂</td><td>a₁₃</td></tr>
        <tr><td>a₂₁</td><td>a₂₂</td><td>a₂₃</td></tr>
    </table>

    <div class="scroll">
        <p>Imaginemos que una imagen digital es una matriz: cada número representa la intensidad de un <strong>pixel</strong>. Por ejemplo, <strong>0</strong> representa negro y <strong>255</strong> blanco. Una imagen en blanco y negro se puede ver como una matriz de valores entre 0 y 255.</p>
    </div>

    <h3 id="tipos">Tipos de matrices</h3>

    <h4>Matriz fila</h4>
    <p> tiene solo un renglón: 1 × n. Ejemplo: <strong>A = [1  2  3]</strong></p>

    <h4>Matriz columna</h4>
    <p> tiene solo una columna: m × 1. Ejemplo: <strong>B = [1; 2; 3]</strong></p>

    <h4>Matriz cuadrada</h4>
    <p>Tiene el mismo número de renglones que de columnas: m = n. Ejemplo: <strong>C = [1 2; 3 4]</strong></p>

    <h4>Matriz nula</h4>
    <p>Todos sus elementos son cero. Ejemplo: <strong>0 = [0 0; 0 0]</strong></p>

    <h4>Matriz diagonal</h4>
    <p>Solo tienen elementos no nulos en la diagonal principal (de la esquina superior izquierda a la inferior derecha). Ejemplo: <strong>D = [2 0; 0 5]</strong></p>

    <h4>Matriz escalar</h4>
    <p>Es una diagonal donde todos los elementos de la diagonal son iguales. Ejemplo: <strong>kI = [3 0; 0 3]</strong></p>

    <h4>Matriz identidad</h4>
    <p>Es una matriz escalar con 1s en la diagonal. Se denota con <strong>I</strong>. Ejemplo: <strong>I = [1 0; 0 1]</strong></p>
    <p class="adv">La matriz identidad funciona como el número 1: <strong>A · I = A</strong></p>

    <div class="scroll">
        <table>
            <tr><th>Tipo</th><th>Característica</th><th>Ejemplo</th></tr>
            <tr><td>Fila</td><td>1 × n</td><td>[1 2 3]</td></tr>
            <tr><td>Columna</td><td>m × 1</td><td>[1; 2; 3]</td></tr>
            <tr><td>Cuadrada</td><td>m = n</td><td>[1 2; 3 4]</td></tr>
            <tr><td>Nula</td><td>Todos son 0</td><td>[0 0; 0 0]</td></tr>
            <tr><td>Identidad</td><td>Diagonales 1</td><td>[1 0; 0 1]</td></tr>
        </table>
    </div>

    <h3 id="operaciones">Operaciones básicas</h3>

    <h4>Suma y resta de matrices</h4>
    <p>Para sumar o restar matrices, <strong>deben tener el mismo orden</strong>. Se realiza elemento con elemento.</p>
    <table class="factorc">
        <tr><th>Suma: A + B</th><th>Ejemplo 1</th><th>Ejemplo 2</th></tr>
        <tr>
            <td style="padding: 20px;"><strong>A = [1 2; 3 4]</strong><br><strong>B = [5 6; 7 8]</strong></td>
            <td style="padding: 20px;"><strong>Solución:</strong><br>[ (1+5)  (2+6) ] = [6  8 ]<br>[ (3+7)  (4+8) ]   [10 12]</td>
            <td style="padding: 20px;"><strong>Resta A - B:</strong><br>[ (1-5)  (2-6) ] = [-4  -6 ]<br>[ (3-7)  (4-8) ]   [-4  -4 ]</td>
        </tr>
    </table>

    <h4>Multiplicación por un escalar</h4>
    <p>Multiplicar una matriz por un número <strong>k</strong> (escalar) implica multiplicar <strong>cada elemento</strong> por <strong>k</strong>. <strong>k·A</strong>.</p>
    <table class="factorc">
        <tr><th>Ejemplo 1</th><th>Ejemplo 2</th></tr>
        <tr>
            <td style="padding: 20px;"><strong>2 · A = 2 · [1 2; 3 4]</strong><br>=[ 2·1  2·2 ] = [2  4 ]<br> [ 2·3  2·4 ]   [6  8]</td>
            <td style="padding: 20px;"><strong>0.5 · A = 0.5 · [1 2; 3 4]</strong><br>=[0.5·1 0.5·2] = [0.5  1   ]<br> [0.5·3 0.5·4]   [1.5  2   ]</td>
        </tr>
    </table>
    <p class="adv">En imágenes: <strong>k > 1</strong> aclara, <strong>0 < k < 1</strong> oscurece</p>

    <div class="scroll">
        <h4>Transpuesta de una matriz</h4>
        <p>La transpuesta <strong>Aᵀ</strong> intercambia renglones y columnas: el elemento aᵢⱼ pasa a la posición aⱼᵢ.</p>
        <table class="factorc">
            <tr><th>Ejemplo 1</th><th>Ejemplo 2</th></tr>
            <tr>
                <td style="padding: 20px;"><strong>A = [1 2 3]</strong><br>     [4 5 6]</td>
                <td style="padding: 20px;"><strong>Aᵀ = [1 4]</strong><br>        [2 5]<br>        [3 6]</td>
            </tr>
        </table>
        <table class="factorc">
            <tr><th>Ejemplo 2</th><th>Resultado</th></tr>
            <tr>
                <td style="padding: 20px;"><strong>B = [1 0; 2 3; 4 5]</strong></td>
                <td style="padding: 20px;"><strong>Bᵀ = [1 2 4]<br>              [0 3 5]</strong></td>
            </tr>
        </table>
    </div>

    <h3 id="ejemplos">Ejemplos resueltos</h3>

    <div class="scroll">
        <h4>Ejercicio 1</h4>
        <p>Si <strong>A = [2  -1; 0  3]</strong> y <strong>B = [1  4; 2  -2]</strong>, calculemos:</p>
    
        <p><strong>a) A + B</strong></p>
        <p>[2  -1] + [1  4] = [(2+1)  (-1+4)] = [3  3]</p>
        <p> [0  3 ]   [2 -2]   [(0+2)   (3-2) ]   [2  1]</p>
        <p><strong>b) A - B</strong></p>
        <p>[2  -1] - [1  4] = [(2-1)  (-1-4)] = [1  -5]</p>
        <p> [0  3 ]   [2 -2]   [(0-2)   (3+2) ]   [-2  5]</p>
        <p><strong>c) 3A</strong></p>
        <p>3 · [2  -1] = [6  -3]</p>
        <p>   [0   3]   [0   9]</p>
        <p><strong>d) Aᵀ</strong></p>
        <p>[2  -1]ᵀ = [2  0]</p>
        <p> [0   3]    [-1 3]</p>
    </div>

    <div class="scroll">
        <h4>Ejercicio 2</h4>
        <p>Sean <strong>C = [1 2 3; 0 1 4; 5 0 1]</strong> (orden 3 × 3). Calculemos:</p>
    
        <p><strong>a) C + Cᵀ</strong></p>
        <p>C = [1  2  3]<br>Cᵀ = [1 0 5]<br>      [0  1  4]    [2 1 0]<br>      [5  0  1]    [3 4 1]</p>
        <p>C + Cᵀ = [1+1  2+0  3+5] = [2  2  8]</p>
        <p>        [0+2  1+1  4+4]    [2  2  8]</p>
        <p>        [5+3  0+4  1+1]    [8  4  2]</p>
        <p><strong>b) -2 · C</strong></p>
        <p>-2 · C = -2 · [1 2 3] = [-2  -4  -6]</p>
        <p>         [0 1 4]   [ 0  -2  -8]</p>
        <p>         [5 0 1]   [-10  0  -2]</p>
        <p><strong>c) Cᵀ</strong></p>
        <p>Cᵀ = [1  0  5]</p>
        <p>     [2  1  0]</p>
        <p>     [3  4  1]</p>
    </div>

    <div class="scroll">
        <h4>Observaciones importantes</h4>
    
        <ul>
            <li><strong>Solo se pueden sumar/restar matrices del mismo orden</strong>. No se puede sumar una matriz 2×3 con una 3×2.</li>
            <li><strong>La transpuesta de una transpuesta vuelve a la original</strong>: (Aᵀ)ᵀ = A</li>
            <li>Las matrices esparsas (muchos ceros) se usan mucho en computación para ahorrar espacio.</li>
        </ul>
        <p>En la siguiente entrada veremos los <strong>determinantes</strong> de matrices 2×2 y 3×3 (<a href="entrada.html?id=06m2">Matrices II</a>).</p>
        <p>En Matrices III resolveremos <strong>sistemas de ecuaciones</strong> con el método de Gauss (<a href="entrada.html?id=07m3">Matrices III</a>).</p>
    </div>
    <p style="margin-bottom: 120px"></p>

    <footer style="text-align: center; font-size: 25px; font-weight: bold;">
        <p>Siguiente entrada: <a href="entrada.html?id=06m2">Matrices II</a></p>
        <p>Autor: <strong>Wilberth Yussef Solís Cruz</strong></p>
    </footer>
</section>`;