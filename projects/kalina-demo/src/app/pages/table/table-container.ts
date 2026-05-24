import { ChangeDetectionStrategy, Component } from '@angular/core';

import { TableTreeExampleComponent } from './examples/table-basic/table-tree-example.component';

@Component({
  selector: 'kn-table-container',
  imports: [TableTreeExampleComponent],
  templateUrl: './table-container.html',
  styleUrl: './table-container.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableContainer {
}

