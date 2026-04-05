// ==================== MODAL SYSTEM ====================

const components = {
    'qpushbutton': {
        title: 'QPushButton - Bouton Cliquable',
        description: 'QPushButton est un widget qui représente un bouton. Il émet le signal clicked() quand l\'utilisateur clique dessus.',
        examples: [
            {
                title: 'Création basique',
                code: `// Créer un bouton simple
QPushButton* bouton = new QPushButton("Cliquez-moi", this);

// Se connecter au signal clicked
connect(bouton, &QPushButton::clicked, this, &MaFenetre::surClic);

// Désactiver le bouton
bouton->setEnabled(false);

// Changer le texte
bouton->setText("Nouveau texte");`
            },
            {
                title: 'Bouton avec icône',
                code: `// Avec une icône système
QPushButton* btn = new QPushButton("Sauvegarder", this);
btn->setIcon(QIcon::fromTheme("document-save"));

// Avec une icône personnalisée
QPushButton* btn2 = new QPushButton(this);
btn2->setIcon(QIcon(":/images/icone.png"));

// Changer la taille de l'icône
btn->setIconSize(QSize(24, 24));`
            },
            {
                title: 'Bouton avec shortcut (raccourci clavier)',
                code: `QPushButton* btn = new QPushButton("Quitter", this);
btn->setShortcut(QKeySequence("Ctrl+Q"));

// Plusieurs shortcuts possibles
btn->setShortcut(QKeySequence(tr("Ctrl+Q", "Quitter"));`
            },
            {
                title: 'Bouton avec menu popup',
                code: `QPushButton* btn = new QPushButton("Options", this);

QMenu* menu = new QMenu(btn);
menu->addAction("Option 1", this, &MaFenetre::action1);
menu->addAction("Option 2", this, &MaFenetre::action2);
menu->addSeparator();
menu->addAction("Quitter", this, &QApplication::quit);

btn->setMenu(menu);

// Style pour montrer la flèche
btn->setPopupMode(QToolButton::MenuButtonPopup);`
            },
            {
                title: 'Bouton avec style CSS',
                code: `bouton->setStyleSheet(R"(
    QPushButton {
        background-color: #3498db;
        color: white;
        border: none;
        border-radius: 8px;
        padding: 12px 24px;
        font-size: 14px;
        font-weight: bold;
    }
    QPushButton:hover {
        background-color: #2980b9;
    }
    QPushButton:pressed {
        background-color: #1f6391;
    }
    QPushButton:disabled {
        background-color: #bdc3c7;
        color: #7f8c8d;
    }
)");`
            }
        ],
        tips: [
            'Utilisez setDefault(true) pour que le bouton soit activé par Entrée',
            'Utilisez setAutoDefault(true) pour le comportement par défaut automatique',
            'setFocus() donne le focus au bouton'
        ]
    },

    'qlineedit': {
        title: 'QLineEdit - Champ de Texte',
        description: 'QLineEdit permet à l\'utilisateur de saisir ou afficher du texte sur une seule ligne.',
        examples: [
            {
                title: 'Création et lecture basique',
                code: `// Créer un champ de texte
QLineEdit* edit = new QLineEdit(this);

// Lire le texte saisi
QString texte = edit->text();

// Définir un texte
edit->setText("Valeur par défaut");

// Effacer le texte
edit->clear();`
            },
            {
                title: 'Placeholder et validation',
                code: `// Texte d\'aide (disparaît quand on tape)
edit->setPlaceholderText("Entrez votre nom...");

// Longueur maximale
edit->setMaxLength(50);

// Mode lecture seule
edit->setReadOnly(true);

// Accepter uniquement des nombres
edit->setValidator(new QIntValidator(0, 100, this));`
            },
            {
                title: 'Validation avancée avec QRegExpValidator',
                code: `// Accepter uniquement un email
QRegExp rx("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$");
QRegExpValidator* validator = new QRegExpValidator(rx, this);
edit->setValidator(validator);

// Accepter uniquement des lettres
QRegExp rxLetter("^[a-zA-Z]+$");
edit->setValidator(new QRegExpValidator(rxLetter, this));`
            },
            {
                title: 'Icône dans le champ',
                code: `// Ajouter une icône à gauche
edit->addAction(QIcon(":/search.png"), QLineEdit::LeadingAction);

// Ajouter une icône à droite
edit->addAction(QIcon(":/clear.png"), QLineEdit::TrailingAction);

// Se connecter au signal de l\'icône
connect(edit->addAction(QIcon(":/search.png"), QLineEdit::TrailingAction),
        this, &MaFenetre::surRecherche);`
            },
            {
                title: 'Signaux utiles',
                code: `// Quand le texte change
connect(edit, &QLineEdit::textChanged, this, &MaFenetre::surTexteChange);

// Quand l\'utilisateur appuie sur Entrée
connect(edit, &QLineEdit::editingFinished, this, &MaFenetre::surValidation);

// Quand le focus est perdu
connect(edit, &QLineEdit::lostFocus, this, &MaFenetre::surPerteFocus);`
            },
            {
                title: 'Password mode (étoiles)',
                code: `// Mode mot de passe (affiche des ***
edit->setEchoMode(QLineEdit::Password);

// Echo mode normal
edit->setEchoMode(QLineEdit::Normal);

// Tout sélectionner au focus
connect(edit, &QLineEdit::focusIn, 
    [edit]() { edit->selectAll(); });`
            }
        ],
        tips: [
            'Utilisez text() pour lire, setText() pour écrire',
            'textChanged() est émis à chaque modification, editingFinished() seulement à la validation',
            'Le validateur (setValidator) permet de filtrer la saisie en temps réel'
        ]
    },

    'qtextedit': {
        title: 'QTextEdit - Zone de Texte Multi-lignes',
        description: 'QTextEdit est une zone de texte qui permet la saisie multi-lignes, avec support du texte enrichi (HTML).',
        examples: [
            {
                title: 'Création basique',
                code: `// Créer une zone de texte multi-lignes
QTextEdit* textEdit = new QTextEdit(this);

// Définir le texte
textEdit->setText("Première ligne\\nDeuxième ligne");

// Lire le texte (plain text)
QString texte = textEdit->toPlainText();

// Lire le texte (HTML)
QString html = textEdit->toHtml();`
            },
            {
                title: 'Texte HTML enrichi',
                code: `// Définir du texte HTML
textEdit->setHtml("<h1>Titre</h1>"
                  "<p>Paragraphe avec <b>gras</b> et <i>italique</i></p>"
                  "<ul><li>Item 1</li><li>Item 2</li></ul>");

// Fond coloré
textEdit->setStyleSheet("background-color: #f5f5f5; color: #333;");`
            },
            {
                title: 'Configuration',
                code: `// Hauteur minimale/largeur
textEdit->setMinimumHeight(200);

// Placeholder
textEdit->setPlaceholderText("Écrivez votre message ici...");

// Read only (pour afficher seulement)
textEdit->setReadOnly(true);

// Accepter les URLs cliquables
textEdit->setOpenExternalLinks(true);`
            },
            {
                title: 'Signaux',
                code: `// Texte modifié
connect(textEdit, &QTextEdit::textChanged, 
    this, &MaFenetre::surTexteModifie);

// Selection changed
connect(textEdit, &QTextEdit::selectionChanged,
    this, &MaFenetre::surSelectionChange);

// Count (nombre de caractères)
int count = textEdit->toPlainText().length();`
            }
        ],
        tips: [
            'Utilisez toPlainText() pour du texte brut, toHtml() pour du HTML',
            'setReadOnly(true) transforme le widget en zone d\'affichage',
            'append() ajoute du texte à la fin sans effacer'
        ]
    },

    'qcombobox': {
        title: 'QComboBox - Liste Déroulante',
        description: 'QComboBox affiche une liste déroulante. L\'utilisateur peut sélectionner un élément ou saisir du texte.',
        examples: [
            {
                title: 'Création et ajout d\'éléments',
                code: `// Créer une ComboBox
QComboBox* combo = new QComboBox(this);

// Ajouter des éléments un par un
combo->addItem("Option 1");
combo->addItem("Option 2");
combo->addItem("Option 3");

// Ajouter plusieurs éléments
QStringList pays = {"France", "Allemagne", "Espagne", "Italie"};
combo->addItems(pays);

// Insérer à une position
combo->insertItem(0, "-- Choisir --");
combo->insertItems(1, pays);`
            },
            {
                title: 'Lire la sélection',
                code: `// Index de l\'élément sélectionné
int index = combo->currentIndex();

// Texte de l\'élément sélectionné
QString texte = combo->currentText();

// Index par défaut (premier élément)
combo->setCurrentIndex(0);

// Sélectionner par texte
combo->setCurrentText("France");`
            },
            {
                title: 'ComboBox avec données personnalisées',
                code: `// Ajouter avec une valeur (Data)
combo->addItem("Paris", 1);        // item, data (int)
combo->addItem("Lyon", 2);

// Récupérer la data
int id = combo->currentData().toInt();

// Avec un QMap
QMap&lt;QString, int&gt; villes;
villes["Paris"] = 1;
villes["Lyon"] = 2;
for (auto it = villes.begin(); it != villes.end(); ++it) {
    combo->addItem(it.key(), it.value());
}`
            },
            {
                title: 'ComboBox éditable',
                code: `// Permettre à l\'utilisateur de taper
combo->setEditable(true);

// Avec autocomplétion
QCompleter* completer = new QCompleter(pays, this);
completer->setCaseSensitivity(Qt::CaseInsensitive);
combo->setCompleter(completer);

// Position du texte saisi
combo->setInsertPolicy(QComboBox::NoInsert);  // Empêcher l\'insertion`
            },
            {
                title: 'Signaux',
                code: `// Quand l\'index change
connect(combo, QOverload&lt;int&gt;::of(&QComboBox::currentIndexChanged),
    [=](int index) {
        qDebug() << "Nouvel index:" << index;
    });

// Version texte (plus simple)
connect(combo, &QComboBox::currentTextChanged,
    [=](const QString&amp; text) {
        qDebug() << "Nouveau texte:" << text;
    });`
            },
            {
                title: 'Supprimer et modifier',
                code: `// Supprimer un élément
combo->removeItem(index);

// Supprimer tous
combo->clear();

// Remplacer le contenu
combo->clear();
combo->addItems(nouvelleListe);

// Désactiver un élément
combo->model()->itemData(index).clear();  // ou
combo->setItemData(index, 0, Qt::UserRole - 1);`
            }
        ],
        tips: [
            'currentIndexChanged() est émis quand l\'utilisateur change la sélection',
            'Utilisez currentData() pour récupérer une valeur associée à l\'élément',
            'Pour une liste très longue, considérez QCompleter pour l\'autocomplétion'
        ]
    },

    'qlistwidget': {
        title: 'QListWidget - Liste d\'Éléments',
        description: 'QListWidget affiche une liste verticale d\'éléments sélectionnables. Idéal pour les listes courtes à moyennes.',
        examples: [
            {
                title: 'Création et ajout d\'éléments',
                code: `// Créer une liste
QListWidget* list = new QListWidget(this);

// Ajouter des éléments
new QListWidgetItem("Item 1", list);
new QListWidgetItem("Item 2", list);
new QListWidgetItem("Item 3", list);

// Ajouter avec une icône
QListWidgetItem* item = new QListWidgetItem(QIcon(":/doc.png"), "Document", list);
item->setData(Qt::UserRole, 42);  // Ajouter une valeur`
            },
            {
                title: 'Lire la sélection',
                code: `// Élément actuellement sélectionné
QListWidgetItem* item = list->currentItem();
if (item) {
    QString texte = item->text();
    int id = item->data(Qt::UserRole).toInt();
}

// Index de la sélection
int index = list->currentRow();

// Liste des éléments sélectionnés (mode multi)
QList&lt;QListWidgetItem*&gt; selection = list->selectedItems();`
            },
            {
                title: 'Itérer sur tous les éléments',
                code: `// Méthode 1: Itérateur
for (int i = 0; i < list->count(); ++i) {
    QListWidgetItem* item = list->item(i);
    qDebug() << item->text();
}

// Méthode 2: Itération
for (int i = 0; i < list->count(); ++i) {
    qDebug() << list->item(i)->text();
}

// Trouver un élément par texte
QListWidgetItem* found = list->findItems("Recherché", Qt::MatchExactly).first();`
            },
            {
                title: 'Supprimer des éléments',
                code: `// Supprimer l\'élément sélectionné
delete list->takeItem(list->currentRow());

// Supprimer tous
list->clear();

// Supprimer par index
delete list->takeItem(0);  // Supprime le premier`
            },
            {
                title: 'Configuration',
                code: `// Mode sélection unique (défaut)
list->setSelectionMode(QAbstractItemView::SingleSelection);

// Mode multi-sélection
list->setSelectionMode(QAbstractItemView::MultiSelection);

// Mode étendu (Ctrl+clic)
list->setSelectionMode(QAbstractItemView::ExtendedSelection);

// Trier
list->sortItems(Qt::AscendingOrder);  // A-Z
list->sortItems(Qt::DescendingOrder);  // Z-A`
            },
            {
                title: 'Signaux',
                code: `// Élément cliqué
connect(list, &QListWidget::itemClicked,
    [=](QListWidgetItem* item) {
        qDebug() << "Cliqué:" << item->text();
    });

// Double-clic
connect(list, &QListWidget::itemDoubleClicked,
    [=](QListWidgetItem* item) {
        qDebug() << "Double-cliqué:" << item->text();
    });

// Sélection changée
connect(list, &QListWidget::itemSelectionChanged,
    [=]() {
        qDebug() << "Sélection changée";
    });`
            }
        ],
        tips: [
            'Utilisez currentItem() pour l\'élément unique, selectedItems() pour la multi-sélection',
            'Pour de grandes listes, préférez QListView avec QAbstractListModel',
            'item->setData(Qt::UserRole, value) permet de stocker une valeur cachée'
        ]
    },

    'qtablewidget': {
        title: 'QTableWidget - Tableau de Données',
        description: 'QTableWidget affiche des données tabulaires. Parfait pour les listes de clients, produits, etc.',
        examples: [
            {
                title: 'Création basique',
                code: `// Créer un tableau 3 lignes x 4 colonnes
QTableWidget* table = new QTableWidget(3, 4, this);

// Définir les en-têtes
QStringList headers = {"ID", "Nom", "Prénom", "Age"};
table->setHorizontalHeaderLabels(headers);

// Définir les données
table->setItem(0, 0, new QTableWidgetItem("1"));
table->setItem(0, 1, new QTableWidgetItem("Dupont"));
table->setItem(0, 2, new QTableWidgetItem("Jean"));
table->setItem(0, 3, new QTableWidgetItem("25"));`
            },
            {
                title: 'Remplir avec une boucle (données clients)',
                code: `// Supposons une liste de clients
QVector&lt;Client*&gt; clients = getClients();

table->setRowCount(clients.size());
table->setColumnCount(4);
table->setHorizontalHeaderLabels({"Nom", "Prénom", "Email", "Téléphone"});

for (int i = 0; i < clients.size(); ++i) {
    Client* c = clients[i];
    table->setItem(i, 0, new QTableWidgetItem(QString::fromStdString(c->getNom())));
    table->setItem(i, 1, new QTableWidgetItem(QString::fromStdString(c->getPrenom())));
    table->setItem(i, 2, new QTableWidgetItem(QString::fromStdString(c->getEmail())));
    table->setItem(i, 3, new QTableWidgetItem(QString::fromStdString(c->getTel())));
}`
            },
            {
                title: 'Lire la sélection',
                code: `// Cellule actuellement sélectionnée
int row = table->currentRow();
int col = table->currentColumn();

if (row >= 0 && col >= 0) {
    QTableWidgetItem* item = table->item(row, col);
    QString valeur = item->text();
}

// Ligne sélectionnée (entière)
if (table->currentRow() >= 0) {
    QString nom = table->item(row, 0)->text();
    QString prenom = table->item(row, 1)->text();
}

// Toutes les lignes sélectionnées (mode multi)
for (QModelIndex index : table->selectionModel()->selectedRows()) {
    int row = index.row();
    qDebug() << table->item(row, 0)->text();
}`
            },
            {
                title: 'Configuration du tableau',
                code: `// Sélection par lignes entières
table->setSelectionBehavior(QAbstractItemView::SelectRows);

// Sélection unique
table->setSelectionMode(QAbstractItemView::SingleSelection);

// Empêcher l\'édition directe
table->setEditTriggers(QAbstractItemView::NoEditTriggers);

// Trier automatique
table->setSortingEnabled(true);

// Étirer la dernière colonne
table->horizontalHeader()->setStretchLastSection(true);

// Taille minimale des colonnes
table->setColumnWidth(0, 50);
table->resizeColumnToContents(1);`
            },
            {
                title: 'Ajouter/Supprimer des lignes',
                code: `// Ajouter une ligne
table->insertRow(table->rowCount());
int newRow = table->rowCount() - 1;
table->setItem(newRow, 0, new QTableWidgetItem("Nouvelle donnée"));

// Insérer à une position
table->insertRow(0);  // Insère au début

// Supprimer la ligne sélectionnée
table->removeRow(table->currentRow());

// Supprimer toutes les lignes
table->setRowCount(0);

// Obtenir le nombre de lignes
int nbLignes = table->rowCount();`
            },
            {
                title: 'Signaux',
                code: `// Cellule cliquée
connect(table, &QTableWidget::cellClicked,
    [=](int row, int col) {
        qDebug() << "Cellule:" << row << "," << col;
    });

// Ligne cliquée
connect(table, &QTableWidget::cellDoubleClicked,
    [=](int row, int col) {
        qDebug() << "Édition demandée pour ligne" << row;
    });

// Selection changed
connect(table->selectionModel(), &QItemSelectionModel::selectionChanged,
    [=]() {
        int row = table->currentRow();
        if (row >= 0) {
            emit clientSelectionne(row);
        }
    });`
            },
            {
                title: 'Styler le tableau',
                code: `table->setStyleSheet(R"(
    QTableWidget {
        border: 1px solid #ccc;
        background-color: white;
        gridline-color: #ddd;
    }
    QTableWidget::item {
        padding: 5px;
    }
    QTableWidget::item:selected {
        background-color: #3498db;
        color: white;
    }
    QHeaderView::section {
        background-color: #34495e;
        color: white;
        padding: 8px;
        border: none;
        font-weight: bold;
    }
)");`
            }
        ],
        tips: [
            'Utilisez setItem(row, col, new QTableWidgetItem("texte")) pour définir les données',
            'currentRow() et currentColumn() donnent la position du curseur',
            'Pour des données complexes, utilisez QTableView avec un modèle personnalisé (QAbstractTableModel)'
        ]
    },

    'qlabel': {
        title: 'QLabel - Texte et Images',
        description: 'QLabel affiche du texte, des images ou un pixmap. Il est non interactif (non éditable).',
        examples: [
            {
                title: 'Création basique',
                code: `// Texte simple
QLabel* label = new QLabel("Bonjour le monde!", this);

// HTML dans un label
label->setText("&lt;h1&gt;Titre&lt;/h1&gt;&lt;p&gt;Paragraphe&lt;/p&gt;");

// Alignement du texte
label->setAlignment(Qt::AlignCenter);  // Centre
label->setAlignment(Qt::AlignLeft | Qt::AlignVCenter);

// Word wrap
label->setWordWrap(true);`
            },
            {
                title: 'Styler le texte',
                code: `// Style CSS dans le label
label->setStyleSheet("color: #e74c3c; font-size: 20px; font-weight: bold;");

// Plusieurs styles
label->setText("&lt;span style='color:red;'&gt;Erreur&lt;/span&gt; "
               "&lt;span style='color:green;'&gt;Succès&lt;/span&gt;");

// Avec un lien
label->setText("&lt;a href='https://qt.io'&gt;Visitez Qt.io&lt;/a&gt;");
label->setOpenExternalLinks(true);`
            },
            {
                title: 'Afficher une image',
                code: `// Avec QPixmap
QLabel* imageLabel = new QLabel(this);
QPixmap pixmap(":/images/photo.png");
imageLabel->setPixmap(pixmap);

// Redimensionner l\'image au label
imageLabel->setScaledContents(true);
imageLabel->setFixedSize(200, 150);

// Garder les proportions
pixmap = pixmap.scaled(200, 150, Qt::KeepAspectRatio);
imageLabel->setPixmap(pixmap);`
            },
            {
                title: 'Label avec lien cliquable',
                code: `QLabel* linkLabel = new QLabel(
    "&lt;a href='mailto:contact@exemple.com'&gt;Contactez-nous&lt;/a&gt;", this);
linkLabel->setOpenExternalLinks(true);

connect(linkLabel, &QLabel::linkActivated,
    [=](const QString&amp; url) {
        qDebug() << "Lien cliqué:" << url;
    });`
            },
            {
                title: 'Label dynamique (avec setNum)',
                code: `QLabel* counterLabel = new QLabel("0", this);

// Mettre à jour avec un int
counterLabel->setNum(compteur);  // équivalent à setText(QString::number())

// Mettre à jour avec un double
counterLabel->setNum(3.14159);  // "3.14159"

// Avec formatage
QLabel* prixLabel = new QLabel(this);
prixLabel->setText(QString("Prix: %1 €").arg(prix, 0, 'f', 2));  // 2 décimales`
            }
        ],
        tips: [
            'QLabel est идеально pour afficher des informations non éditables',
            'setTextFormat(Qt::RichText) permet le HTML, Qt::PlainText pour le texte brut',
            'setBuddy(lineEdit) lie le label à un champ (Alt+Lettre souligne le label)'
        ]
    },

    'qdateedit': {
        title: 'QDateEdit - Sélecteur de Date',
        description: 'QDateEdit permet de saisir ou afficher une date avec un calendrier popup.',
        examples: [
            {
                title: 'Création basique',
                code: `// Créer un sélecteur de date
QDateEdit* dateEdit = new QDateEdit(this);

// Date actuelle par défaut
dateEdit->setDate(QDate::currentDate());

// Date spécifique
dateEdit->setDate(QDate(2024, 12, 25));

// Lire la date
QDate date = dateEdit->date();
int jour = date.day();
int mois = date.month();
int annee = date.year();`
            },
            {
                title: 'Activation du calendrier popup',
                code: `// Activer le calendrier (clicable)
dateEdit->setCalendarPopup(true);

// Personnaliser le calendrier
dateEdit->setDisplayFormat("dd/MM/yyyy");  // Affiche: 25/12/2024
dateEdit->setDisplayFormat("MM/dd/yyyy");  // Affiche: 12/25/2024
dateEdit->setDisplayFormat("dddd dd MMMM yyyy");  // Affiche: Mercredi 25 Décembre 2024`
            },
            {
                title: 'Plages de dates',
                code: `// Date minimum (ex: pas avant 2000)
dateEdit->setMinimumDate(QDate(2000, 1, 1));

// Date maximum (ex: pas après aujourd\'hui)
dateEdit->setMaximumDate(QDate::currentDate());

// Les deux combinés
dateEdit->setDateRange(QDate(2000, 1, 1), QDate::currentDate());

// Vérifier si la date est valide
if (!dateEdit->date().isValid()) {
    qDebug() << "Date invalide!";
}`
            },
            {
                title: 'Signaux',
                code: `// Quand la date change
connect(dateEdit, &QDateEdit::dateChanged,
    [=](const QDate&amp; date) {
        qDebug() << "Nouvelle date:" << date.toString();
    });

// Quand l\'utilisateur valide (Enter ou perte focus)
connect(dateEdit, &QDateEdit::dateEdited,
    [=](const QDate&amp; date) {
        qDebug() << "Date éditée:" << date.toString();
    });`
            },
            {
                title: 'Conversion avec std::string',
                code: `// Vers std::string
QDate date = dateEdit->date();
std::string dateStr = date.toString("yyyy-MM-dd").toStdString();

// Vers QString (plus courant)
QString dateQStr = dateEdit->date().toString("dd/MM/yyyy");

// Depuis QString
QString str = "25/12/2024";
QDate dateFromStr = QDate::fromString(str, "dd/MM/yyyy");`
            }
        ],
        tips: [
            'setCalendarPopup(true) ajoute un petit calendrier',
            'Utilisez toString("format") pour formater la date',
            'Pour la date et l\'heure, utilisez QDateTimeEdit'
        ]
    },

    'qspinbox': {
        title: 'QSpinBox - Champ Numérique',
        description: 'QSpinBox permet de saisir un nombre entier avec des boutons + et - ou en tapant directement.',
        examples: [
            {
                title: 'Création basique',
                code: `// Créer un spinbox
QSpinBox* spin = new QSpinBox(this);

// Valeur par défaut
spin->setValue(50);

// Plage de valeurs
spin->setMinimum(0);    // Valeur minimum
spin->setMaximum(100);   // Valeur maximum
spin->setRange(0, 100);  // Les deux combinés

// Lire la valeur
int valeur = spin->value();`
            },
            {
                title: 'Pas et préfixe/suffixe',
                code: `// Pas (incrément)
spin->setSingleStep(5);  // Avance de 5 en 5

// Ajouter du texte
spin->setPrefix("€ ");     // Affiche: € 50
spin->setSuffix(" kg");    // Affiche: 50 kg
spin->setSuffix("%");      // Affiche: 50%

// Lire la valeur (sans préfixe/suffixe)
int val = spin->cleanText().toInt();  // "50" au lieu de "€ 50"`
            },
            {
                title: 'QDoubleSpinBox (nombres décimaux)',
                code: `// Pour les nombres décimaux
QDoubleSpinBox* doubleSpin = new QDoubleSpinBox(this);
doubleSpin->setMinimum(0.0);
doubleSpin->setMaximum(100.0);
doubleSpin->setSingleStep(0.5);
doubleSpin->setDecimals(2);  // 2 décimales
doubleSpin->setValue(12.99);`
            },
            {
                title: 'Signaux',
                code: `// Quand la valeur change
connect(spin, &QSpinBox::valueChanged,
    [=](int value) {
        qDebug() << "Valeur:" << value;
    });

// Version avec QString (utile pour le préfixe/suffixe)
connect(spin, &QSpinBox::textChanged,
    [=](const QString&amp; text) {
        qDebug() << "Texte:" << text;
    });`
            }
        ],
        tips: [
            'QSpinBox = entiers, QDoubleSpinBox = nombres décimaux',
            'keyPressEvent() est intercepté, tapez directement un nombre',
            'setWrapping(true) permet de boucler (après max, retour à min)'
        ]
    },

    'qcheckbox': {
        title: 'QCheckBox - Case à Cocher',
        description: 'QCheckBox est une case à cocher avec trois états: coché, non coché, ou semi-coché (indéterminé).',
        examples: [
            {
                title: 'Création basique',
                code: `// Créer une checkbox
QCheckBox* check = new QCheckBox("J\'accepte les conditions", this);

// Lire l\'état
bool coche = check->isChecked();

// Cocher/décocher par programme
check->setChecked(true);   // Cocher
check->setChecked(false);  // Décocher

// Toggle (inverser)
check->toggle();`
            },
            {
                title: 'État indéterminé (tri-state)',
                code: `// Activer le mode 3 états
check->setTristate(true);

// États possibles
check->setCheckState(Qt::Unchecked);    // Non coché
check->setCheckState(Qt::PartiallyChecked);  // Indéterminé
check->setCheckState(Qt::Checked);       // Coché

// Lire l\'état
Qt::CheckState etat = check->checkState();`
            },
            {
                title: 'Signaux',
                code: `// Quand l\'état change
connect(check, &QCheckBox::stateChanged,
    [=](int state) {
        if (state == Qt::Checked) {
            qDebug() << "Coché";
        } else if (state == Qt::Unchecked) {
            qDebug() << "Décoché";
        } else {
            qDebug() << "Indéterminé";
        }
    });

// Version booléenne (plus simple)
connect(check, &QCheckBox::toggled,
    [=](bool checked) {
        qDebug() << "Toggle:" << checked;
    });`
            },
            {
                title: 'Shortcut (raccourci clavier)',
                code: `// Alt+A coche/décoche
check->setShortcut(Qt::ALT + Qt::Key_A);

// Raccourci personnalisé
check->setText("&amp;Activer les notifications");
// Le & indique que A est le raccourci (Alt+A)
check->setText("Activer (Alt+V)");
check->setShortcut(QKeySequence("Alt+V"));`
            }
        ],
        tips: [
            'Pour des groupes de checkbox, utilisez QButtonGroup',
            'setTristate(true) active l\'état indéterminé',
            'isChecked() retourne true/false, checkState() retourne Qt::CheckState'
        ]
    },

    'qmessagebox': {
        title: 'QMessageBox - Boîtes de Dialogue',
        description: 'QMessageBox affiche des messages d\'information, d\'avertissement, d\'erreur ou demande une confirmation.',
        examples: [
            {
                title: 'Types de messages simples',
                code: `// Information
QMessageBox::information(this, "Titre", "Message d\'information.");

// Avertissement
QMessageBox::warning(this, "Attention", "Attention: action irréversible!");

// Erreur critique
QMessageBox::critical(this, "Erreur", "Une erreur s\'est produite!");

// À propos
QMessageBox::about(this, "À propos", "Mon Application v1.0\\nDéveloppé avec Qt.");`
            },
            {
                title: 'Demande de confirmation',
                code: `// Question avec boutons Oui/Non
QMessageBox::StandardButton reply;
reply = QMessageBox::question(this, "Confirmation", 
    "Voulez-vous vraiment supprimer cet élément?",
    QMessageBox::Yes | QMessageBox::No);

if (reply == QMessageBox::Yes) {
    // L\'utilisateur a cliqué sur Oui
    qDebug() << "Confirmé!";
} else {
    // L\'utilisateur a cliqué sur Non
    qDebug() << "Annulé";
}`
            },
            {
                title: 'Message avec boutons personnalisés',
                code: `QMessageBox msgBox(this);
msgBox.setWindowTitle("Enregistrer");
msgBox.setText("Que voulez-vous faire?");
msgBox.setStandardButtons(QMessageBox::Save | QMessageBox::Discard | QMessageBox::Cancel);
msgBox.setDefaultButton(QMessageBox::Save);

// Personnaliser les boutons
msgBox.button(QMessageBox::Save)->setText("Enregistrer");
msgBox.button(QMessageBox::Discard)->setText("Ne pas enregistrer");

int ret = msgBox.exec();

switch(ret) {
    case QMessageBox::Save:
        qDebug() << "Enregistrer";
        break;
    case QMessageBox::Discard:
        qDebug() << "Ne pas enregistrer";
        break;
    case QMessageBox::Cancel:
        qDebug() << "Annuler";
        break;
}`
            },
            {
                title: 'Message avec icône personnalisée',
                code: `QMessageBox msgBox(this);
msgBox.setWindowTitle("Attention");
msgBox.setIconPixmap(QPixmap(":/images/warning.png"));
msgBox.setText("Êtes-vous sûr de vouloir continuer?");
msgBox.setStandardButtons(QMessageBox::Yes | QMessageBox::No);
msgBox.exec();`
            }
        ],
        tips: [
            'information/warning/critical sont blocs (exec())',
            'question() retourne le bouton cliqué, vérifiez avec == QMessageBox::Yes',
            'Utilisez setDetailedText() pour ajouter des détails展开'
        ]
    },

    'qgroupbox': {
        title: 'QGroupBox - Groupe avec Cadre',
        description: 'QGroupBox crée un cadre avec un titre, idéal pour regrouper visuellement des widgets liés.',
        examples: [
            {
                title: 'Création basique',
                code: `// Créer un groupe
QGroupBox* group = new QGroupBox("Informations personnelles", this);

// Layout pour le groupe
QVBoxLayout* groupLayout = new QVBoxLayout;
groupLayout->addWidget(new QLabel("Nom:"));
groupLayout->addWidget(new QLineEdit);
groupLayout->addWidget(new QLabel("Email:"));
groupLayout->addWidget(new QLineEdit);

// Appliquer le layout au groupe
group->setLayout(groupLayout);`
            },
            {
                title: 'Groupe avec checkbox (actif/inactif)',
                code: `// Groupe avec une option
QGroupBox* optionsGroup = new QGroupBox("Options", this);
QVBoxLayout* optionsLayout = new QVBoxLayout;

QCheckBox* check1 = new QCheckBox("Option 1");
QCheckBox* check2 = new QCheckBox("Option 2");
optionsLayout->addWidget(check1);
optionsLayout->addWidget(check2);

optionsGroup->setLayout(optionsLayout);

// Groupe qui s\'enable/désactive avec une checkbox
QCheckBox* enableCheck = new QCheckBox("Activer les options");
connect(enableCheck, &QCheckBox::toggled, optionsGroup, &QGroupBox::setEnabled);`
            },
            {
                title: 'Style du groupe',
                code: `group->setStyleSheet(R"(
    QGroupBox {
        font-weight: bold;
        border: 2px solid #3498db;
        border-radius: 8px;
        margin-top: 15px;
        padding-top: 15px;
    }
    QGroupBox::title {
        color: #3498db;
        subcontrol-origin: margin;
        subcontrol-position: top left;
        padding: 0 5px;
        background-color: #16213e;
    }
)");`
            },
            {
                title: 'Groupe avec boutons radio',
                code: `QGroupBox* radioGroup = new QGroupBox("Niveau", this);
radioGroup->setCheckable(true);  // Avec checkbox intégrée

QVBoxLayout* radioLayout = new QVBoxLayout;
QRadioButton* debutant = new QRadioButton("Débutant");
QRadioButton* intermediaire = new QRadioButton("Intermédiaire");
QRadioButton* expert = new QRadioButton("Expert");

debutant->setChecked(true);  // Sélection par défaut
radioLayout->addWidget(debutant);
radioLayout->addWidget(intermediaire);
radioLayout->addWidget(expert);

radioGroup->setLayout(radioLayout);`
            }
        ],
        tips: [
            'setLayout() est obligatoire pour que les widgets enfants soient positionnés',
            'setCheckable(true) transforme le titre en checkbox (pour activer/désactiver le groupe)',
            'Le margin-top dans le style doit être supérieur à padding-top pour que le titre ne chevauche pas le border'
        ]
    }
};

