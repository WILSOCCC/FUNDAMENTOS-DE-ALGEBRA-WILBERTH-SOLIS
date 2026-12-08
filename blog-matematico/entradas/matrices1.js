contenidoEntrada = `
<section>
    <h2>Matrices I</h2>
    <p>Una matriz es una tabla como cualquier otra que contiene números en cada celda, como una hoja de cálculo. En esta entrada veremos cómo son, cómo se clasifican y cómo hacer operaciones básicas con ellas.</p>

    <div class="links">
        <a href="#definicion">Definición</a>
        <a href="#tipos">Tipos de matrices</a>
        <a href="#operaciones">Operaciones</a>
    </div>

    <h3 id="definicion">Definición de una matriz</h3>
    <p>Una matriz de orden <strong>m × n</strong> tiene <strong>m</strong> renglones y <strong>n</strong> columnas. Cada número se llama <strong>elemento</strong> y se identifica con dos subíndices: <strong>aᵢⱼ</strong>, donde <em>i</em> indica el renglón y <em>j</em> la columna.</p>
    <p>Ejemplo: la matriz <strong>A</strong> de orden 2 × 3 es:</p>
    <img class="centro" src="multimedia/matrices/M1-1.png">

    <div class="scroll">
        <p>Imaginemos que una imagen digital es una matriz: cada número representa la intensidad de un <strong>pixel</strong>. Por ejemplo, <strong>0</strong> representa negro y <strong>255</strong> blanco. Una imagen en blanco y negro se puede ver como una matriz de valores entre 0 y 255.</p>
    </div>

    <h3 id="tipos">Tipos de matrices</h3>

    <div class="scroll">
        <h4>Matriz fila</h4>
        <p> tiene solo un renglón: 1 × n. Ejemplo: <strong>A = [1  2  3]</strong></p>
        <img class="centro" src="multimedia/matrices/M1-2.png">
    </div>

    <div class="scroll">
        <h4>Matriz columna</h4>
        <p> tiene solo una columna: m × 1. Ejemplo: <strong>B = [1; 2; 3]</strong></p>
        <img class="centro" src="multimedia/matrices/M1-3.png">
    </div>

    <div class="scroll">
        <h4>Matriz cuadrada</h4>
        <p>Tiene el mismo número de renglones que de columnas: m = n. Ejemplo: <strong>C = [1 2; 3 4]</strong></p>
        <img class="centro" src="multimedia/matrices/M1-4.png">
    </div>

    <div class="scroll">
        <h4>Matriz nula</h4>
        <p>Todos sus elementos son cero. Ejemplo: <strong>0 = [0 0; 0 0]</strong></p>
        <img class="centro" src="multimedia/matrices/M1-5.png">
    </div>

    <div class="scroll">
        <h4>Matriz diagonal</h4>
        <p>Solo tienen elementos no nulos en la diagonal principal (de la esquina superior izquierda a la inferior derecha). Ejemplo: <strong>D = [2 0; 0 5]</strong></p>
        <img class="centro" src="multimedia/matrices/M1-6.png">
    </div>

    <div class="scroll">
        <h4>Matriz escalar</h4>
        <p>Es una diagonal donde todos los elementos de la diagonal son iguales. Ejemplo: <strong>kI = [3 0; 0 3]</strong></p>
        <img class="centro" src="multimedia/matrices/M1-7.png">
    </div>

    <div class="scroll">
        <h4>Matriz identidad</h4>
        <p>Es una matriz escalar con 1s en la diagonal. Se denota con <strong>I</strong>. Ejemplo: <strong>I = [1 0; 0 1]</strong></p>
        <img class="centro" src="multimedia/matrices/M1-8.png">
        <p class="adv">La matriz identidad funciona como el número 1: <strong>A · I = A</strong></p>
    </div>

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

    <div class="scroll">
        <h3 id="operaciones">Operaciones básicas</h3>
        <h4>Suma y resta de matrices</h4>
        <p>Para sumar o restar matrices, <strong>deben tener el mismo orden</strong>. Se realiza elemento con elemento.</p>
        <img class="centro" src="multimedia/matrices/M1-9.png">
    </div>
    <div class="scroll">
        <img class="centro" src="multimedia/matrices/M1-10.png">
    </div>
    <div class="scroll">
        <img class="centro" src="multimedia/matrices/M1-11.png">
    </div>

    <div class="scroll">
        <h4>Multiplicación por un escalar</h4>
        <p>Multiplicar una matriz por un número <strong>k</strong> (escalar) implica multiplicar <strong>cada elemento</strong> por <strong>k</strong>. <strong>k·A</strong>.</p>
        <img class="centro" src="multimedia/matrices/M1-12.png">
    </div>
    <div class="scroll">
        <img class="centro" src="multimedia/matrices/M1-13.png">
        <p class="adv">En imágenes: <strong>k > 1</strong> aclara, <strong>0 < k < 1</strong> oscurece</p>
    </div>

    <div class="scroll">
        <h4>Transpuesta de una matriz</h4>
        <p>La transpuesta <strong>Aᵀ</strong> intercambia renglones y columnas: el elemento aᵢⱼ pasa a la posición aⱼᵢ.</p>
        <img class="centro" src="multimedia/matrices/M1-14.png">
    </div>
    <div class="scroll">
        <img class="centro" src="multimedia/matrices/M1-15.png">
    </div>

    <div class="scroll">
        <h3>Ejemplos resueltos</h3>
        <img class="centro" src="multimedia/matrices/M1-16.png">
    </div>
    <div class="scroll">
        <p>Si <strong>A = [2  -1; 0  3]</strong> y <strong>B = [1  4; 2  -2]</strong>, calculemos:</p>
        <p><strong>b) A - B</strong></p>
        <img class="centro" src="multimedia/matrices/M1-17.png">
    </div>
    <div class="scroll">
        <p><strong>c) 3A</strong></p>
        <img class="centro" src="multimedia/matrices/M1-18.png">
    </div>
    <div class="scroll">
        <p><strong>d) Bᵀ</strong></p>
        <img class="centro" src="multimedia/matrices/M1-19.png">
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