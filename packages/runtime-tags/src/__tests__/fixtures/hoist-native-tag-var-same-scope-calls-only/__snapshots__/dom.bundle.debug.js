// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/child.marko/effect/input#0", ($scope) => $scope.input.action());
const $input = /*@__PURE__*/ _const("input", $input__script);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}<div></div>${_w1}`)("", "");
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}& /${_w1}&b`)("", "");
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _debug_el_read($scope["#div/1"]).innerHTML = "works");
function $setup($scope) {
	$input($scope["#childScope/0"], { action: $action($scope) });
	$input($scope["#childScope/2"], { action: $action2($scope) });
	$setup__script($scope);
}
const $action2 = ($scope) => function() {
	_debug_el_read($scope["#div/1"]).classList.add("child2");
};
const $action = ($scope) => function() {
	_debug_el_read($scope["#div/1"]).classList.add("child1");
};
_resumed["__tests__/template.marko/fn/$action2#1"] = $action2;
_resumed["__tests__/template.marko/fn/$action#0"] = $action;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
