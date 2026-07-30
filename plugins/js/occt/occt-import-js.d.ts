/**
 * Type definitions for occt-import-js
 */
export function occtimportjs(options?: { locateFile?: (path: string) => string }): Promise<{
  ReadStepFile: (buffer: Uint8Array, options?: unknown) => {
    meshes: Array<{
      name: string;
      attributes: {
        position: { array: Float32Array };
        normal?: { array: Float32Array };
      };
      index: { array: Uint32Array };
      color?: [number, number, number];
      brep_faces?: Array<{
        first: number;
        last: number;
        color?: [number, number, number];
      }>;
    }>;
  };
}>;

export default occtimportjs;