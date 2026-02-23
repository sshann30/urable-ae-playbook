import { Routes } from '@angular/router';
import { Main } from './layout/main/main';
import { Welcome } from './pages/welcome/welcome';
import { Onboarding } from './pages/onboarding/onboarding';
import { Training } from './pages/training/training';
import { Product } from './pages/product/product';
import { Plans } from './pages/plans/plans';
import { Customers } from './pages/customers/customers';
import { Funnel } from './pages/funnel/funnel';
import { Competitors } from './pages/competitors/competitors';
import { Scripts } from './pages/scripts/scripts';
import { Demo } from './pages/demo/demo';
import { Objections } from './pages/objections/objections';
import { Cadence } from './pages/cadence/cadence';
import { Followup } from './pages/followup/followup';
import { Resources } from './pages/resources/resources';

export const routes: Routes = [
  {
    path: '',
    component: Main,
    children: [
      { path: '', redirectTo: 'welcome', pathMatch: 'full' },
      { path: 'welcome', component: Welcome },
      { path: 'onboarding', component: Onboarding },
      { path: 'training', component: Training },
      { path: 'product', component: Product },
      { path: 'plans', component: Plans },
      { path: 'customers', component: Customers },
      { path: 'funnel', component: Funnel },
      { path: 'competitors', component: Competitors },
      { path: 'scripts', component: Scripts },
      { path: 'demo', component: Demo },
      { path: 'objections', component: Objections },
      { path: 'cadence', component: Cadence },
      { path: 'followup', component: Followup },
      { path: 'resources', component: Resources },
    ],
  },
];
