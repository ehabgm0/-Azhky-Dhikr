import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { TermsOfUseComponent } from './components/terms-of-use/terms-of-use.component';

export const APP_ROUTES: Routes = [
  { path: '', component: HomeComponent, title: 'أذكى ذكر | الرئيسية' },
  { path: 'privacy', component: PrivacyPolicyComponent, title: 'سياسة الخصوصية | أذكى ذكر' },
  { path: 'terms', component: TermsOfUseComponent, title: 'شروط الاستخدام | أذكى ذكر' },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
