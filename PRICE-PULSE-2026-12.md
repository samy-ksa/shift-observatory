# Price Pulse et taux de change — préparation du 1er décembre 2026

**Statut : préparé sur `codex/price-pulse-2026-12`, non déployé.** Relevé effectué le 1er décembre 2026 (heure de Riyad). Les données les plus récentes disponibles ne correspondent pas toutes au mois de décembre : fixing BCE du 30 novembre, tarifs Aramco de novembre, prix Numbeo relevés le 26 novembre et inflation GASTAT d'octobre. Ne pas interpréter ces dates comme des mesures de décembre.

## Prix de Riyad (SAR)

Source de chaque ligne modifiée : [Numbeo, Cost of Living in Riyadh](https://www.numbeo.com/cost-of-living/in/Riyadh), dernière mise à jour affichée le **26 novembre 2026**. Numbeo fournit des estimations collaboratives, pas des prix administrés ; seules les unités comparables ont été reprises.

| Poste (`id`) | Avant | Après | Unité / correspondance Numbeo |
|---|---:|---:|---|
| `milk_1l` | 6,50 | 6,63 | lait, 1 litre |
| `bread_loaf` | 4,50 | 4,16 | pain blanc, miche de 1 lb |
| `restaurant_mid` | 220,00 | 250,00 | repas de trois plats pour deux |
| `transit_monthly` | 200 | 140 | abonnement mensuel de transport public |
| `cinema` | 65 | 50 | billet pour une sortie internationale |
| `nike_shoes` | 450 | 415,18 | chaussure Nike de course, gamme moyenne |
| `levis_jeans` | 350 | 240,50 | Levi's 501 ou similaire |
| `rent_1br_center` | 4 400 | 4 365,65 | appartement 1 chambre, centre-ville, par mois |
| `rent_3br_center` | 7 950 | 7 993,33 | appartement 3 chambres, centre-ville, par mois |

Les prix de l'essence 95 (2,33 SAR/L), de l'essence 91 (2,18 SAR/L, mention informative) et du diesel (1,79 SAR/L) restent ceux publiés par [Aramco pour novembre 2026](https://www.aramco.com/en/what-we-do/energy-products/retail-fuels). Avant/après : **inchangés** pour les valeurs enregistrées (essence 95 : 2,33 → 2,33 ; diesel : 1,79 → 1,79). Le tarif de décembre n'était pas affiché au moment du relevé. Les mentions associées ont été datées ; elles n'affirment plus une stabilité non démontrée depuis janvier.

## Price Pulse : variation mensuelle officielle

[GASTAT, indice des prix à la consommation d'octobre 2026](https://www.stats.gov.sa/documents/20117/2435267/CPI-Oct+2026-EN.pdf/c2c30be0-d6cf-76df-a421-e9628787ca0b), publié en novembre : comparaison **octobre contre septembre 2026**, pour **l'ensemble du royaume**, pas pour les seuls articles ni pour Riyad. L'interface affiche maintenant ces séries dans les trois langues.

| Indicateur national | Avant | Après |
|---|---|---:|
| Loyers résidentiels réels | absent du Price Pulse national | +0,4 % |
| Alimentation et boissons | absent du Price Pulse national | +0,2 % |
| Services d'éducation | absent du Price Pulse national | 0,0 % |
| Transports | absent du Price Pulse national | 0,0 % |
| Date/libellé | « juin 2026 », « vs mai », estimation | données d'octobre 2026, « vs septembre », données officielles |

Les **18 anciennes variations par article** n'avaient pas de série mensuelle comparable identifiée ; elles sont retirées du code plutôt que reconduites comme mesures de décembre. Avant → après : `eggs_12` +0,8 % → non publié ; `beef_1kg` +1,5 % → non publié ; `lamb_1kg` +4,5 % → non publié ; `tomatoes_1kg` +3,0 % → non publié ; `bigmac_meal` +0,5 % → non publié ; `restaurant_mid` +0,8 % → non publié ; `iphone16pro` −1,5 % → non publié ; `utilities_basic` +6,0 % → non publié ; `rent_1br_center` +0,3 % → non publié ; `rent_3br_center` +0,6 % → non publié ; `rent_compound` +1,2 % → non publié ; `school_bisr` +6,0 % → non publié ; `school_french_riyadh` +4,0 % → non publié ; `school_bisj` +5,0 % → non publié ; `school_aisj` +7,0 % → non publié ; `maid_filipino` +10,0 % → non publié ; `maid_indonesian` +5,0 % → non publié ; `health_insurance_family` +5,0 % → non publié. Les tarifs de scolarité eux-mêmes et les frais publics n'ont pas été modifiés faute d'un nouveau barème primaire comparable vérifié pour décembre.

La note sur les loyers de Riyad est corrigée : le gel de cinq ans découle de la [décision de l'autorité immobilière du 25 septembre 2025](https://rega.gov.sa/en/media-center/news-announcements/in-line-with-hrh-crown-prince-s-directive-to-take-several-measures-to-achieve-balance-in-the-real-estate-sector-in-riyadh-approval-has-been-issued-for-regulatory-provisions-aimed-at-regulating-the-relationship-between-landlords-and-tenants/). La hausse de +0,4 % de GASTAT est nationale et ne prouve pas une hausse des loyers à Riyad. La précédente note non sourcée sur une exemption générale des compounds a été retirée.

## Taux de change : 1 unité étrangère en SAR

Sources : [fixing quotidien BCE du 30 novembre 2026](https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml) : 1 EUR = 1,0894 USD = 0,83490 GBP = 1,6479 AUD ; [ancrage officiel SAMA](https://www.sama.gov.sa/en-US/MediaCenter/News/Pages/news-557.aspx) : 1 USD = 3,75 SAR. Conversion indicative, arrondie à quatre décimales. Le fixing BCE du 1er décembre n'était pas encore publié au relevé.

| Devise | `relocation-costs.ts` avant → après | `relocation-data.ts` avant → après | Calcul |
|---|---:|---:|---|
| EUR | 4,40 → **4,0852** | 4,10 → **4,0852** | 1,0894 × 3,75 = 4,08525 |
| GBP | 5,04 → **4,8931** | 4,80 → **4,8931** | 4,08525 ÷ 0,83490 |
| AUD | 2,42 → **2,4791** | 2,42 → **2,4791** | 4,08525 ÷ 1,6479 |
| USD | 3,75 → **3,75** | 3,75 → **3,75** | ancrage SAMA, inchangé |

La conversion EUR des pages d'offres d'emploi (`src/lib/currency.ts`) passe de la référence BCE du **25 septembre 2026** (1 EUR = 1,1403 USD ; 1 EUR = 4,276125 SAR implicites) au **30 novembre 2026** (1 EUR = 1,0894 USD ; 1 EUR = 4,08525 SAR). Les dates affichées dans le bandeau de change sont actualisées en arabe, anglais et français.

## Contrôles et limites

- `npm run build` : réussi le 1er décembre 2026 (avertissement ESLint préexistant sur `next/script`).
- `git diff --check` : réussi.
- Aucun déploiement, aucune poussée Git, aucun recours à Firecrawl.
- Les suppressions préexistantes de `.claude-flow/`, le document SEO et les scripts non suivis restent hors du commit.

## Résumé en 10 lignes

1. Branche de revue : `codex/price-pulse-2026-12`.
2. Neuf prix comparables de Riyad sont actualisés d'après Numbeo au 26 novembre.
3. Les tarifs Aramco affichés restent ceux de novembre ; décembre n'était pas publié.
4. Le Price Pulse présente les dernières variations nationales officielles d'octobre.
5. Loyers nationaux : +0,4 % ; alimentation et boissons : +0,2 % sur un mois.
6. Éducation et transports nationaux : 0,0 % sur un mois.
7. Dix-huit anciennes variations par article non vérifiables sont retirées.
8. EUR, GBP, AUD et USD sont alignés sur le fixing BCE du 30 novembre et l'ancrage SAMA.
9. Les textes arabe, anglais et français indiquent la période exacte des données.
10. Compilation validée ; aucun déploiement ni push effectué.
