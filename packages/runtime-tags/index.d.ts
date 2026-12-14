import "./tags-html";

declare global {
  namespace NodeJS {
    interface ReadableStream {}
  }

  namespace Marko {
    /**
     * A mutable global object for the current render.
     *
     * The open index signature means an unaugmented `$global` is unchecked. To
     * type your own keys, merge into this interface:
     *
     * ```ts
     * declare global {
     *   namespace Marko {
     *     interface Global {
     *       data?: MyRouteContext;
     *     }
     *   }
     * }
     * ```
     *
     * Declare merged members OPTIONAL — a required one makes every
     * `render({ $global: {} })` call fail with TS2741.
     */
    export interface Global {
      [x: PropertyKey]: unknown;
      /** An AbortSignal instance that, when aborted, stops further streamed content. */
      signal?: AbortSignal;
      /** A CSP Nonce to add to each script output from Marko. */
      cspNonce?: string;
      /** Follow runtimeId rules. Use a unique ID that prefixes no other render ID on the page. */
      renderId?: string;
      /** Match `^[A-Za-z_][A-Za-z0-9_]*$` and avoid Object.prototype names. */
      runtimeId?: string;
      /** A list of globals that should be serialized to the browser. */
      serializedGlobals?: string[] | Record<string, boolean>;
    }

    export type TemplateInput<Input> = Input & {
      /**  Data available within all rendered templates as `$global`. */
      $global?: Global;
    };

    /** The result of calling `template.render`. */
    export type RenderedTemplate = Promise<string> &
      AsyncIterable<string> & {
        toReadable(): ReadableStream<Uint8Array<ArrayBufferLike>>;
        pipe(stream: {
          write(chunk: string): unknown;
          end(): unknown;
          flush?(): void;
        }): void;
        toString(): string;
      };

    /** The result of calling `template.mount`. */
    export type MountedTemplate<Input = unknown, Return = unknown> = {
      get value(): Return extends { value: infer Value } ? Value : void;
      set value(
        next: Return extends { valueChange?(next: infer Next): any }
          ? Next
          : never,
      );
      update(input: Marko.TemplateInput<Input>): void;
      destroy(): void;
    };

    /** Body content created by a template. */
    export interface Body<
      in Params extends readonly any[] = [],
      out Return = void,
    > {}

    /** Valid data types which can be passed in as a <${dynamic}/> tag name. */
    export type Renderable =
      | { content: Body<any, any> | Template | string }
      | Body<any, any>
      | Template
      | string;

    /** Extract the return tag type from body content. */
    export type BodyReturnType<B> =
      B extends Body<any, infer Return> ? Return : never;

    /** Extract the tag parameter types received by body content. */
    export type BodyParameters<B> =
      B extends Body<infer Params, any> ? Params : never;

    /** The top level api for a Marko Template. */
    export abstract class Template<Input = unknown, Return = unknown> {
      /**
       * The following types are processed up by the @marko/language-tools
       * and inlined into the compiled template.
       *
       * This is done to support generics on each of these methods
       * until TypeScript supports higher kinded types.
       *
       * https://github.com/microsoft/TypeScript/issues/1213
       */

      /** @marko-overload-start */
      /** Render the template to a string. */
      abstract render(
        input: Marko.TemplateInput<Input>,
      ): Marko.RenderedTemplate;

      /** Render and attach the template to a DOM node. */
      abstract mount(
        input: Marko.TemplateInput<Input>,
        reference: Node,
        position?: "afterbegin" | "afterend" | "beforebegin" | "beforeend",
      ): Marko.MountedTemplate<typeof input, Return>;

      /** Render the page's patch for a navigation's request headers and method (on the server, compiled with `patches`).
       * @experimental The patch protocol may change in a minor release. */
      abstract patch(
        input: Marko.TemplateInput<Input>,
        headers?: Headers,
        method?: string,
      ): Marko.RenderedTemplate;
      /** @marko-overload-end */
    }

    /**
     * A template typed by its signature as a tag (eg `<T>(input: Input<T>) => Return<T>`),
     * from which a tag using a generic template infers its type arguments.
     */
    export interface TemplateOf<
      Signature extends (input: any) => any,
    > extends Template<Parameters<Signature>[0], ReturnType<Signature>> {
      /** Types only: its signature as a tag, never one to call. */
      readonly _: Signature;
    }

    export type AttrTag<T> = T & {
      [Symbol.iterator](): Iterator<T>;
    };

    export interface NativeTag<
      Input extends Record<string, any>,
      Return extends Element,
    > {
      input: Input;
      return: { value: () => Return };
    }
    export interface NativeTags {
      [name: string]: NativeTag<Record<string, any>, Element>;
    }

    export type Input<Name> = 0 extends 1 & Name
      ? any
      : Name extends string
        ? Name extends keyof NativeTags
          ? NativeTags[Name]["input"]
          : Record<string, unknown>
        : Name extends Template<infer Input, any>
          ? Input
          : Name extends Body<infer Args, any>
            ? Args extends {
                length: infer Length;
              }
              ? number extends Length
                ? Args[0] | undefined
                : 0 extends Length
                  ? undefined
                  : Args[0]
              : never
            : never;

    export type Return<Name> = 0 extends 1 & Name
      ? any
      : Name extends string
        ? Name extends keyof NativeTags
          ? NativeTags[Name]["return"]
          : () => Element
        : Name extends Template<any, infer Return> | Body<any, infer Return>
          ? Return
          : never;
  }
}
