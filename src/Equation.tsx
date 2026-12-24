import katex from 'katex';
export function BlockMath({math}:{math:string}){return <div className="math-display" dangerouslySetInnerHTML={{__html:katex.renderToString(math,{displayMode:true,throwOnError:false})}}/>}
export function InlineMath({math}:{math:string}){return <span className="math-inline" dangerouslySetInnerHTML={{__html:katex.renderToString(math,{throwOnError:false})}}/>}
