# Wilberth Yussef Solís Cruz

## Desarrollo de Software y Negocios Digitales

### Resuelve las ecuaciones por Gauss

#### 37)

6x + y - z = -22

-x + 3y + 3z = 22

-6x - 6z = 12

$$
\begin{bmatrix}
6 & 1 & -1\\
-1 & 3 & 3\\
-6 & 0 & -6
\end{bmatrix}
\begin{bmatrix}
-22 \\
22 \\
12
\end{bmatrix}
\ R1 ↕ R2 ↓
$$
$$
\begin{bmatrix}
-1 & 3 & 3\\
6 & 1 & -1\\
-6 & 0 & -6
\end{bmatrix}
\begin{bmatrix}
22 \\
-22 \\
12
\end{bmatrix}
\ R2 + 6R1 ↓
$$
$$
\begin{bmatrix}
-1 & 3 & 3\\
0 & 19 & 17\\
-6 & 0 & -6
\end{bmatrix}
\begin{bmatrix}
22 \\
110 \\
12
\end{bmatrix}
\ R3 - 6R1 ↓
$$
$$
\begin{bmatrix}
-1 & 3 & 3\\
0 & 19 & 17\\
0 & -18 & -24
\end{bmatrix}
\begin{bmatrix}
22 \\
110 \\
-120
\end{bmatrix}
\ 19R3 + 18R2 ↓
$$
$$
\begin{bmatrix}
-1 & 3 & 3\\
0 & 19 & 17\\
0 & 0 & -150
\end{bmatrix}
\begin{bmatrix}
22 \\
110 \\
-300
\end{bmatrix}
$$
$$
\begin{matrix}
-150z = -300 = 2 \\
19y + 17(2) = 110 = 4 \\
-x + 3(4) + 3(2) = 22 = -4 \\
(x, y, z)(-4, 4, 2)
\end{matrix}
$$

---

#### 38)

−4a −3b −2c = −8

a −4b −2c = −3

4a −2b + c= 6​

$$
\begin{bmatrix}
-4 & -3 & -2\\
1 & -4 & -2\\
4 & -2 & 1
\end{bmatrix}
\begin{bmatrix}
-8 \\
-3 \\
6
\end{bmatrix}
\ R1 ↕ R2 ↓
$$
$$
\begin{bmatrix}
1 & -4 & -2\\
-4 & -3 & -2\\
4 & -2 & 1
\end{bmatrix}
\begin{bmatrix}
-3 \\
-8 \\
6
\end{bmatrix}
\ R2 + 4R1 ↓
$$
$$
\begin{bmatrix}
1 & -4 & -2\\
0 & -19 & -10\\
4 & -2 & 1
\end{bmatrix}
\begin{bmatrix}
-3 \\
-20 \\
6
\end{bmatrix}
\ R3 - 4R1 ↓
$$
$$
\begin{bmatrix}
1 & -4 & -2\\
0 & -19 & -10\\
0 & 14 & 9
\end{bmatrix}
\begin{bmatrix}
-3 \\
-20 \\
18
\end{bmatrix}
\ 19R3 + 14R2 ↓
$$
$$
\begin{bmatrix}
1 & -4 & -2\\
0 & -19 & -10\\
0 & 0 & 31
\end{bmatrix}
\begin{bmatrix}
-3 \\
-20 \\
62
\end{bmatrix}
$$
$$
\begin{matrix}
31c = 62 = 2 \\
-19b - 10(2) = -2 = 0 \\
a - 4(0) -2(2) = -3 = 1 \\
(a, b, c)(1, 0, 2)
\end{matrix}
$$

---

#### 39)

a + 5b - 4c = -14

2a - 5b - 5c = -7

3a + 3b + 2c = -2

