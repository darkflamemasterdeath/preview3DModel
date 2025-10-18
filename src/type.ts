export interface RootObject {
  name: string;
  attributes: Attributes;
  index: Position;
  brep_faces: Brepface[];
  color:[number,number,number]
}

interface Brepface {
  first: number;
  last: number;
  color: null;
}

interface Attributes {
  position: Position;
  normal: Position;
}

interface Position {
  array: number[];
}