// Interface result other than the text / value from  vfile..assume other result from somewhere else like react: rehype-react. so you argument the typeC
import ReactNode from 'somewhere';

declare module 'unified' {
  interface CompileResultMap {
    // register a new result (value is used, key should matchc it)
    ReactNode: ReactNode;
  }
}
export {}; // this make your file module.

// How to use the compileResultmap to access value
interface CompileResultMap {
  Unit8Array: Uint16Array;
  string: string;
}

type CompileResultMap1 = CompileResultMap[keyof CompileResultMap];
