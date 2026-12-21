// tags/counter.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_value = /*@__PURE__*/ _const("input_value", ($scope) => _return($scope, $scope.input_value));
const $input = ($scope, input) => $input_value($scope, input.value);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input));

// template.marko
const $template = "<!><!><span> </span>";
const $walks = "b1bD l";
function getCounter() {
	return counter_default;
}
_dynamic_tag_var_resume("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $x);
const $x = _var_resume("__tests__/template.marko/var/x#0", ($scope, x) => _text($scope["#text/2"], x));
function $setup($scope) {
	$dynamicTag($scope, getCounter(), ($_) => ({ value: 1 }));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
