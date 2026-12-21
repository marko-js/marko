// tags/child.marko
const $template$2 = "<div></div>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $input__script = _script("__tests__/tags/child.marko/effect/input#0", ($scope) => _debug_el_read($scope["#div/0"]).innerHTML = $scope.input.y());
const $input = /*@__PURE__*/ _const("input", $input__script);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$2, " b", 0, $input);

// tags/source.marko
const $template$1 = "";
const $walks$1 = "";
function $setup$1($scope) {
	_return($scope, $_return);
}
function $_return() {
	return 1;
}
_resumed["__tests__/tags/source.marko/fn/$_return#0"] = $_return;
var source_default = /*@__PURE__*/ _template("__tests__/tags/source.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$2, "");
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&0${_w1}&`)(" b", "");
const $x_getter = _hoist_resume("__tests__/template.marko/getter/x#0", "x");
function $setup($scope) {
	$input($scope["#childScope/0"], { y: $x_getter($scope) });
	$setup$1($scope["#childScope/1"]);
	_var($scope, "#childScope/1", $x);
}
const $x = /*@__PURE__*/ _const("x", ($scope) => _debug_assert_hoist($scope.x));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
