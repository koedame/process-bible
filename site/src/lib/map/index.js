import { figure } from '../../../../tools/lib/draw.js';
import { catalog } from '../catalog.js';
import { aroundFigure, aroundIds } from './around.js';
import { branchingFigure } from './branching.js';
import { familyFigures } from './families.js';
import { feedbackFigure } from './feedback.js';
import { historyFigure } from './history.js';
import { layersFigure } from './layers.js';
import { mapModel } from './model.js';

export const sizeOf = ({ height }) => ({ width: 720, height: Math.ceil(height) });

const draw = (spec) => ({ ...spec, ...sizeOf(spec), svg: figure({ ...spec, height: Math.ceil(spec.height) }) });

export function mapFigures(data) {
  const model = mapModel(data);
  return {
    model,
    layers: draw(layersFigure(model)),
    history: draw(historyFigure(model)),
    families: familyFigures(model).map(draw),
    around: aroundIds(model).map((id) => draw({ id, ...aroundFigure(model, id) })),
    feedback: draw(feedbackFigure(data)),
    branching: draw(branchingFigure(data)),
  };
}

let cached;
export const figures = () => (cached ??= mapFigures(catalog()));
