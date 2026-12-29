import { figures } from '../../lib/map/index.js';
import { respond } from '../../lib/respond.js';

export function getStaticPaths() {
  const { layers, history, families, feedback, branching } = figures();
  return [{ ...layers, name: 'layers' }, { ...history, name: 'timeline' }, ...families, { ...feedback, name: 'feedback' }, { ...branching, name: 'branching' }].map((figure) => ({
    params: { figure: figure.name },
    props: { svg: figure.svg },
  }));
}

export const GET = ({ props }) => respond(props.svg, 'image/svg+xml');
