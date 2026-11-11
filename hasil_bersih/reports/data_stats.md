# Statistik data

## Sebelum

|                     |   gambar |   CalciumCoatedeggs |   Discoloredeggs |   SoftshellEgg |   crackeggs |   demage |   dirty |   dirtyeggs |   good |   normaleggs |
|:--------------------|---------:|--------------------:|-----------------:|---------------:|------------:|---------:|--------:|------------:|-------:|-------------:|
| ('egg6', 'test')    |      161 |                  13 |                3 |              4 |         101 |        0 |       0 |          21 |      0 |           39 |
| ('egg6', 'train')   |     3354 |                 275 |               54 |             90 |        2183 |        0 |       0 |         449 |      0 |          830 |
| ('egg6', 'valid')   |      323 |                  27 |                5 |             10 |         195 |        0 |       0 |          44 |      0 |           78 |
| ('eggegg', 'test')  |      173 |                   0 |                0 |              0 |           0 |      299 |     301 |           0 |    271 |            0 |
| ('eggegg', 'train') |     4152 |                   0 |                0 |              0 |           0 |     7995 |    8752 |           0 |  10054 |            0 |
| ('eggegg', 'valid') |      173 |                   0 |                0 |              0 |           0 |      288 |     394 |           0 |    490 |            0 |

## Sesudah

| split   |   gambar |   normal |   retak |   kotor |
|:--------|---------:|---------:|--------:|--------:|
| train   |     5756 |    10869 |    8407 |    9200 |
| valid   |      334 |      568 |     335 |     438 |
| test    |      314 |      310 |     400 |     322 |

## Dibuang

- box kelas dibuang: 481
- gambar tanpa kelas terpakai: 477
- foto cangkang pecah (train dan valid): 1443
- duplikat antar dataset (train): 12

Kelas asli yang dibuang: egg6: CalciumCoatedeggs, egg6: Discoloredeggs, egg6: SoftshellEgg
