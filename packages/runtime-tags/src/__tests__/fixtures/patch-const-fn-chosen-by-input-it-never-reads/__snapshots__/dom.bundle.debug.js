// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = ($_) => {};
const $fn3__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#2 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/0"]);
		el.textContent = $scope.fn();
		console.log((el.fn === $scope.fn ? "same:" : "new:") + $scope.fn());
		el.fn = $scope.fn;
	}
});
const $fn3 = /*@__PURE__*/ _const("fn", $fn3__script);
const $input_y__OR__input_x = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_y+input_x#3", 5, ($scope) => $fn3($scope, $scope.input_y > 0 ? $fn($scope) : $fn2));
const $input_y = /*@__PURE__*/ _const("input_y", $input_y__OR__input_x);
const $input_x = /*@__PURE__*/ _const("input_x", $input_y__OR__input_x);
const $input = ($scope, input) => {
	$input_y($scope, input.y);
	$input_x($scope, input.x);
};
function $fn2() {
	return "b";
}
const $fn = ($scope) => () => "a:" + $scope.input_x;
_resumed["__tests__/template.marko/fn/$fn2#1"] = $fn2;
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 input_x")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
