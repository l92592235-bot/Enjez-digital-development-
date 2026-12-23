import React from 'react';
import { Language, ShowcaseApp } from '../types';
import { AppLogo } from './AppLogo';

interface AppScreenMockupProps {
  app: ShowcaseApp;
  language: Language;
  variant?: 'home' | 'secondary' | 'detail';
  compact?: boolean;
}

interface ScreenContent {
  screenTitle: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  rows: { title: string; meta: string; value: string }[];
  bars: number[];
}

const getScreenContent = (
  app: ShowcaseApp,
  language: Language,
  variant: 'home' | 'secondary' | 'detail'
): ScreenContent => {
  const isSahara = app.id === 'sahara-rally';
  const isSofra = app.id === 'sofra-pos';
  const isMizan = app.id === 'mizan-erp';
  const isMaher = app.id === 'maher-home';
  const isShifa = app.id === 'shifa-care';
  const isMadrasa = app.id === 'madrasa-one';

  if (language === 'en') {
    switch (app.category) {
      case 'games':
        if (variant === 'secondary') {
          return {
            screenTitle: isSahara ? 'Driver Leaderboard' : 'Live Match Room',
            subtitle: 'Current season · Week 4',
            metricLabel: 'Top Score',
            metricValue: '12,480',
            bars: [55, 78, 64, 92, 84, 70],
            rows: [
              { title: '1st · Tariq Al-Mansour', meta: '14 consecutive wins', value: '12,480' },
              { title: '2nd · Nora Al-Subaie', meta: '12 wins', value: '11,920' },
              { title: '3rd · Faisal Al-Dosari', meta: '11 wins', value: '11,340' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isSahara ? 'Vehicle Garage' : 'Weekly Skill Stats',
            subtitle: 'Unlocked upgrades & levels',
            metricLabel: 'Completion',
            metricValue: '86%',
            bars: [42, 68, 86, 74, 90, 62],
            rows: [
              { title: isSahara ? 'Sand Suspension System' : 'Vocabulary Speed', meta: 'Level 5', value: 'Active' },
              { title: isSahara ? 'Sharp Turn Balance' : 'History & Trivia', meta: 'Level 4', value: '82%' },
              { title: isSahara ? 'Heavy Dune Tires' : 'Visual Memory', meta: 'Level 6', value: '94%' },
            ],
          };
        }
        return {
          screenTitle: 'Today’s Challenge',
          subtitle: '7-day active streak',
          metricLabel: 'Stages Cleared',
          metricValue: '42 / 60',
          bars: [60, 72, 48, 88, 95, 78],
          rows: [
            { title: 'Stage 43 · Bridge of Words', meta: 'Medium · 5 min', value: 'Play' },
            { title: 'Family Speed Round', meta: 'Group · 4 players', value: 'Open' },
            { title: 'Daily Glossary Pack', meta: 'Updated today', value: '+20' },
          ],
        };

      case 'restaurants':
        if (variant === 'secondary') {
          return {
            screenTitle: isSofra ? 'Kitchen Order Board' : 'Loyalty Card',
            subtitle: 'Live updates across stations',
            metricLabel: isSofra ? 'Avg Prep Time' : 'Collected Stamps',
            metricValue: isSofra ? '11 min' : '8 / 10',
            bars: [48, 70, 82, 66, 90, 74],
            rows: [
              { title: isSofra ? 'Table 04 · Mixed Grill Plate' : 'Oat Milk Latte · Medium', meta: 'Preparing', value: '04m' },
              { title: isSofra ? 'Table 11 · Burrata Salad' : 'Ethiopian Cold Brew', meta: 'Ready to serve', value: 'Done' },
              { title: isSofra ? 'Table 07 · Family Combo' : 'Double Flat White', meta: 'Just received', value: '01m' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: 'Most Ordered Items',
            subtitle: 'Weekly demand breakdown',
            metricLabel: 'Guest Rating',
            metricValue: '4.9 / 5',
            bars: [82, 95, 76, 68, 88, 79],
            rows: [
              { title: isSofra ? 'Wild Mushroom Risotto' : 'Ethiopia Guji Origin', meta: 'Evening favorite', value: '38%' },
              { title: isSofra ? 'Chargrilled Steak' : 'Specialty Cortado', meta: 'Top rated', value: '27%' },
              { title: isSofra ? 'Classic Tiramisu' : 'Iced Matcha Latte', meta: 'Fastest prep', value: '19%' },
            ],
          };
        }
        return {
          screenTitle: 'Featured Daily Menu',
          subtitle: 'Freshly crafted to order',
          metricLabel: 'Est. Pickup',
          metricValue: '8 min',
          bars: [50, 68, 92, 85, 70, 60],
          rows: [
            { title: 'V60 Ethiopia Yirgacheffe', meta: 'Floral & citrus notes', value: 'Hot / Iced' },
            { title: 'Natural Vanilla Latte', meta: 'Organic or oat milk', value: 'Custom' },
            { title: 'Butter Croissant', meta: 'Baked this morning', value: 'Fresh' },
          ],
        };

      case 'accounting':
        if (variant === 'secondary') {
          return {
            screenTitle: isMizan ? 'Expenses & Ledger' : 'Leave Approvals',
            subtitle: 'Monthly structured review',
            metricLabel: isMizan ? 'Budget Used' : 'Pending Items',
            metricValue: isMizan ? '64%' : '6 items',
            bars: [52, 64, 58, 72, 61, 68],
            rows: [
              { title: isMizan ? 'Main Warehouse Supplies' : 'Annual Leave · Salem Ali', meta: 'Reviewed', value: 'Approved' },
              { title: isMizan ? 'Operations & Maintenance' : 'Field Trip · Reem Khaled', meta: 'Awaiting sign-off', value: 'Review' },
              { title: isMizan ? 'Cloud Hosting Renewals' : 'Early Leave · Omar Fahad', meta: 'Completed', value: 'Approved' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isMizan ? 'Recurring Invoices' : 'Payroll & Contracts',
            subtitle: 'Archived & ready to export',
            metricLabel: 'Match Rate',
            metricValue: '99.4%',
            bars: [88, 92, 95, 90, 97, 94],
            rows: [
              { title: isMizan ? 'Invoice #INV-2041' : 'Engineering Dept.', meta: 'Al-Madar Group', value: 'Closed' },
              { title: isMizan ? 'Invoice #INV-2042' : 'Operations Dept.', meta: 'Al-Rowad Co.', value: 'Review' },
              { title: isMizan ? 'Invoice #INV-2043' : 'Annual Renewals', meta: 'Gulf Enterprises', value: 'Scheduled' },
            ],
          };
        }
        return {
          screenTitle: 'Daily Attendance Summary',
          subtitle: 'Unified view across departments',
          metricLabel: 'Attendance Today',
          metricValue: '96.5%',
          bars: [80, 92, 96, 94, 89, 97],
          rows: [
            { title: 'Staff checked in now', meta: 'On-site & remote', value: '128' },
            { title: 'Scheduled leave', meta: 'Approved by HR', value: '5' },
            { title: 'Upcoming renewals', meta: 'Within 30 days', value: '3' },
          ],
        };

      case 'services':
        if (variant === 'secondary') {
          return {
            screenTitle: isMaher ? 'Schedule Technician' : 'Field Job Dispatch',
            subtitle: 'Choose window & trade',
            metricLabel: 'Earliest Slot',
            metricValue: '45 min',
            bars: [44, 62, 75, 88, 70, 56],
            rows: [
              { title: isMaher ? 'Central AC Service' : 'Driver Khaled · North District', meta: 'Available now', value: 'Assign' },
              { title: isMaher ? 'Electrical Safety Check' : 'Driver Majed · Palms Area', meta: '3 nearby stops', value: 'Active' },
              { title: isMaher ? 'Office Deep Cleaning' : 'Driver Yahya · Downtown', meta: 'Free in 20 min', value: 'Queued' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isMaher ? 'Service & Warranty Log' : 'Delivery Metrics',
            subtitle: 'Verified history per visit',
            metricLabel: 'On-Time Rate',
            metricValue: '98.2%',
            bars: [90, 94, 96, 92, 98, 95],
            rows: [
              { title: isMaher ? 'Kitchen Plumbing Fix' : 'Avg Trip Duration', meta: 'Covered until Dec', value: '24 min' },
              { title: isMaher ? 'Lighting Fixtures Setup' : 'First-Attempt Rate', meta: 'Rated 5.0', value: '97%' },
              { title: isMaher ? 'Annual Pump Check' : 'Stops Completed Today', meta: 'Closed smoothly', value: '142' },
            ],
          };
        }
        return {
          screenTitle: 'Active Delivery Routes',
          subtitle: 'Live stop-by-stop status',
          metricLabel: 'Parcels En Route',
          metricValue: '34 jobs',
          bars: [68, 82, 74, 90, 66, 78],
          rows: [
            { title: 'Order #8821 · East Zone', meta: '2.4 km remaining', value: 'En route' },
            { title: 'Order #8824 · Business Hub', meta: 'Ready for handoff', value: 'Arrived' },
            { title: 'Order #8829 · Diplomatic Quarter', meta: 'Signed & verified', value: 'Done' },
          ],
        };

      case 'health':
        if (variant === 'secondary') {
          return {
            screenTitle: isShifa ? 'Clinics & Specialists' : 'Weekly Workout Plan',
            subtitle: 'Structured upcoming sessions',
            metricLabel: isShifa ? 'Next Visit' : 'This Week',
            metricValue: isShifa ? 'Tuesday' : '4 / 5',
            bars: [62, 76, 84, 70, 92, 68],
            rows: [
              { title: isShifa ? 'Dr. Munira Al-Ali · Internal' : 'Upper Body Strength', meta: '10:30 AM', value: 'Booked' },
              { title: isShifa ? 'Physiotherapy Session' : 'Easy Run & Recovery', meta: 'Thursday · 4:00 PM', value: 'Planned' },
              { title: isShifa ? 'Vision Check Follow-up' : 'Mobility & Stretch', meta: 'Next Sunday', value: 'Open' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isShifa ? 'Medical Records' : 'Monthly Consistency',
            subtitle: 'Clean 30-day summary',
            metricLabel: isShifa ? 'Reports Saved' : 'Streak Rate',
            metricValue: isShifa ? '12 files' : '91%',
            bars: [74, 82, 86, 80, 94, 91],
            rows: [
              { title: isShifa ? 'Annual Wellness Panel' : 'Daily Steps Goal', meta: 'Within normal range', value: 'Done' },
              { title: isShifa ? 'Sleep Quality Trend' : 'Hydration Average', meta: '7h 15m avg', value: 'Great' },
              { title: isShifa ? 'Follow-up Reminders' : 'Active Minutes', meta: 'No urgent alerts', value: '52m' },
            ],
          };
        }
        return {
          screenTitle: 'Daily Wellness Summary',
          subtitle: 'Calm habits & activity goals',
          metricLabel: 'Steps Today',
          metricValue: '9,450',
          bars: [58, 74, 82, 95, 78, 86],
          rows: [
            { title: 'Daily Hydration', meta: '6 of 8 glasses', value: '75%' },
            { title: 'Workout Time', meta: 'Cardio & strength', value: '45m' },
            { title: 'Sleep Duration', meta: 'Last night', value: '7.2h' },
          ],
        };

      case 'education':
        if (variant === 'secondary') {
          return {
            screenTitle: isMadrasa ? 'Homework & Projects' : 'Smart Flashcards',
            subtitle: 'Sorted by nearest deadline',
            metricLabel: isMadrasa ? 'Completed Tasks' : 'Cards Mastered',
            metricValue: isMadrasa ? '14 / 16' : '128 / 150',
            bars: [70, 84, 78, 92, 88, 95],
            rows: [
              { title: isMadrasa ? 'Biology Lab · Cell Structure' : 'Laws of Motion · Physics', meta: 'Due tomorrow', value: 'Ready' },
              { title: isMadrasa ? 'Math Worksheet #8' : 'Calculus Derivatives', meta: 'In progress', value: '80%' },
              { title: isMadrasa ? 'Literature Reading' : 'Core Coding Terms', meta: 'Finished today', value: 'Done' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isMadrasa ? 'Attendance & Progress' : 'Weekly Focus Stats',
            subtitle: 'Term-to-date overview',
            metricLabel: isMadrasa ? 'Attendance Rate' : 'Weekly Hours',
            metricValue: isMadrasa ? '97%' : '18.5h',
            bars: [64, 78, 88, 82, 95, 92],
            rows: [
              { title: 'Mathematics & Logic', meta: 'Steady improvement', value: '92%' },
              { title: 'Sciences & Labs', meta: 'All labs submitted', value: '88%' },
              { title: 'Languages & Writing', meta: 'Consistent mastery', value: '94%' },
            ],
          };
        }
        return {
          screenTitle: 'Daily Study Planner',
          subtitle: 'Balanced sessions before exams',
          metricLabel: 'Today’s Blocks',
          metricValue: '4 sessions',
          bars: [54, 72, 85, 90, 68, 80],
          rows: [
            { title: '09:00 · Math Revision', meta: '45m focus + 10m break', value: 'Done' },
            { title: '11:00 · Modern Physics Notes', meta: 'Flashcard review', value: 'Next' },
            { title: '16:00 · Practice Mock Exam', meta: 'Midterm prep', value: 'Planned' },
          ],
        };
    }
  }

  if (language === 'fr') {
    switch (app.category) {
      case 'games':
        if (variant === 'secondary') {
          return {
            screenTitle: isSahara ? 'Classement pilotes' : 'Salon en direct',
            subtitle: 'Saison en cours · Semaine 4',
            metricLabel: 'Meilleur score',
            metricValue: '12 480',
            bars: [55, 78, 64, 92, 84, 70],
            rows: [
              { title: '1er · Tariq Al-Mansour', meta: '14 victoires d’affilée', value: '12 480' },
              { title: '2e · Nora Al-Subaie', meta: '12 victoires', value: '11 920' },
              { title: '3e · Faisal Al-Dosari', meta: '11 victoires', value: '11 340' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isSahara ? 'Atelier véhicules' : 'Progrès hebdomadaires',
            subtitle: 'Niveaux et améliorations actifs',
            metricLabel: 'Progression',
            metricValue: '86%',
            bars: [42, 68, 86, 74, 90, 62],
            rows: [
              { title: isSahara ? 'Suspension sable' : 'Vitesse lexicale', meta: 'Niveau 5', value: 'Actif' },
              { title: isSahara ? 'Équilibre en virage' : 'Culture et histoire', meta: 'Niveau 4', value: '82%' },
              { title: isSahara ? 'Pneus dunes' : 'Mémoire visuelle', meta: 'Niveau 6', value: '94%' },
            ],
          };
        }
        return {
          screenTitle: 'Défi du jour',
          subtitle: 'Série active de 7 jours',
          metricLabel: 'Étapes réussies',
          metricValue: '42 / 60',
          bars: [60, 72, 48, 88, 95, 78],
          rows: [
            { title: 'Étape 43 · Pont des mots', meta: 'Moyen · 5 min', value: 'Jouer' },
            { title: 'Manche famille rapide', meta: 'Groupe · 4 joueurs', value: 'Ouvert' },
            { title: 'Lexique quotidien', meta: 'Mis à jour aujourd’hui', value: '+20' },
          ],
        };

      case 'restaurants':
        if (variant === 'secondary') {
          return {
            screenTitle: isSofra ? 'Écran cuisine' : 'Carte fidélité',
            subtitle: 'Mises à jour en direct',
            metricLabel: isSofra ? 'Temps moyen' : 'Tampons gagnés',
            metricValue: isSofra ? '11 min' : '8 / 10',
            bars: [48, 70, 82, 66, 90, 74],
            rows: [
              { title: isSofra ? 'Table 04 · Grillades mixtes' : 'Latte avoine · Moyen', meta: 'En cours', value: '04m' },
              { title: isSofra ? 'Table 11 · Salade burrata' : 'Cold brew Éthiopie', meta: 'Prêt à servir', value: 'Prêt' },
              { title: isSofra ? 'Table 07 · Menu famille' : 'Double flat white', meta: 'Reçu à l’instant', value: '01m' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: 'Plats les plus demandés',
            subtitle: 'Tendances de la semaine',
            metricLabel: 'Note clients',
            metricValue: '4.9 / 5',
            bars: [82, 95, 76, 68, 88, 79],
            rows: [
              { title: isSofra ? 'Risotto champignons' : 'Origine Guji Éthiopie', meta: 'Favori du soir', value: '38%' },
              { title: isSofra ? 'Steak grillé au feu' : 'Cortado spécial', meta: 'Très bien noté', value: '27%' },
              { title: isSofra ? 'Tiramisu classique' : 'Matcha latte glacé', meta: 'Service rapide', value: '19%' },
            ],
          };
        }
        return {
          screenTitle: 'Carte du jour',
          subtitle: 'Préparation fraîche à la demande',
          metricLabel: 'Retrait estimé',
          metricValue: '8 min',
          bars: [50, 68, 92, 85, 70, 60],
          rows: [
            { title: 'V60 Éthiopie Yirgacheffe', meta: 'Notes florales', value: 'Chaud / Froid' },
            { title: 'Latte vanille naturelle', meta: 'Lait bio ou avoine', value: 'Sur mesure' },
            { title: 'Croissant au beurre', meta: 'Cuit ce matin', value: 'Dispo' },
          ],
        };

      case 'accounting':
        if (variant === 'secondary') {
          return {
            screenTitle: isMizan ? 'Charges et écritures' : 'Validations congés',
            subtitle: 'Revue mensuelle structurée',
            metricLabel: isMizan ? 'Budget utilisé' : 'En attente',
            metricValue: isMizan ? '64%' : '6 dossiers',
            bars: [52, 64, 58, 72, 61, 68],
            rows: [
              { title: isMizan ? 'Approvisionnement dépôt' : 'Congé annuel · Salem Ali', meta: 'Vérifié', value: 'Validé' },
              { title: isMizan ? 'Maintenance et services' : 'Mission · Reem Khaled', meta: 'À signer', value: 'Revue' },
              { title: isMizan ? 'Hébergement cloud' : 'Absence · Omar Fahad', meta: 'Clôturé', value: 'Validé' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isMizan ? 'Factures récurrentes' : 'Paie et contrats',
            subtitle: 'Archivé et exportable',
            metricLabel: 'Conformité',
            metricValue: '99.4%',
            bars: [88, 92, 95, 90, 97, 94],
            rows: [
              { title: isMizan ? 'Facture #INV-2041' : 'Pôle technique', meta: 'Groupe Al-Madar', value: 'Clôturée' },
              { title: isMizan ? 'Facture #INV-2042' : 'Pôle opérations', meta: 'Al-Rowad Co.', value: 'Revue' },
              { title: isMizan ? 'Facture #INV-2043' : 'Renouvellements', meta: 'Gulf Enterprises', value: 'Planifiée' },
            ],
          };
        }
        return {
          screenTitle: 'Présences du jour',
          subtitle: 'Vue globale des équipes',
          metricLabel: 'Taux de présence',
          metricValue: '96.5%',
          bars: [80, 92, 96, 94, 89, 97],
          rows: [
            { title: 'Employés présents', meta: 'Sur site et distance', value: '128' },
            { title: 'Congés planifiés', meta: 'Validés par RH', value: '5' },
            { title: 'Contrats à renouveler', meta: 'Sous 30 jours', value: '3' },
          ],
        };

      case 'services':
        if (variant === 'secondary') {
          return {
            screenTitle: isMaher ? 'Planifier un artisan' : 'Répartition courses',
            subtitle: 'Créneau et spécialité',
            metricLabel: 'Prochain créneau',
            metricValue: '45 min',
            bars: [44, 62, 75, 88, 70, 56],
            rows: [
              { title: isMaher ? 'Climatisation centrale' : 'Livreur Khaled · Nord', meta: 'Disponible', value: 'Affecter' },
              { title: isMaher ? 'Contrôle électrique' : 'Livreur Majed · Centre', meta: '3 arrêts proches', value: 'Actif' },
              { title: isMaher ? 'Nettoyage bureaux' : 'Livreur Yahya · Sud', meta: 'Libre dans 20 min', value: 'En file' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isMaher ? 'Historique et garantie' : 'Indicateurs livraison',
            subtitle: 'Suivi complet des visites',
            metricLabel: 'Ponctualité',
            metricValue: '98.2%',
            bars: [90, 94, 96, 92, 98, 95],
            rows: [
              { title: isMaher ? 'Plomberie cuisine' : 'Durée moyenne', meta: 'Garantie jusqu’en déc.', value: '24 min' },
              { title: isMaher ? 'Pose éclairage' : 'Livré au 1er essai', meta: 'Note 5.0', value: '97%' },
              { title: isMaher ? 'Contrôle pompe' : 'Arrêts terminés', meta: 'Clôturé', value: '142' },
            ],
          };
        }
        return {
          screenTitle: 'Tournées en cours',
          subtitle: 'Suivi étape par étape',
          metricLabel: 'Colis en route',
          metricValue: '34 courses',
          bars: [68, 82, 74, 90, 66, 78],
          rows: [
            { title: 'Commande #8821 · Est', meta: '2.4 km restants', value: 'En route' },
            { title: 'Commande #8824 · Affaires', meta: 'Remise en cours', value: 'Arrivé' },
            { title: 'Commande #8829 · Centre', meta: 'Confirmé et signé', value: 'Livré' },
          ],
        };

      case 'health':
        if (variant === 'secondary') {
          return {
            screenTitle: isShifa ? 'Médecins et cliniques' : 'Plan d’entraînement',
            subtitle: 'Séances à venir',
            metricLabel: isShifa ? 'Prochain RDV' : 'Cette semaine',
            metricValue: isShifa ? 'Mardi' : '4 / 5',
            bars: [62, 76, 84, 70, 92, 68],
            rows: [
              { title: isShifa ? 'Dr. Munira Al-Ali · Interne' : 'Renforcement haut', meta: '10h30', value: 'Confirmé' },
              { title: isShifa ? 'Séance kinésithérapie' : 'Course légère', meta: 'Jeudi · 16h00', value: 'Planifié' },
              { title: isShifa ? 'Contrôle ophtalmo' : 'Mobilité et étirements', meta: 'Dimanche prochain', value: 'Libre' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isShifa ? 'Dossier médical' : 'Régularité mensuelle',
            subtitle: 'Bilan clair sur 30 jours',
            metricLabel: isShifa ? 'Comptes rendus' : 'Régularité',
            metricValue: isShifa ? '12 fichiers' : '91%',
            bars: [74, 82, 86, 80, 94, 91],
            rows: [
              { title: isShifa ? 'Bilan annuel complet' : 'Objectif pas quotidiens', meta: 'Valeurs normales', value: 'Fait' },
              { title: isShifa ? 'Qualité du sommeil' : 'Hydratation moyenne', meta: '7h15 en moyenne', value: 'Top' },
              { title: isShifa ? 'Rappels de suivi' : 'Minutes actives', meta: 'Aucune alerte', value: '52m' },
            ],
          };
        }
        return {
          screenTitle: 'Résumé bien-être',
          subtitle: 'Habitudes douces et régulières',
          metricLabel: 'Pas du jour',
          metricValue: '9 450',
          bars: [58, 74, 82, 95, 78, 86],
          rows: [
            { title: 'Hydratation', meta: '6 verres sur 8', value: '75%' },
            { title: 'Temps d’effort', meta: 'Cardio et force', value: '45m' },
            { title: 'Durée de sommeil', meta: 'Nuit dernière', value: '7.2h' },
          ],
        };

      case 'education':
        if (variant === 'secondary') {
          return {
            screenTitle: isMadrasa ? 'Devoirs et projets' : 'Fiches mémoire',
            subtitle: 'Classés par échéance',
            metricLabel: isMadrasa ? 'Tâches faites' : 'Fiches maîtrisées',
            metricValue: isMadrasa ? '14 / 16' : '128 / 150',
            bars: [70, 84, 78, 92, 88, 95],
            rows: [
              { title: isMadrasa ? 'TP Biologie · La cellule' : 'Lois du mouvement', meta: 'Pour demain', value: 'Prêt' },
              { title: isMadrasa ? 'Fiche Maths #8' : 'Dérivées et calcul', meta: 'En cours', value: '80%' },
              { title: isMadrasa ? 'Lecture littérature' : 'Bases programmation', meta: 'Terminé', value: 'Fait' },
            ],
          };
        }
        if (variant === 'detail') {
          return {
            screenTitle: isMadrasa ? 'Assiduité et progrès' : 'Statistiques de focus',
            subtitle: 'Suivi du trimestre',
            metricLabel: isMadrasa ? 'Présence' : 'Heures / semaine',
            metricValue: isMadrasa ? '97%' : '18.5h',
            bars: [64, 78, 88, 82, 95, 92],
            rows: [
              { title: 'Mathématiques', meta: 'Progrès constants', value: '92%' },
              { title: 'Sciences et TP', meta: 'Tous validés', value: '88%' },
              { title: 'Langues et rédaction', meta: 'Maîtrise solide', value: '94%' },
            ],
          };
        }
        return {
          screenTitle: 'Planning d’étude',
          subtitle: 'Sessions équilibrées avant examens',
          metricLabel: 'Blocs du jour',
          metricValue: '4 sessions',
          bars: [54, 72, 85, 90, 68, 80],
          rows: [
            { title: '09h00 · Révision Maths', meta: '45m focus + 10m pause', value: 'Fait' },
            { title: '11h00 · Fiches Physique', meta: 'Mémorisation rapide', value: 'Suivant' },
            { title: '16h00 · Examen blanc', meta: 'Préparation partiel', value: 'Prévu' },
          ],
        };
    }
  }

  // Default Arabic ('ar')
  switch (app.category) {
    case 'games':
      if (variant === 'secondary') {
        return {
          screenTitle: isSahara ? 'ترتيب المتسابقين' : 'غرفة التحدي المباشر',
          subtitle: 'الموسم الحالي · الأسبوع الرابع',
          metricLabel: 'النقاط المسجلة',
          metricValue: '12,480',
          bars: [55, 78, 64, 92, 84, 70],
          rows: [
            { title: 'المتسابق الأول · طارق المنصور', meta: '14 فوزاً متتالياً', value: '12,480' },
            { title: 'المركز الثاني · نورة السبيعي', meta: '12 فوزاً', value: '11,920' },
            { title: 'المركز الثالث · فيصل الدوسري', meta: '11 فوزاً', value: '11,340' },
          ],
        };
      }
      if (variant === 'detail') {
        return {
          screenTitle: isSahara ? 'ورشة تجهيز المركبات' : 'إحصاءات المهارة اليومية',
          subtitle: 'التطويرات والمستويات المفتوحة',
          metricLabel: 'نسبة الإنجاز',
          metricValue: '86%',
          bars: [42, 68, 86, 74, 90, 62],
          rows: [
            { title: isSahara ? 'نظام التعليق الرملي' : 'سرعة البديهة اللغوية', meta: 'المستوى 5', value: 'مفعّل' },
            { title: isSahara ? 'توازن المنعطفات الحادة' : 'تحديات التاريخ والأدب', meta: 'المستوى 4', value: '82%' },
            { title: isSahara ? 'عجلات الكثبان الثقيلة' : 'الذاكرة البصرية', meta: 'المستوى 6', value: '94%' },
          ],
        };
      }
      return {
        screenTitle: 'تحدي اليوم الجديد',
        subtitle: 'سلسلة إنجاز 7 أيام متواصلة',
        metricLabel: 'المراحل المكتملة',
        metricValue: '42 / 60',
        bars: [60, 72, 48, 88, 95, 78],
        rows: [
          { title: 'المرحلة 43 · جسر القوافي', meta: 'متوسط · 5 دقائق', value: 'ابدأ' },
          { title: 'تحدي السرعة العائلي', meta: 'جماعي · 4 لاعبين', value: 'مفتوح' },
          { title: 'معجم الكلمات النادرة', meta: 'تحديث اليوم', value: '+20' },
        ],
      };

    case 'restaurants':
      if (variant === 'secondary') {
        return {
          screenTitle: isSofra ? 'لوحة تحضير المطبخ' : 'بطاقة الولاء والمكافآت',
          subtitle: 'تحديث مباشر للطلبات الجارية',
          metricLabel: isSofra ? 'متوسط التحضير' : 'الأختام المجمعة',
          metricValue: isSofra ? '11 د' : '8 / 10',
          bars: [48, 70, 82, 66, 90, 74],
          rows: [
            { title: isSofra ? 'طاولة 04 · طبق مشاوي مشكلة' : 'لاتيه محمّص وسط · لوز', meta: 'قيد التحضير', value: '04 د' },
            { title: isSofra ? 'طاولة 11 · سلطة بوراتا طازجة' : 'كولد برو إثيوبي', meta: 'جاهز للتقديم', value: 'تم' },
            { title: isSofra ? 'طاولة 07 · طلب عائلي' : 'فلات وايت مزدوج', meta: 'جديد الآن', value: '01 د' },
          ],
        };
      }
      if (variant === 'detail') {
        return {
          screenTitle: 'الأصناف الأكثر طلباً',
          subtitle: 'مقارنة الأداء الأسبوعي',
          metricLabel: 'رضا الضيوف',
          metricValue: '4.9 / 5',
          bars: [82, 95, 76, 68, 88, 79],
          rows: [
            { title: isSofra ? 'ريزوتو الفطر البري' : 'محصول إثيوبيا قوجي', meta: 'الطلب الأعلى مساءً', value: '38%' },
            { title: isSofra ? 'ستيك مشوي على الفحم' : 'كورتادو مختص', meta: 'تقييم ممتاز', value: '27%' },
            { title: isSofra ? 'تيراميسو كلاسيكي' : 'ماتشا لاتيه بارد', meta: 'الأسرع تحضيراً', value: '19%' },
          ],
        };
      }
      return {
        screenTitle: 'قائمة اليوم المختارة',
        subtitle: 'تحضير طازج يومياً حسب الطلب',
        metricLabel: 'وقت الاستلام المتوقع',
        metricValue: '8 دقائق',
        bars: [50, 68, 92, 85, 70, 60],
        rows: [
          { title: 'V60 إثيوبيا ييرغاتشيف', meta: 'إيحاءات زهرية وفاكهية', value: 'حار / بارد' },
          { title: 'لاتيه الفانيلا الطبيعية', meta: 'حليب عضوي أو شوفان', value: 'مخصص' },
          { title: 'كرواسون الزبدة الفرنسي', meta: 'مخبوز صباح اليوم', value: 'متوفر' },
        ],
      };

    case 'accounting':
      if (variant === 'secondary') {
        return {
          screenTitle: isMizan ? 'القيود والمصروفات' : 'طلبات الإجازات والموافقات',
          subtitle: 'مراجعة إدارية شهرية منظمة',
          metricLabel: isMizan ? 'الميزانية المستهلكة' : 'طلبات معلقة',
          metricValue: isMizan ? '64%' : '6 طلبات',
          bars: [52, 64, 58, 72, 61, 68],
          rows: [
            { title: isMizan ? 'مشتريات المستودع الرئيسي' : 'إجازة سنوية · سالم العلي', meta: 'تمت المراجعة', value: 'معتمد' },
            { title: isMizan ? 'مصروفات التشغيل والصيانة' : 'مهمة عمل · ريم خالد', meta: 'بانتظار الاعتماد', value: 'مراجعة' },
            { title: isMizan ? 'عقود الخدمات السحابية' : 'استئذان مسائي · عمر فهد', meta: 'مكتمل', value: 'معتمد' },
          ],
        };
      }
      if (variant === 'detail') {
        return {
          screenTitle: isMizan ? 'حالة الفواتير الدورية' : 'مسير الرواتب والعقود',
          subtitle: 'سجل محفوظ وقابل للتصدير',
          metricLabel: 'دقة المطابقة',
          metricValue: '99.4%',
          bars: [88, 92, 95, 90, 97, 94],
          rows: [
            { title: isMizan ? 'فاتورة #INV-2041' : 'قسم التقنية والتطوير', meta: 'مجموعة المدار', value: 'مغلقة' },
            { title: isMizan ? 'فاتورة #INV-2042' : 'قسم المبيعات والعمليات', meta: 'شركة الرواد', value: 'مراجعة' },
            { title: isMizan ? 'فاتورة #INV-2043' : 'تجديد العقود السنوية', meta: 'مؤسسة الخليج', value: 'مجدول' },
          ],
        };
      }
      return {
        screenTitle: 'ملخص الفريق والحضور اليومي',
        subtitle: 'نظرة شاملة لجميع الأقسام',
        metricLabel: 'نسبة الالتزام اليوم',
        metricValue: '96.5%',
        bars: [80, 92, 96, 94, 89, 97],
        rows: [
          { title: 'الموظفون الحاضرون الآن', meta: 'دوام مكتبي وعن بُعد', value: '128' },
          { title: 'في إجازة رسمية مجدولة', meta: 'معتمد من الإدارة', value: '5' },
          { title: 'عقود تقترب من التجديد', meta: 'خلال 30 يوماً', value: '3' },
        ],
      };

    case 'services':
      if (variant === 'secondary') {
        return {
          screenTitle: isMaher ? 'جدولة زيارة فنية' : 'توزيع الطلبات الميدانية',
          subtitle: 'اختيار الموعد ونطاق الخدمة',
          metricLabel: 'أقرب موعد متاح',
          metricValue: 'خلال 45 د',
          bars: [44, 62, 75, 88, 70, 56],
          rows: [
            { title: isMaher ? 'صيانة التكييف المركزي' : 'المندوب خالد · حي الياسمين', meta: 'متاح الآن', value: 'تعيين' },
            { title: isMaher ? 'فحص التمديدات الكهربائية' : 'المندوب ماجد · حي النخيل', meta: '3 محطات قريبة', value: 'نشط' },
            { title: isMaher ? 'تنظيف عميق للمكاتب' : 'المندوب يحيى · الوسط', meta: 'متاح بعد 20 د', value: 'مجدول' },
          ],
        };
      }
      if (variant === 'detail') {
        return {
          screenTitle: isMaher ? 'سجل الصيانة والضمان' : 'مؤشرات سرعة التوصيل',
          subtitle: 'توثيق كامل لكل عملية',
          metricLabel: 'معدل الإنجاز في الوقت',
          metricValue: '98.2%',
          bars: [90, 94, 96, 92, 98, 95],
          rows: [
            { title: isMaher ? 'صيانة السباكة · المطبخ' : 'متوسط زمن الرحلة', meta: 'الضمان سارٍ حتى ديسمبر', value: '24 د' },
            { title: isMaher ? 'تركيب وحدات إضاءة' : 'نسبة التسليم الأول', meta: 'تقييم 5.0', value: '97%' },
            { title: isMaher ? 'فحص سنوي للمضخات' : 'عدد المحطات اليوم', meta: 'تم الإغلاق بنجاح', value: '142' },
          ],
        };
      }
      return {
        screenTitle: 'الرحلات والشحنات الجارية',
        subtitle: 'تحديث لحظي لمسار كل طلب',
        metricLabel: 'الشحنات قيد التوصيل',
        metricValue: '34 شحنة',
        bars: [68, 82, 74, 90, 66, 78],
        rows: [
          { title: 'شحنة #8821 · شرق المدينة', meta: 'المسافة المتبقية 2.4 كم', value: 'في الطريق' },
          { title: 'شحنة #8824 · المنطقة التجارية', meta: 'بانتظار الاستلام', value: 'وصل' },
          { title: 'شحنة #8829 · الحي الدبلوماسي', meta: 'تم تأكيد التسليم', value: 'مكتمل' },
        ],
      };

    case 'health':
      if (variant === 'secondary') {
        return {
          screenTitle: isShifa ? 'حجز العيادات والأطباء' : 'جدول التمارين الأسبوعي',
          subtitle: 'مواعيد وجلسات منتظمة',
          metricLabel: isShifa ? 'الموعد القادم' : 'جلسات هذا الأسبوع',
          metricValue: isShifa ? 'الثلاثاء' : '4 / 5',
          bars: [62, 76, 84, 70, 92, 68],
          rows: [
            { title: isShifa ? 'د. منيرة العلي · باطنية' : 'تمارين المقاومة العلوية', meta: '10:30 صباحاً', value: 'مؤكد' },
            { title: isShifa ? 'جلسة علاج طبيعي' : 'جري خفيف واستشفاء', meta: 'الخميس · 4:00 م', value: 'مجدول' },
            { title: isShifa ? 'متابعة فحص النظر' : 'مرونة وإطالة شاملة', meta: 'الأحد القادم', value: 'متاح' },
          ],
        };
      }
      if (variant === 'detail') {
        return {
          screenTitle: isShifa ? 'السجل الطبي والتقارير' : 'مؤشر الالتزام الشهري',
          subtitle: 'ملخص منظم لآخر 30 يوماً',
          metricLabel: isShifa ? 'التقارير المضافة' : 'نسبة الالتزام',
          metricValue: isShifa ? '12 تقريراً' : '91%',
          bars: [74, 82, 86, 80, 94, 91],
          rows: [
            { title: isShifa ? 'فحص دوري شامل' : 'هدف الخطوات اليومي', meta: 'قراءات ضمن الطبيعي', value: 'مكتمل' },
            { title: isShifa ? 'مؤشر جودة النوم' : 'معدل شرب الماء', meta: '7 ساعات و15 دقيقة', value: 'ممتاز' },
            { title: isShifa ? 'تنبيهات المراجعة' : 'متوسط النشاط النشط', meta: 'لا توجد تنبيهات عاجلة', value: '52 د' },
          ],
        };
      }
      return {
        screenTitle: 'ملخص النشاط والعادات اليومية',
        subtitle: 'متابعة متوازنة ومريحة للعين',
        metricLabel: 'خطوات اليوم',
        metricValue: '9,450',
        bars: [58, 74, 82, 95, 78, 86],
        rows: [
          { title: 'شرب الماء اليومي', meta: '6 من أصل 8 أكواب', value: '75%' },
          { title: 'مدة التمرين المنجزة', meta: 'كارديو ومقاومة', value: '45 د' },
          { title: 'متوسط جودة النوم', meta: 'الليلة الماضية', value: '7.2 س' },
        ],
      };

    case 'education':
      if (variant === 'secondary') {
        return {
          screenTitle: isMadrasa ? 'الواجبات والمشاريع' : 'بطاقات الاستذكار السريع',
          subtitle: 'مرتبة حسب أقرب موعد مراجعة',
          metricLabel: isMadrasa ? 'المهام المنجزة' : 'بطاقات متقنة',
          metricValue: isMadrasa ? '14 / 16' : '128 / 150',
          bars: [70, 84, 78, 92, 88, 95],
          rows: [
            { title: isMadrasa ? 'مشروع العلوم · الخلية' : 'قوانين الحركة · فيزياء', meta: 'موعد التسليم غداً', value: 'جاهز' },
            { title: isMadrasa ? 'ورقة عمل الرياضيات' : 'مفاهيم التفاضل والتكامل', meta: 'قيد المراجعة', value: '80%' },
            { title: isMadrasa ? 'قراءة الأدب العربي' : 'مصطلحات البرمجة الأساسية', meta: 'مكتمل اليوم', value: 'تم' },
          ],
        };
      }
      if (variant === 'detail') {
        return {
          screenTitle: isMadrasa ? 'تقرير الحضور والتحصيل' : 'إحصاءات ساعات التركيز',
          subtitle: 'قياس التطور خلال الفصل الدراسي',
          metricLabel: isMadrasa ? 'معدل الحضور' : 'ساعات الأسبوع',
          metricValue: isMadrasa ? '97%' : '18.5 س',
          bars: [64, 78, 88, 82, 95, 92],
          rows: [
            { title: 'الرياضيات والتحليل', meta: 'تقدم ملحوظ هذا الشهر', value: '92%' },
            { title: 'العلوم والمختبرات', meta: 'جميع التجارب مكتملة', value: '88%' },
            { title: 'اللغة العربية والإنجليزية', meta: 'أداء ثابت وممتاز', value: '94%' },
          ],
        };
      }
      return {
        screenTitle: 'مخطط الدراسة والاختبارات',
        subtitle: 'ترتيب مرن للمواد حسب الأولوية',
        metricLabel: 'جلسات اليوم',
        metricValue: '4 جلسات',
        bars: [54, 72, 85, 90, 68, 80],
        rows: [
          { title: '09:00 · مراجعة الرياضيات', meta: '45 دقيقة تركيز + 10 راحة', value: 'مكتمل' },
          { title: '11:00 · ملخص الفيزياء الحديثة', meta: 'بطاقات استذكار سريعة', value: 'القادم' },
          { title: '16:00 · حل اختبار تجريبي', meta: 'التحضير للاختبار النصفي', value: 'مجدول' },
        ],
      };
  }
};

export const AppScreenMockup: React.FC<AppScreenMockupProps> = ({
  app,
  language,
  variant = 'home',
  compact = false,
}) => {
  const content = getScreenContent(app, language, variant);

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center ${app.surfaceClass} ${
        compact ? 'p-4 sm:p-5' : 'p-6 sm:p-8'
      } overflow-hidden select-none`}
    >
      <div className="w-full max-w-[380px] bg-white rounded-[20px] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.16)] border border-slate-200/80 overflow-hidden flex flex-col">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <AppLogo variant={app.logoVariant} size="sm" className="!w-7 !h-7 !rounded-lg" />
            <div className="min-w-0 text-start">
              <div className="text-[11px] font-bold text-slate-900 truncate">
                {content.screenTitle}
              </div>
              <div className="text-[10px] text-slate-500 truncate">{content.subtitle}</div>
            </div>
          </div>
          <div
            className="text-[10px] font-semibold truncate max-w-[90px]"
            style={{ color: app.accentHex }}
          >
            {app.name[language]}
          </div>
        </div>

        <div className="px-4 py-3 bg-slate-50/70 flex items-end justify-between gap-4 border-b border-slate-100">
          <div className="text-start">
            <div className="text-[10px] text-slate-500">{content.metricLabel}</div>
            <div className="text-lg font-extrabold text-slate-900 tabular-nums leading-tight mt-0.5">
              {content.metricValue}
            </div>
          </div>
          <div className="flex items-end gap-1.5 h-10" aria-hidden="true">
            {content.bars.map((height, i) => (
              <div
                key={i}
                className="w-2.5 rounded-t-sm"
                style={{
                  height: `${Math.max(22, height)}%`,
                  backgroundColor: app.accentHex,
                  opacity: i === content.bars.length - 2 ? 1 : 0.35 + i * 0.08,
                }}
              />
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100 px-4">
          {content.rows.slice(0, compact ? 2 : 3).map((row, idx) => (
            <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
              <div className="min-w-0 text-start">
                <div className="text-[11px] font-semibold text-slate-800 truncate">
                  {row.title}
                </div>
                <div className="text-[10px] text-slate-500 truncate">{row.meta}</div>
              </div>
              <span
                className="text-[10px] font-bold tabular-nums shrink-0"
                style={{ color: app.accentHex }}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
