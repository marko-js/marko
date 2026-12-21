// tags/child.marko
const $template$1 = "<p>child</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "b");

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_on__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_title#1", 5, ($scope) => $dynamicTag($scope, $scope.input_on ? child_default : null, ($_) => ({ fn: $fn($scope) })));
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_on__OR__input_title);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_title($scope, input.title);
};
const $fn = ($scope) => () => {
	document.title = $scope.input_title;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 input_title")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
