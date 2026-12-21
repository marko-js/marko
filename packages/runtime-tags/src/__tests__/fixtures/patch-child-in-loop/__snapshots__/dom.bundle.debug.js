// tags/badge/index.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_text = ($scope, input_text) => _text($scope["#text/0"], input_text);
const $input$1 = ($scope, input) => $input_text($scope, input.text);
var badge_default = /*@__PURE__*/ _template("__tests__/tags/badge/index.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<main><ul></ul><button>+</button></main>";
const $walks = "D b l";
const $for_content__input_note = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_note#2", /*@__PURE__*/ _for_closure("#ul/0", ($scope) => $input_text($scope["#childScope/1"], $scope._.input_note), 6));
const $for_content__setup = $for_content__input_note;
const $for_content__$params = ($scope, item) => _text($scope["#text/0"], item);
const $for = /*@__PURE__*/ _for_of_unkeyed("#ul/0", /*@__PURE__*/ ((_w0) => `<li> ${_w0}</li>`)($template$1), /*@__PURE__*/ ((_w0) => `D b/${_w0}&l`)("D l"), $for_content__setup, $for_content__$params);
const $items = /*@__PURE__*/ _fill("__tests__/template.marko/fill/items#1", /*@__PURE__*/ _fill_let("items/5", ($scope) => $for($scope, [$scope.items])));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$items($scope, [...$scope.items, "b"]);
}));
function $setup($scope) {
	$items($scope, ["a"]);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_note($scope, input.note);
const $input_note = /*@__PURE__*/ _const("input_note", $for_content__input_note);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
