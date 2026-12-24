import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { TYPES } from '../data/interpretations';
import { DesignType } from '../domain/models';

const ROLES: Record<DesignType, { share: string; role: string; does: string }> = {
  generator: {
    share: '≈ 37%',
    role: 'Будівничий',
    does: 'Зазвичай довго й глибоко займається тим, що його захоплює, і доводить майстерність до високого рівня.',
  },
  'manifesting-generator': {
    share: '≈ 33%',
    role: 'Швидкий виконавець',
    does: 'Часто веде кілька справ одразу, швидко пробує, скорочує шлях і змінює спосіб дії вже в процесі.',
  },
  projector: {
    share: '≈ 20%',
    role: 'Провідник',
    does: 'Спостерігає за людьми й процесами, радить, організовує та допомагає іншим спрямувати сили.',
  },
  manifestor: {
    share: '≈ 9%',
    role: 'Ініціатор',
    does: 'Починає нові справи, відкриває напрями й запускає зміни, не чекаючи, поки це зробить хтось інший.',
  },
  reflector: {
    share: '≈ 1%',
    role: 'Дзеркало середовища',
    does: 'Чутливо помічає настрій людей і місць та показує, що відбувається у спільноті.',
  },
};

@Component({
  selector: 'mg-design-intro',
  imports: [MatButtonModule, RouterLink],
  templateUrl: './intro.component.html',
  styleUrl: './intro.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DesignIntroComponent {
  readonly types = (Object.keys(ROLES) as DesignType[]).map((id) => ({
    id,
    ...TYPES[id],
    ...ROLES[id],
  }));
}