$$
\begin{bmatrix}
1 & 5 & -4\\
2 & -5 & -5\\
3 & 3 & 2
\end{bmatrix}
\begin{bmatrix}
-14 \\
-7 \\
-2
\end{bmatrix}
\ R2 - 2R1 ↓
$$
$$
\begin{bmatrix}
1 & 5 & -4\\
0 & -15 & 3\\
3 & 3 & 2
\end{bmatrix}
\begin{bmatrix}
-14 \\
21 \\
6
\end{bmatrix}
\ R3 - 3R1 ↓
$$
$$
\begin{bmatrix}
1 & 5 & -4\\
0 & -15 & 3\\
0 & -12 & 14
\end{bmatrix}
\begin{bmatrix}
-14 \\
21 \\
40
\end{bmatrix}
\ 5R3 - 4R2 ↓
$$
$$
\begin{bmatrix}
1 & 5 & -4\\
0 & -15 & 3\\
0 & 0 & 58
\end{bmatrix}
\begin{bmatrix}
-14 \\
21 \\
116
\end{bmatrix}
$$
$$
\begin{matrix}
58c = 116 = 2 \\
-15b + 3(2) = 21 = -1 \\
a + 5(-1) - 4(2) = -14 = -11 \\
(a, b, c)(-1, -1, 2)
\end{matrix}
$$

---

#### 40)

6x + 6y + 5z = 16

-6x + 6y + z = 20

2x - 2y + 3z = 0

$$
\begin{bmatrix}
6 & 6 & 5\\
-6 & 6 & 1\\
2 & -2 & 3
\end{bmatrix}
\begin{bmatrix}
16 \\
20 \\
0
\end{bmatrix}
\ R2 + R1 ↓
$$
$$
\begin{bmatrix}
6 & 6 & 5\\
0 & 12 & 6\\
3 & 3 & 2
\end{bmatrix}
\begin{bmatrix}
16 \\
36 \\
6
\end{bmatrix}
\ 3R3 - R1 ↓
$$
$$
\begin{bmatrix}
6 & 6 & 5\\
0 & 12 & 6\\
0 & -12 & 4
\end{bmatrix}
\begin{bmatrix}
16 \\
36 \\
-16
\end{bmatrix}
\ R3 + R2 ↓
$$
$$
\begin{bmatrix}
6 & 6 & 5\\
0 & 12 & 6\\
0 & 0 & 10
\end{bmatrix}
\begin{bmatrix}
16 \\
36 \\
20
\end{bmatrix}
$$
$$
\begin{matrix}
10z = 20 = 2 \\
12y + 6(2) = 36 = 2 \\
6x + 6(2) + 5(2) = 16 = -1 \\
(x, y, z)(-1, 2, 2)
\end{matrix}
$$

---

#### 41)

-2a + b - 4c = 7

4a + 6b + c = 19

-6a - 6b - 5c = -17

$$
\begin{bmatrix}
-2 & 1 & -4\\
4 & 6 & 1\\
-6 & -6 & -5
\end{bmatrix}
\begin{bmatrix}
7 \\
19 \\
-17
\end{bmatrix}
\ R2 + 2R1 ↓
$$
$$
\begin{bmatrix}
-2 & 1 & -4\\
0 & 8 & -7\\
-6 & -6 & -5
\end{bmatrix}
\begin{bmatrix}
7 \\
33 \\
-17
\end{bmatrix}
\ R3 - 3R1 ↓
$$
$$
\begin{bmatrix}
-2 & 1 & -4\\
0 & 8 & -7\\
0 & -9 & 7
\end{bmatrix}
\begin{bmatrix}
7 \\
33 \\
-38
\end{bmatrix}
\ 8R3 + 9R2 ↓
$$
$$
\begin{bmatrix}
-2 & 1 & -4\\
0 & 8 & -7\\
0 & 0 & -7
\end{bmatrix}
\begin{bmatrix}
7 \\
33 \\
-7
\end{bmatrix}
$$
$$
\begin{matrix}
-7c = -7 = 1 \\
8b - 7(1) = 33 = 5 \\
-2a + 1(5) - 4(1) = 7 = -3 \\
(a, b, c)(-3, 5, 1)
\end{matrix}
$$

---

#### 42)

5a - 3b + 5c = 22

-4a - b + c = -16

2a + 4b - c = 11