function openModal(componentId) {
    const component = components[componentId];
    if (!component) return;

    const modal = document.getElementById('componentModal');
    const content = document.getElementById('modalContent');

    let html = `<h2>${component.title}</h2>`;
    html += `<p>${component.description}</p>`;

    component.examples.forEach((example, index) => {
        html += `<h3>${index + 1}. ${example.title}</h3>`;
        html += `<div class="code-example"><pre>${escapeHtml(example.code)}</pre></div>`;
    });

    if (component.tips && component.tips.length > 0) {
        html += `<div class="tip-box">`;
        html += `<strong>💡 Conseils :</strong><ul>`;
        component.tips.forEach(tip => {
            html += `<li>${tip}</li>`;
        });
        html += `</ul></div>`;
    }

    content.innerHTML = html;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('componentModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Fermer le modal en cliquant à l'extérieur
window.onclick = function(event) {
    const modal = document.getElementById('componentModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Fermer avec Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ==================== DÉMO CRUD ====================

const clients = [];

function Client(id, nom, prenom, date) {
    this.id = id;
    this.nom = nom;
    this.prenom = prenom;
    this.date = date;
}

function demoCreate() {
    const nom = document.getElementById('demoNom').value.trim();
    const prenom = document.getElementById('demoPrenom').value.trim();
    const date = document.getElementById('demoDate').value;

    if (!nom || !prenom || !date) {
        logAction('❌ CREATE: Erreur - Tous les champs sont obligatoires');
        return;
    }

    const client = new Client(clients.length, nom, prenom, date);
    clients.push(client);
    
    logAction(`✅ CREATE: "${prenom} ${nom}" ajouté (index: ${client.id})`);
    demoRefresh();
    demoClearForm();
}

function demoUpdate() {
    const index = parseInt(document.getElementById('demoSelect').value);
    const nom = document.getElementById('demoNom').value.trim();
    const prenom = document.getElementById('demoPrenom').value.trim();
    const date = document.getElementById('demoDate').value;

    if (isNaN(index) || index < 0 || index >= clients.length) {
        logAction('❌ UPDATE: Erreur - Sélectionnez un client');
        return;
    }

    if (!nom || !prenom || !date) {
        logAction('❌ UPDATE: Erreur - Tous les champs sont obligatoires');
        return;
    }

    clients[index] = new Client(index, nom, prenom, date);
    
    logAction(`🔄 UPDATE: Client #${index} modifié`);
    demoRefresh();
}

function demoDelete() {
    const index = parseInt(document.getElementById('demoSelect').value);

    if (isNaN(index) || index < 0 || index >= clients.length) {
        logAction('❌ DELETE: Erreur - Sélectionnez un client');
        return;
    }

    const supprime = clients[index];
    clients.splice(index, 1);
    clients.forEach((c, i) => c.id = i);
    
    logAction(`🗑️ DELETE: Client "${supprime.prenom} ${supprime.nom}" supprimé`);
    demoRefresh();
    demoClearForm();
}

function demoClear() {
    clients.length = 0;
    logAction('🧹 CLEAR: Tous les clients effacés');
    demoRefresh();
}

function demoRefresh() {
    const select = document.getElementById('demoSelect');
    select.innerHTML = '<option value="">-- Choisir un client --</option>';
    
    clients.forEach((c, i) => {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `#${i} - ${c.prenom} ${c.nom}`;
        select.appendChild(option);
    });

    document.getElementById('demoCount').textContent = clients.length;

    const tbody = document.getElementById('demoTbody');
    if (clients.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="empty">Aucun client</td></tr>';
    } else {
        tbody.innerHTML = clients.map((c, i) => 
            `<tr onclick="demoSelectClient(${i})">
                <td>${i}</td>
                <td>${c.nom}</td>
                <td>${c.prenom}</td>
                <td>${c.date}</td>
            </tr>`
        ).join('');
    }
}

function demoSelectClient(index) {
    const client = clients[index];
    if (client) {
        document.getElementById('demoNom').value = client.nom;
        document.getElementById('demoPrenom').value = client.prenom;
        document.getElementById('demoDate').value = client.date;
        document.getElementById('demoSelect').value = index;
        logAction(`📋 READ: Client #${index} sélectionné`);
    }
}

function demoClearForm() {
    document.getElementById('demoNom').value = '';
    document.getElementById('demoPrenom').value = '';
    document.getElementById('demoDate').value = '';
    document.getElementById('demoSelect').value = '';
}

function logAction(message) {
    const log = document.getElementById('demoLog');
    if (!log) return;
    const time = new Date().toLocaleTimeString();
    const entry = document.createElement('li');
    entry.textContent = `[${time}] ${message}`;
    log.insertBefore(entry, log.firstChild);
    
    while (log.children.length > 15) {
        log.removeChild(log.lastChild);
    }
}

// ==================== NAVIGATION ====================

document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    navButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');

            navButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
        });
    });

    document.getElementById('demoDate').value = '2000-01-01';
    
    if (document.getElementById('demoLog')) {
        logAction('🎓 Bienvenue! Cliquez sur un composant pour voir les exemples.');
    }
});
