import { ChangeDetectionStrategy, Component } from '@angular/core';
import { KnColDef, type KnDefaultColDef, KnTableComponent, type KnRow } from 'kalina-ui';

import { TableTreeData } from './table-tree.data';

@Component({
  selector: 'kn-table-tree',
  imports: [KnTableComponent],
  templateUrl: './table-tree.component.html',
  styleUrl: './table-tree.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableTreeComponent {
  readonly defaultColDef: KnDefaultColDef = {
    sortable: true,
    headerCellClass: 'kn-table-demo__th',
    cellClass: 'kn-table-demo__td',
    minWidth: 140,
  };

  readonly colDefs: KnColDef[] = [
    {
      field: 'name',
      name: 'Сотрудник',
      minWidth: 240,
      cellRenderer: (e) => {
        const level = Number((e.item as any)?.level ?? 0);
        const title = String((e.item as any)?.title ?? '');
        return `<div class="kn-emp">
          <div class="kn-emp__name">${String(e.value ?? '')}</div>
          <div class="kn-emp__meta">Уровень: ${level} · ${title}</div>
        </div>`;
      },
    },
    { field: 'department', name: 'Подразделение', minWidth: 180 },
    { field: 'team', name: 'Команда', minWidth: 180 },
    { field: 'location', name: 'Локация', minWidth: 140 },
    {
      field: 'status',
      name: 'Статус',
      minWidth: 130,
      cellRenderer: (e) => {
        const s = String((e.item as any)?.status ?? '').toLowerCase();
        return `<span class="kn-badge kn-badge--${s || 'unknown'}">${(e.item as any)?.status === 'active' ? 'Active' : 'On leave'}</span>`;
      },
    },
  ];

  // 3 уровня вложенности children:
  // CEO -> (VPs) -> (Managers) -> (ICs)
  readonly data: KnRow[] = TableTreeData;
}
