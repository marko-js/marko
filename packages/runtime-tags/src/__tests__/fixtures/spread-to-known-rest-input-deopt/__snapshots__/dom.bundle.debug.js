// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("b b");
const $setup = ($_) => {};
const $input = /*@__PURE__*/ _const("input", ($scope) => {
	const $child_input_spread = {
		"data-foo": 1,
		...$scope.input
	};
	$_class($scope["#childScope/0"], $child_input_spread.class);
	$rest($scope["#childScope/0"], (({ class: $class, ...rest }) => rest)($child_input_spread));
});
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/child.marko
const $template = " <span></span>";
const $walks = "b b";
const $setup = ($_) => {};
const $input_class__OR__rest__script = _script("__tests__/tags/child.marko/effect/_class+rest#0", ($scope) => _attrs_script($scope, "#span/0"));
const $input_class__OR__rest = /*@__PURE__*/ _or(5, ($scope) => {
	_attrs_content($scope, "#span/0", {
		class: $scope._class,
		...$scope.rest
	});
	$input_class__OR__rest__script($scope);
});
const $_class = /*@__PURE__*/ _const("_class", $input_class__OR__rest);
const $rest = /*@__PURE__*/ _const("rest", $input_class__OR__rest);
const $input = ($scope, input) => {
	$rest($scope, (({ class: $class, ...rest }) => rest)(input));
	$_class($scope, input.class);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, "b b", 0, $input);
