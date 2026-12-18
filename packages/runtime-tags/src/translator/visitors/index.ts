import { extractVisitors } from "../util/visitors";
import MarkoCDATA from "./cdata";
import MarkoComment from "./comment";
import MarkoDeclaration from "./declaration";
import MarkoDocumentType from "./document-type";
import ExportDeclaration from "./export-declaration";
import Function from "./function";
import ImportDeclaration from "./import-declaration";
import MarkoPlaceholder from "./placeholder";
import Program from "./program";
import ReferencedIdentifier from "./referenced-identifier";
import MarkoScriptlet from "./scriptlet";
import MarkoTag from "./tag";
import MarkoText from "./text";

export const { transform, analyze, translate } = extractVisitors({
  Program,
  Function,
  ReferencedIdentifier,
  ImportDeclaration,
  ExportNamedDeclaration: ExportDeclaration,
  ExportAllDeclaration: ExportDeclaration,
  MarkoDocumentType,
  MarkoDeclaration,
  MarkoCDATA,
  MarkoText,
  MarkoTag,
  MarkoPlaceholder,
  MarkoScriptlet,
  MarkoComment,
});
