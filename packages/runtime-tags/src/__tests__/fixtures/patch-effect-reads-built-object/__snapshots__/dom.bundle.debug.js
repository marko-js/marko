// template.marko
const $template = "";
const $walks = "";
const $setup = ($_) => {};
const $item__script = _script_patch(_filled_id("__tests__/template.marko/effect/item#0 item"), ($scope) => console.log("run", JSON.stringify($scope.item)));
const $item = /*@__PURE__*/ _const("item", $item__script);
const $input_title = ($scope, input_title) => $item($scope, { label: input_title });
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", 0, $input);
