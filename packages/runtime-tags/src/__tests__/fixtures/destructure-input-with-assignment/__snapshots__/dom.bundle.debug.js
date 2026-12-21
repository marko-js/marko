// tags/child.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $valueChange2__script = _script("__tests__/tags/child.marko/effect/$valueChange#1", ($scope) => $scope.$valueChange(2));
const $valueChange2 = /*@__PURE__*/ _const("$valueChange", $valueChange2__script);
const $rest__script = _script("__tests__/tags/child.marko/effect/rest#0", ($scope) => _attrs_script($scope, "#div/0"));
const $rest = /*@__PURE__*/ _const("rest", ($scope) => {
	_attrs_content($scope, "#div/0", $scope.rest);
	$rest__script($scope);
});
const $input = ($scope, input) => {
	$rest($scope, (({ value, valueChange, ...rest }) => rest)(input));
	$valueChange2($scope, input.valueChange);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", 0, $input);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $child_content__value = /*@__PURE__*/ _closure_get("value/2", ($scope) => _text($scope["#text/0"], $scope._.value), 0, "__tests__/template.marko/subscribe/value#2");
const $child_content__setup = $child_content__value;
const $child_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", " ", " ", $child_content__setup);
const $value__closure = /*@__PURE__*/ _closure($child_content__value);
const $value = /*@__PURE__*/ _let("value/1", $value__closure);
function $setup($scope) {
	$valueChange2($scope["#childScope/0"], $valueChange($scope));
	$rest($scope["#childScope/0"], { content: $child_content($scope) });
	$value($scope, 1);
}
const $valueChange = ($scope) => (_new_value) => $value($scope, _new_value);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
