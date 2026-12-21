// tags/thing.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_value__script = _script("__tests__/tags/thing.marko/effect/input_value#0", ($scope) => $scope.input_value);
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__script);
const $input = ($scope, input) => $input_value($scope, input.value);
var thing_default = /*@__PURE__*/ _template("__tests__/tags/thing.marko", "", "", 0, $input);

// tags/child.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
function $setup$1($scope) {
	_return($scope, $_return($scope));
}
const $_return = ($scope) => () => (html) => _debug_el_read($scope["#div/0"]).innerHTML = html;
_resumed["__tests__/tags/child.marko/fn/$_return#0"] = $_return;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)("", $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&0${_w1}&`)("", " b");
const $setHtml_getter = _hoist_resume("__tests__/template.marko/getter/setHtml#0", "setHtml");
function $setup($scope) {
	$input_value($scope["#childScope/0"], $setHtml_getter($scope));
	$setup$1($scope["#childScope/1"]);
	_var($scope, "#childScope/1", $setHtml);
}
const $setHtml = /*@__PURE__*/ _const("setHtml", ($scope) => _debug_assert_hoist($scope.setHtml));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
