import { Routes } from '@angular/router';
import { TableContainer } from './pages/table/table-container';
import { BottomSheetContainer } from './pages/bottom-sheet/bottom-sheet-container.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'table' },
  { path: 'table', component: TableContainer },
  { path: 'bottom-sheet', component: BottomSheetContainer },
];
