/* iso286.js : les tolérances de l'ISO 286-1:2010, en micromètres, pour les diamètres de 1 à 120 mm.
   Valeurs relevées dans le tableau de tolérances ISO d'Emile Maurin et recoupées avec la règle de calcul de la norme (voir README.md).
   Arbres : es pour d à h, ei pour k à s. Alésages : A à H s'obtiennent par symétrie, EI = −es de la même lettre. */
{
const D = [3, 6, 10, 18, 30, 50, 65, 80, 100, 120]; /* borne haute de chaque palier, comprise */
const IT = {
 5: [4, 5, 6, 8, 9, 11, 13, 13, 15, 15], 6: [6, 8, 9, 11, 13, 16, 19, 19, 22, 22], 7: [10, 12, 15, 18, 21, 25, 30, 30, 35, 35],
 8: [14, 18, 22, 27, 33, 39, 46, 46, 54, 54], 9: [25, 30, 36, 43, 52, 62, 74, 74, 87, 87], 10: [40, 48, 58, 70, 84, 100, 120, 120, 140, 140],
 11: [60, 75, 90, 110, 130, 160, 190, 190, 220, 220], 12: [100, 120, 150, 180, 210, 250, 300, 300, 350, 350], 13: [140, 180, 220, 270, 330, 390, 460, 460, 540, 540]
};
const ES = { d: [20, 30, 40, 50, 65, 80, 100, 100, 120, 120], e: [14, 20, 25, 32, 40, 50, 60, 60, 72, 72], f: [6, 10, 13, 16, 20, 25, 30, 30, 36, 36], g: [2, 4, 5, 6, 7, 9, 10, 10, 12, 12], h: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
const EI = { k: [0, 1, 1, 1, 2, 2, 2, 2, 3, 3], m: [2, 4, 6, 7, 8, 9, 11, 11, 13, 13], n: [4, 8, 10, 12, 15, 17, 20, 20, 23, 23], p: [6, 12, 15, 18, 22, 26, 32, 32, 37, 37], r: [10, 15, 19, 23, 28, 34, 41, 43, 51, 54], s: [14, 19, 23, 28, 35, 43, 53, 59, 71, 79] };
const J6 = [[4, -2], [6, -2], [7, -2], [8, -3], [9, -4], [11, -5], [12, -7], [12, -7], [13, -9], [13, -9]];
const rang = d => D.findIndex(b => d <= b);
window.ISO286 = {
 rang, IT: (g, d) => IT[g][rang(d)], paliers: D,
 /* zone('H', 7, 30) rend [écart supérieur, écart inférieur] ; majuscule = alésage, minuscule = arbre */
 zone(l, g, d) {
  const i = rang(d), t = IT[g][i];
  if (l === 'JS' || l === 'js') return [t / 2, -t / 2];
  if (l === 'j') return J6[i];
  if (l !== l.toLowerCase()) { const e = ES[l.toLowerCase()][i]; return [e + t, e]; }
  return l in ES ? [-ES[l][i], -ES[l][i] - t] : [EI[l][i] + t, EI[l][i]];
 }
};
}
