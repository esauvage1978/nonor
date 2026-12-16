/** Carte annuelle « Tarifs 2026 » (valable du 01/02/2026 au 31/01/2027), reprise du document d'Éléonore. */
export const carteAnnuelle = {
	titre: {
		fr: "Carte annuelle",
		en: "Annual menu"
	},
	titreAffiche: {
		fr: "Carte & Tarifs 2026",
		en: "Menu & Prices 2026"
	},
	validite: {
		fr: "Valable du 01 février 2026 au 31 janvier 2027",
		en: "Valid from 1 February 2026 to 31 January 2027"
	},
	intro: {
		fr: "Apéritifs, pains surprise, salades, formules petit déjeuner, plats chauds et buffets froids : découvrez toute la carte de Nonor, faite maison, pour vos réceptions tout au long de l'année.",
		en: "Aperitifs, surprise loaves, salads, breakfast options, hot dishes and cold buffets: discover Nonor's full homemade menu for your receptions all year round."
	},
	pdf: "/docs/carte-nonor.pdf",
	sections: [
		{
			id: "aperitif",
			titre: {
				fr: "Apéritif",
				en: "Aperitif"
			},
			type: "liste",
			items: [
				{
					nom: {
						fr: "Four Chaud",
						en: "Hot baked bites"
					},
					prix: "0,95 €"
				},
				{
					nom: {
						fr: "Mini Burger, Mini Hot Dog",
						en: "Mini burger, mini hot dog"
					},
					prix: "1,20 €"
				},
				{
					nom: {
						fr: "Toast Froid",
						en: "Cold toast"
					},
					prix: "0,95 €"
				},
				{
					nom: {
						fr: "Brochette Apéritive Froide",
						en: "Cold aperitif skewer"
					},
					prix: "0,95 €"
				},
				{
					nom: {
						fr: "Wrap",
						en: "Wrap"
					},
					prix: "0,95 €"
				},
				{
					nom: {
						fr: "Club Sandwich",
						en: "Club sandwich"
					},
					prix: "0,95 €"
				},
				{
					nom: {
						fr: "Navette Garni (Apéritif) mini",
						en: "Mini filled roll (aperitif)"
					},
					prix: "1,00 €"
				},
				{
					nom: {
						fr: "Navette (Dinatoire) maxi",
						en: "Large filled roll (buffet)"
					},
					prix: "1,30 €"
				},
				{
					nom: {
						fr: "Verrine Salée apéritive 40 g",
						en: "Savoury aperitif verrine 40 g"
					},
					prix: "1,10 €"
				},
				{
					nom: {
						fr: "Verrine Salée dinatoire 65 g",
						en: "Savoury buffet verrine 65 g"
					},
					prix: "1,40 €"
				},
				{
					nom: {
						fr: "Planche Apéritive (la part)",
						en: "Aperitif board (per portion)"
					},
					prix: "4,50 €",
					detail: {
						fr: "Charcuterie, Fromage, Crudités",
						en: "Cured meats, cheese, crudités"
					}
				},
				{
					nom: {
						fr: "Planche Crudités (la part)",
						en: "Crudités board (per portion)"
					},
					prix: "2,50 €"
				}
			]
		},
		{
			id: "pain-surprise",
			titre: {
				fr: "Pain Surprise",
				en: "Surprise loaf"
			},
			type: "liste",
			items: [
				{
					nom: {
						fr: "30 sandwichs Charcuterie-Fromage",
						en: "30 sandwiches, cured meats & cheese"
					},
					prix: "25 €"
				},
				{
					nom: {
						fr: "60 sandwichs Charcuterie-Fromage",
						en: "60 sandwiches, cured meats & cheese"
					},
					prix: "40 €"
				},
				{
					nom: {
						fr: "30 sandwichs Poisson",
						en: "30 fish sandwiches"
					},
					prix: "28 €"
				},
				{
					nom: {
						fr: "60 sandwichs Poisson",
						en: "60 fish sandwiches"
					},
					prix: "45 €"
				}
			]
		},
		{
			id: "snacking",
			titre: {
				fr: "Snacking",
				en: "Snacking"
			},
			type: "liste",
			items: [
				{
					nom: {
						fr: "Tartes Salées, Quiches, Pizzas",
						en: "Savoury tarts, quiches, pizzas"
					},
					prix: null,
					prixTexte: {
						fr: "sur devis",
						en: "on request"
					}
				},
				{
					nom: {
						fr: "Plateau de Viande, Charcuterie, Pâté",
						en: "Meat, cured meat and pâté platter"
					},
					prix: null,
					prixTexte: {
						fr: "sur devis",
						en: "on request"
					}
				},
				{
					nom: {
						fr: "Plateau de Poisson, Terrine de poisson",
						en: "Fish platter, fish terrine"
					},
					prix: null,
					prixTexte: {
						fr: "sur devis",
						en: "on request"
					}
				},
				{
					nom: {
						fr: "Saumon Bellevue",
						en: "Saumon Bellevue"
					},
					prix: "6,50 €/pers",
					detail: {
						fr: "minimum 8 pers",
						en: "minimum 8 people"
					}
				}
			]
		},
		{
			id: "crudites",
			titre: {
				fr: "Crudités",
				en: "Crudités"
			},
			titreSuite: {
				fr: "(selon la saison)",
				en: "(seasonal)"
			},
			type: "liste",
			colonnes: 2,
			items: [
				{
					nom: {
						fr: "Carottes Râpées",
						en: "Grated carrots"
					},
					prix: "6,00 €/kg"
				},
				{
					nom: {
						fr: "Céleri",
						en: "Celeriac"
					},
					prix: "6,00 €/kg"
				},
				{
					nom: {
						fr: "Concombres",
						en: "Cucumbers"
					},
					prix: "6,00 €/kg"
				},
				{
					nom: {
						fr: "Tomates",
						en: "Tomatoes"
					},
					prix: "6,00 €/kg"
				},
				{
					nom: {
						fr: "Chou-fleur à la vinaigrette",
						en: "Cauliflower in vinaigrette"
					},
					prix: "6,50 €/kg"
				},
				{
					nom: {
						fr: "Betteraves cuites ou crues",
						en: "Beetroot, cooked or raw"
					},
					prix: "6,00 €/kg"
				},
				{
					nom: {
						fr: "Pommes de Terre Persillées",
						en: "Parsley potatoes"
					},
					prix: "5,00 €/kg"
				},
				{
					nom: {
						fr: "Macédoine",
						en: "Diced vegetable salad"
					},
					prix: "5,00 €/kg"
				}
			],
			note: {
				fr: "* Vendu au poids avec vinaigrette",
				en: "* Sold by weight, with vinaigrette"
			}
		},
		{
			id: "salades",
			titre: {
				fr: "Salades Composées",
				en: "Composed salads"
			},
			type: "liste",
			items: [
				{
					nom: {
						fr: "Italienne",
						en: "Italian salad"
					},
					prix: "20 €/kg",
					detail: {
						fr: "Pâtes, Tomates, Jambon Fumé, Olives Noires, Parmesan et Pesto",
						en: "Pasta, tomatoes, smoked ham, black olives, Parmesan and pesto"
					}
				},
				{
					nom: {
						fr: "Campagnarde",
						en: "Country salad"
					},
					prix: "20 €/kg",
					detail: {
						fr: "Pommes de terre, Tomates, Champignons, Lardons, Œufs Durs",
						en: "Potatoes, tomatoes, mushrooms, bacon, hard-boiled eggs"
					}
				},
				{
					nom: {
						fr: "Piémontaise",
						en: "Piémontaise"
					},
					prix: "17 €/kg",
					detail: {
						fr: "Pommes de terre, Tomates, Jambon Blanc, Œufs Durs, Cornichons, Mayonnaise",
						en: "Potatoes, tomatoes, cooked ham, hard-boiled eggs, gherkins, mayonnaise"
					}
				},
				{
					nom: {
						fr: "Taboulé à la Tomate",
						en: "Tomato tabbouleh"
					},
					prix: "17 €/kg",
					detail: {
						fr: "Semoule, Tomates, Poivrons, Menthe, Oignons blancs, Huile d'Olive",
						en: "Semolina, tomatoes, peppers, mint, spring onions, olive oil"
					}
				},
				{
					nom: {
						fr: "Salade de Pâtes",
						en: "Pasta salad"
					},
					prix: "15 €/kg",
					detail: {
						fr: "Pâtes, Tomates, Poivrons, Fromage, Maïs, Echalotes",
						en: "Pasta, tomatoes, peppers, cheese, sweetcorn, shallots"
					}
				}
			],
			note: {
				fr: "* Vendu au poids",
				en: "* Sold by weight"
			},
			sousBloc: {
				titre: {
					fr: "Salades repas, vendues à la part",
					en: "Meal salads, sold per portion"
				},
				prix: "4,70 €/pers",
				items: [
					{
						nom: {
							fr: "Salade César",
							en: "Caesar salad"
						},
						prix: null,
						detail: {
							fr: "Salade Verte, Tomates, Poulet Fumé, Œufs Durs, Croutons, Parmesan",
							en: "Green salad, tomatoes, smoked chicken, hard-boiled eggs, croutons, Parmesan"
						}
					},
					{
						nom: {
							fr: "Salade Océane",
							en: "Ocean salad"
						},
						prix: null,
						detail: {
							fr: "Salade Verte, Saumon Fumé, Crevettes, Tomates, Mozzarella, Citron",
							en: "Green salad, smoked salmon, prawns, tomatoes, mozzarella, lemon"
						}
					}
				]
			},
			encart: {
				fr: "Plateaux de fromage sur commande, prix sur devis. Fromages découpés, présentés, avec beurre doux et ½ sel.",
				en: "Cheese platters to order, price on request. Cheeses cut and presented with unsalted and lightly salted butter."
			}
		},
		{
			id: "grazing",
			titre: {
				fr: "Formule Grazing Table",
				en: "Grazing Table"
			},
			type: "texte",
			texte: {
				fr: "Pour épater vos invités, pensez à la Grazing Table. Un joli buffet composé d'une sélection de charcuterie, de fromage, de tapenades, de fruits et légumes de saison, cake salé, petits pains garnis, pain et crackers, et de graines. Compositions selon la saison.",
				en: "To impress your guests, think of the Grazing Table: a lovely buffet with a selection of cured meats, cheese, tapenades, seasonal fruit and vegetables, savoury cake, small filled rolls, bread and crackers, and seeds. Compositions vary with the season."
			},
			prixTexte: {
				fr: "Minimum 10 pers, à partir de 18 €/pers",
				en: "Minimum 10 people, from €18 per person"
			}
		},
		{
			id: "desserts",
			titre: {
				fr: "Desserts",
				en: "Desserts"
			},
			type: "liste",
			items: [
				{
					nom: {
						fr: "Macaron",
						en: "Macaron"
					},
					prix: "0,90 €"
				},
				{
					nom: {
						fr: "Mini Pâtisserie",
						en: "Mini pastry"
					},
					prix: "1,10 €"
				},
				{
					nom: {
						fr: "Chouquette Garnie",
						en: "Filled chouquette"
					},
					prix: "0,90 €"
				},
				{
					nom: {
						fr: "Cup Dessert",
						en: "Dessert cup"
					},
					prix: "4,00 €",
					detail: {
						fr: "Fruits, Mini Gaufre, Mini Crêpe, Bonbons",
						en: "Fruit, mini waffle, mini crêpe, sweets"
					}
				},
				{
					nom: {
						fr: "Entremets",
						en: "Entremets"
					},
					prix: "3,30 €",
					unite: {
						fr: "la part",
						en: "per slice"
					}
				},
				{
					nom: {
						fr: "Salade de fruits",
						en: "Fruit salad"
					},
					prix: null,
					prixTexte: {
						fr: "sur devis selon la saison",
						en: "on request, seasonal"
					}
				},
				{
					nom: {
						fr: "Plateau ou Corbeille de Fruits (selon la saison)",
						en: "Fruit platter or basket (seasonal)"
					},
					prix: null,
					prixTexte: {
						fr: "sur devis",
						en: "on request"
					}
				},
				{
					nom: {
						fr: "Gâteau personnalisé",
						en: "Custom cake"
					},
					prix: null,
					prixTexte: {
						fr: "sur demande",
						en: "on request"
					}
				}
			]
		},
		{
			id: "petit-dejeuner",
			titre: {
				fr: "Formule Petit Déjeuner",
				en: "Breakfast"
			},
			type: "formule",
			nouveaute: true,
			formules: [
				{
					titre: {
						fr: "Sucrée",
						en: "Sweet"
					},
					prix: "12 €/pers",
					liste: [
						{
							fr: "Brioche Nature",
							en: "Plain brioche"
						},
						{
							fr: "Pain",
							en: "Bread"
						},
						{
							fr: "Salade de fruits maison (fruits selon la saison)",
							en: "Homemade fruit salad (seasonal fruit)"
						},
						{
							fr: "Pancakes",
							en: "Pancakes"
						},
						{
							fr: "Muffins",
							en: "Muffins"
						},
						{
							fr: "Muesli",
							en: "Muesli"
						},
						{
							fr: "Fromage blanc",
							en: "Fromage blanc"
						},
						{
							fr: "Jus d'orange ou pomme",
							en: "Orange or apple juice"
						},
						{
							fr: "Beurre, Confiture, Miel et Chocolat à tartiner",
							en: "Butter, jam, honey and chocolate spread"
						}
					]
				}
			],
			option: {
				titre: {
					fr: "Option Brunch",
					en: "Brunch option"
				},
				prix: "+5 €/pers",
				liste: [
					{
						fr: "Œufs Brouillés",
						en: "Scrambled eggs"
					},
					{
						fr: "Jambon Blanc, Charcuterie",
						en: "Cooked ham, cured meats"
					},
					{
						fr: "Fromage",
						en: "Cheese"
					}
				]
			}
		},
		{
			id: "plat-chaud",
			titre: {
				fr: "Formule Plat Chaud",
				en: "Hot Dish"
			},
			type: "formule",
			nouveaute: true,
			prixTexte: {
				fr: "À partir de 12,50 €/pers en buffet ou assiette (minimum 10 pers)",
				en: "From €12.50 per person, buffet or plated (minimum 10 people)"
			},
			choixTitre: {
				fr: "Au choix",
				en: "Choose from"
			},
			choix: [
				{
					fr: "Poulet Maroilles",
					en: "Chicken with Maroilles cheese"
				},
				{
					fr: "Paella",
					en: "Paella"
				},
				{
					fr: "Carbonnade",
					en: "Carbonnade (beef and beer stew)"
				},
				{
					fr: "Tartiflette",
					en: "Tartiflette"
				},
				{
					fr: "Couscous",
					en: "Couscous"
				},
				{
					fr: "Poulet Basquaise",
					en: "Basque-style chicken"
				},
				{
					fr: "Lasagnes",
					en: "Lasagne"
				},
				{
					fr: "…",
					en: "…"
				}
			],
			accompagnement: {
				fr: "Accompagné de Pomme de Terre au Four, Riz, Purée, Pâtes et Légumes de saison, Salade verte",
				en: "Served with roast potatoes, rice, mashed potatoes, pasta and seasonal vegetables, green salad"
			}
		},
		{
			id: "buffets",
			titre: {
				fr: "Buffets froids",
				en: "Cold buffets"
			},
			type: "buffets",
			note: {
				fr: "Prix par personne, à partir de 10 pers",
				en: "Price per person, from 10 people"
			},
			formules: [
				{
					prix: "16 €",
					lignes: [
						{
							fr: "3 crudités",
							en: "3 crudités"
						},
						{
							fr: "2 salades composées*",
							en: "2 composed salads*"
						},
						{
							fr: "3 charcuteries",
							en: "3 cured meats"
						},
						{
							fr: "Emincés de poulet",
							en: "Sliced chicken"
						},
						{
							fr: "Pâté",
							en: "Pâté"
						},
						{
							fr: "2 fromages et salade verte",
							en: "2 cheeses and green salad"
						}
					]
				},
				{
					prix: "19 €",
					lignes: [
						{
							fr: "3 crudités",
							en: "3 crudités"
						},
						{
							fr: "3 salades composées *",
							en: "3 composed salads*"
						},
						{
							fr: "4 charcuteries",
							en: "4 cured meats"
						},
						{
							fr: "Emincés de poulet",
							en: "Sliced chicken"
						},
						{
							fr: "Roti de Bœuf",
							en: "Roast beef"
						},
						{
							fr: "Pâté",
							en: "Pâté"
						},
						{
							fr: "3 fromages et salade verte",
							en: "3 cheeses and green salad"
						}
					]
				},
				{
					prix: "25 €",
					lignes: [
						{
							fr: "4 crudités",
							en: "4 crudités"
						},
						{
							fr: "4 salades composées *",
							en: "4 composed salads*"
						},
						{
							fr: "4 charcuteries",
							en: "4 cured meats"
						},
						{
							fr: "Emincés de poulet",
							en: "Sliced chicken"
						},
						{
							fr: "Roti de Bœuf",
							en: "Roast beef"
						},
						{
							fr: "Pâté",
							en: "Pâté"
						},
						{
							fr: "Saumon Fumé",
							en: "Smoked salmon"
						},
						{
							fr: "4 fromages et salade verte",
							en: "4 cheeses and green salad"
						}
					]
				},
				{
					prix: "30 €",
					lignes: [
						{
							fr: "5 crudités",
							en: "5 crudités"
						},
						{
							fr: "4 salades composées *",
							en: "4 composed salads*"
						},
						{
							fr: "5 charcuteries",
							en: "5 cured meats"
						},
						{
							fr: "Emincés de poulet",
							en: "Sliced chicken"
						},
						{
							fr: "Roti de Bœuf",
							en: "Roast beef"
						},
						{
							fr: "Pâté",
							en: "Pâté"
						},
						{
							fr: "Saumon Fumé",
							en: "Smoked salmon"
						},
						{
							fr: "Cocktail de Crevettes",
							en: "Prawn cocktail"
						},
						{
							fr: "5 fromages et salade verte",
							en: "5 cheeses and green salad"
						}
					]
				},
				{
					prix: "34 €",
					lignes: [
						{
							fr: "5 crudités",
							en: "5 crudités"
						},
						{
							fr: "5 salades composées *",
							en: "5 composed salads*"
						},
						{
							fr: "5 charcuteries",
							en: "5 cured meats"
						},
						{
							fr: "Emincés de poulet",
							en: "Sliced chicken"
						},
						{
							fr: "Roti de Bœuf",
							en: "Roast beef"
						},
						{
							fr: "Roti de Porc",
							en: "Roast pork"
						},
						{
							fr: "Pâté",
							en: "Pâté"
						},
						{
							fr: "Saumon Fumé",
							en: "Smoked salmon"
						},
						{
							fr: "Cocktail de Crevettes",
							en: "Prawn cocktail"
						},
						{
							fr: "6 fromages et salade verte",
							en: "6 cheeses and green salad"
						}
					]
				}
			],
			texte: {
				fr: "Tous les buffets sont présentés sur plateaux et dans des saladiers, et ils sont accompagnés de pain, vinaigrette, mayonnaise, moutarde, cornichons, oignons frits.",
				en: "All buffets are presented on platters and in salad bowls, and come with bread, vinaigrette, mayonnaise, mustard, gherkins and fried onions."
			},
			noteBas: {
				fr: "* Salades composées : italienne, campagnarde, piémontaise, taboulé, salade de pâtes",
				en: "* Composed salads: Italian, country, piémontaise, tabbouleh, pasta salad"
			}
		}
	]
} as const;
