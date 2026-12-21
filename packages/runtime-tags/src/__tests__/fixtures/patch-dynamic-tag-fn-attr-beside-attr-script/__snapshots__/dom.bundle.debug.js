// tags/child.marko
const $template$1 = "<p> </p><pre></pre>";
const $walks$1 = "D l b";
const $setup$1 = ($_) => {};
const $input_y$1 = ($scope, input_y) => _text($scope["#text/0"], input_y);
const $input_fn__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_fn#0 input_fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		const f = $scope.input_fn;
		el.textContent = f();
		console.log((el.f === f ? "same:" : "new:") + f());
		el.f = f;
	}
});
const $input_fn = /*@__PURE__*/ _const("input_fn", $input_fn__script);
const $input$1 = ($scope, input) => {
	$input_y$1($scope, input.y);
	$input_fn($scope, input.fn);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, 0, $input$1);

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
