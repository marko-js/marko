// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__read = /*@__PURE__*/ _register("__tests__/tags/wrap.marko/setup/read#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.read())));
const $if_content__setup = $if_content__read;
const $read2 = /*@__PURE__*/ _const("read", $if_content__read);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => $read2($scope, $read($scope)));
const $if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content__setup);
const $input_open$1 = ($scope, input_open) => $if($scope, input_open ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_label($scope, input.label);
	$input_open$1($scope, input.open);
};
const $read = ($scope) => function() {
	return $scope.input_label;
};
_resumed[_filled_id("__tests__/tags/wrap.marko/fn/$read#0 input_label")] = $read;
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>change</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $label = /*@__PURE__*/ _fill("__tests__/template.marko/fill/label#1", /*@__PURE__*/ _fill_let("label/5", ($scope) => $input_label($scope["#childScope/1"], $scope.label)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$label($scope, $scope.label + "!");
}));
function $setup($scope) {
	$label($scope, "one");
	$setup__script($scope);
}
const $input_open = ($scope, input_open) => $input_open$1($scope["#childScope/1"], input_open);
const $input = ($scope, input) => $input_open($scope, input.open);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
