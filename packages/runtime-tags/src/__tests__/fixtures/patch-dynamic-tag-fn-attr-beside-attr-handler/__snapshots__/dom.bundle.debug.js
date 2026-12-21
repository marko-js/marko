// tags/child.marko
const $template$1 = "<p> </p><button class=hold>hold</button><button class=cmp> </button>";
const $walks$1 = "D l b D l";
const $input_y$1 = ($scope, input_y) => _text($scope["#text/0"], input_y);
const $held = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/held#1", /*@__PURE__*/ _fill_let("held/8"));
const $shown = _let("shown/9", ($scope) => _text($scope["#text/3"], $scope.shown));
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$held($scope, $scope.input_fn);
	});
	_on($scope["#button/2"], "click", function() {
		const f = $scope.input_fn;
		console.log(($scope.held === f ? "same:" : "new:") + f());
		$shown($scope, f());
	});
});
function $setup$1($scope) {
	$held($scope, null);
	$shown($scope, "-");
	$setup__script($scope);
}
const $input$1 = ($scope, input) => {
	$input_y$1($scope, input.y);
	$input_fn($scope, input.fn);
};
const $input_fn = /*@__PURE__*/ _const("input_fn");
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_show__OR__input_x__OR__input_y = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_show+input_x+input_y#1", 6, ($scope) => $dynamicTag($scope, $scope.input_show ? child_default : null, ($_) => ({
	fn: $fn($scope),
	y: $scope.input_y
})), 2);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__OR__input_x__OR__input_y);
const $input_x = /*@__PURE__*/ _const("input_x", $input_show__OR__input_x__OR__input_y);
const $input_y = /*@__PURE__*/ _const("input_y", $input_show__OR__input_x__OR__input_y);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_x($scope, input.x);
	$input_y($scope, input.y);
};
const $fn = ($scope) => function() {
	return "f:" + $scope.input_x;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 input_x")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
