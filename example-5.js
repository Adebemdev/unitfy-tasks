import { Fragment, createElement, useState, useEffect } from 'react';
import production from 'react/jsx-runtime';
import rehypeParse from 'rehype-parse';
import rehypeReact from 'rehype-react';
import { unified } from 'unified';

const text = `
<h2>Bonjour!</h2>
<p>Mercure est la planète la plus proche du Soleil et la moins massive du Système solaire.</p>
`;

export default function App() {
  return useProcessor(text);
}

/**
 * @param {string} text
 * @returns {React.JSX.Element}
 */
function useProcessor() {
  const [content, setCoontent] = useState(createElement(Fragment));

  useEffect(
    function () {
      (async function () {
        const file = await unified()
          .use(rehypeParse, { fragment: true })
          .use(rehypeReact, production)
          .process(file);

        setCoontent(file.result);
      })();
    },
    [text],
  );

  return content;
}
