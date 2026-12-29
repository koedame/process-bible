import { figures } from '../../../lib/map/index.js';
import { respond } from '../../../lib/respond.js';

export const getStaticPaths = () => figures().around.map((figure) => ({ params: { id: figure.id }, props: { svg: figure.svg } }));

export const GET = ({ props }) => respond(props.svg, 'image/svg+xml');
