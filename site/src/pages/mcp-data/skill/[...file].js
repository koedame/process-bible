import { skillSource } from '../../../lib/skill.js';

export const getStaticPaths = () => [...skillSource()].map(([file, data]) => ({ params: { file }, props: { data } }));

export const GET = ({ props }) => new Response(props.data);