$$
\begin{bmatrix}
5 & -3 & 5\\
-4 & -1 & 1\\
2 & 4 & -1
\end{bmatrix}
\begin{bmatrix}
22 \\
-16 \\
11
\end{bmatrix}
\ 5R2 + 4R1 ↓
$$
$$
\begin{bmatrix}
5 & -3 & 5\\
0 & -17 & 25\\
2 & 4 & -1
\end{bmatrix}
\begin{bmatrix}
22 \\
8 \\
11
\end{bmatrix}
\ 5R3 - 2R1 ↓
$$
$$
\begin{bmatrix}
5 & -3 & 5\\
0 & -17 & 25\\
0 & 26 & -15
\end{bmatrix}
\begin{bmatrix}
22 \\
8 \\
11
\end{bmatrix}
\ 17R3 + 26R2 ↓
$$
$$
\begin{bmatrix}
5 & -3 & 5\\
0 & -17 & 25\\
0 & 0 & 395
\end{bmatrix}
\begin{bmatrix}
22 \\
8 \\
395
\end{bmatrix}
$$
$$
\begin{matrix}
395c = 395 = 1 \\
-17b + 25(1) = 8 = 1 \\
5a - 3(1) + 5(1) = 22 = 4 \\
(a, b, c)(4, 1, 1)
\end{matrix}
$$

---

#### 43)

-3a + 5b = 26

-6a + 4b + c = 26

3a + 5b + 3c = 8

$$
\begin{bmatrix}
-3 & 5 & 0\\
-6 & 4 & 1\\
3 & 5 & 3
\end{bmatrix}
\begin{bmatrix}
26 \\
26 \\
8
\end{bmatrix}
\ R2 - 2R1 ↓
$$
$$
\begin{bmatrix}
-3 & 5 & 0\\
0 & -6 & 1\\
3 & 5 & 3
\end{bmatrix}
\begin{bmatrix}
26 \\
-26 \\
8
\end{bmatrix}
\ R3 + R1 ↓
$$
$$
\begin{bmatrix}
-3 & 5 & 0\\
0 & -6 & 1\\
0 & 10 & 3
\end{bmatrix}
\begin{bmatrix}
26 \\
-26 \\
34
\end{bmatrix}
\ 3R3 + 5R2 ↓
$$
$$
\begin{bmatrix}
-3 & 5 & 0\\
0 & -6 & 1\\
0 & 0 & 14
\end{bmatrix}
\begin{bmatrix}
26 \\
-26 \\
-28
\end{bmatrix}
$$
$$
\begin{matrix}
14c = -28 = -2 \\
-6b + 1(-2) = -26 = 4 \\
-3a + 5(4) = 26 = -2 \\
(a, b, c)(-2, 4, -2)
\end{matrix}
$$

---

#### 44)

5a - 5b - c = -30

5a - 6b - c = -29

-5a + 4b - 4c = 6

$$
\begin{bmatrix}
5 & -5 & -1\\
5 & -6 & -1\\
-5 & 4 & -4
\end{bmatrix}
\begin{bmatrix}
-30 \\
-29 \\
6
\end{bmatrix}
\ R2 - R1 ↓
$$
$$
\begin{bmatrix}
5 & -5 & -1\\
0 & -1 & 0\\
-5 & 4 & -4
\end{bmatrix}
\begin{bmatrix}
-30 \\
1 \\
6
\end{bmatrix}
\ R3 + R1 ↓
$$
$$
\begin{bmatrix}
5 & -5 & -1\\
0 & -1 & 0\\
0 & -1 & -5
\end{bmatrix}
\begin{bmatrix}
-30 \\
1 \\
-24
\end{bmatrix}
\ R3 - R2 ↓
$$
$$
\begin{bmatrix}
5 & -5 & -1\\
0 & -1 & 0\\
0 & 0 & -5
\end{bmatrix}
\begin{bmatrix}
-30 \\
1 \\
-25
\end{bmatrix}
$$
$$
\begin{matrix}
-5c = -25 = 5 \\
-1b = 1 = -1 \\
5a - 5(-1) - 1(5) = -30 = -6 \\
(a, b, c)(-6, -1, 5)
\end{matrix}
$$

---

### Resuelve las ecuaciones por Gauss-Jordan

#### 45)

4r - 5s - t = -20

-r + 2s + t = -1

-r + s = -4

$$
\begin{bmatrix}
4 & -5 & -1\\
-1 & 2 & 1\\
-1 & 1 & 0
\end{bmatrix}
\begin{bmatrix}
-20 \\
-1 \\
-4
\end{bmatrix}
\ =
\begin{bmatrix}
-1 & 2 & 1\\
0 & 3 & 3\\
0 & 0 & 0
\end{bmatrix}
\begin{bmatrix}
-1 \\
-24 \\
-33
\end{bmatrix}
$$
$$
\begin{matrix}
\ -
\end{matrix}
$$

