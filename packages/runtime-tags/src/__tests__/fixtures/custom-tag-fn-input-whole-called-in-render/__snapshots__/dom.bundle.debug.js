// tags/child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
function refOf(input) {
	return input.getRef();
}
const $ref = /*@__PURE__*/ _const("ref");
const $input = ($scope, input) => $ref($scope, refOf(input));
const $setup__script = _script("__tests__/tags/child.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.ref().textContent = "pressed";
}));
const $setup$1 = $setup__script;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<div></div>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)(" b");
const $el_getter = _el_resume("__tests__/template.marko_0_#div#0", "#div/0");
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input($scope["#childScope/1"], { getRef: $getRef($scope) });
}
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed["__tests__/template.marko_0/getRef"] = $getRef;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