---

#### 46)

-5a - 5b + 5c = 10

-6a - 2c = -16

-6a + c = -19

$$
\begin{bmatrix}
-5 & -5 & 5\\
-6 & 0 & -2\\
-6 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
10 \\
-16 \\
-19
\end{bmatrix}
\ =
\begin{bmatrix}
1 & 0 & 0\\
0 & 1 & 0\\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
3 \\
-6 \\
-1
\end{bmatrix}
$$
$$
\begin{matrix}
(a, b, c)(3, -6, -1)
\end{matrix}
$$

---

#### 47)

-3b - 2c = -26

a + 2c = 1

2a - 3b + 2c = 3

$$
\begin{bmatrix}
0 & -3 & -2\\
1 & 0 & 2\\
2 & -3 & 2
\end{bmatrix}
\begin{bmatrix}
-26 \\
1 \\
3
\end{bmatrix}
\ =
\begin{bmatrix}
1 & 0 & 0\\
0 & 1 & 0\\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
5 \\
6 \\
-2
\end{bmatrix}
$$
$$
\begin{matrix}
(a, b, c)(5, 6, -2)
\end{matrix}
$$

---

#### 48)

3r - t = 8

-2r + s = -5

-3r - 3s + 5t = -1

$$
\begin{bmatrix}
3 & 0 & -1\\
-2 & 1 & 0\\
-3 & -3 & 5
\end{bmatrix}
\begin{bmatrix}
8 \\
-5 \\
-1
\end{bmatrix}
\ =
\begin{bmatrix}
1 & 0 & 0\\
0 & 1 & 0\\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
1 \\
-3 \\
-5
\end{bmatrix}
$$
$$
\begin{matrix}
(r, s, t)(1, -3, -5)
\end{matrix}
$$

---

#### 49)

-6y + 3z = 15

-3x - 6y = -6

x - 6y + 4z = 22

$$
\begin{bmatrix}
0 & -6 & 3\\
-3 & -6 & 0\\
1 & -6 & 4
\end{bmatrix}
\begin{bmatrix}
15 \\
-6 \\
22
\end{bmatrix}
\ =
\begin{bmatrix}
1 & 0 & 0\\
0 & 1 & 0\\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
4 \\
-1 \\
3
\end{bmatrix}
$$
$$
\begin{matrix}
(x, y, z)(4, -1, 3)
\end{matrix}
$$

---

#### 50)

-3s = 3

2r - 2s - 6t = -6

5r + s + 4t = -21

$$
\begin{bmatrix}
0 & 0 & -3\\
2 & -2 & -6\\
5 & 1 & 4
\end{bmatrix}
\begin{bmatrix}
3 \\
-6 \\
-21
\end{bmatrix}
\ =
\begin{bmatrix}
1 & 0 & 0\\
0 & 1 & 0\\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
-3 \\
-1 \\
0
\end{bmatrix}
$$
$$
\begin{matrix}
(r, s, t)(-3, -1, 0)
\end{matrix}
$$

---

#### 51)

-5r + t = -16

-2r + 2s + t = -7

5r + 2s + 4t = 11

$$
\begin{bmatrix}
-5 & 1 & -3\\
-2 & 2 & 1\\
5 & 2 & 4
\end{bmatrix}
\begin{bmatrix}
-16 \\
-7 \\
-11
\end{bmatrix}
\ =
\begin{bmatrix}
1 & 0 & 0\\
0 & 1 & 0\\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
3 \\
-1 \\
-1
\end{bmatrix}
$$
$$
\begin{matrix}
(r, s, t)(3, -1, -1)
\end{matrix}
$$

---

#### 52)

x + y - 5z = 11

-x - 2y - 3z = 7

6x - 5y = 28

$$
\begin{bmatrix}
1 & 1 & -5\\
-1 & -2 & -3\\
6 & -5 & 0
\end{bmatrix}
\begin{bmatrix}
11 \\
7 \\
28
\end{bmatrix}
\ =
\begin{bmatrix}
1 & 0 & 0\\
0 & 1 & 0\\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
3 \\
-2 \\
-2
\end{bmatrix}
$$
$$
\begin{matrix}
(x, y, z)(3, -2, -2)
\end{matrix}
$$

---
