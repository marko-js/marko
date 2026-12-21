// tags/card.marko
const $template$1 = "<output></output><pre></pre><button>toggle</button>";
const $walks$1 = " b b b";
const $g2__script = _script("__tests__/tags/card.marko/effect/g#2", ($scope) => {
	{
		_debug_el_read($scope["#output/0"]).textContent = $scope.g();
		const runs = _debug_el_read($scope["#pre/1"]);
		runs.textContent = (runs.g === $scope.g ? "same:" : "new:") + $scope.g();
		runs.g = $scope.g;
	}
});
const $g2 = /*@__PURE__*/ _const("g", $g2__script);
const $input_fn__OR__open = /*@__PURE__*/ _or_setup("__tests__/tags/card.marko/setup/input_fn+open#4", 7, ($scope) => $g2($scope, $scope.open ? $scope.input_fn : $g));
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/6", $input_fn__OR__open));
const $setup__script = _script("__tests__/tags/card.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input_fn = /*@__PURE__*/ _const("input_fn", $input_fn__OR__open);
const $input$1 = ($scope, input) => $input_fn($scope, input.fn);
function $g() {
	return "-";
}
_resumed["__tests__/tags/card.marko/fn/$g#0"] = $g;
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_fn($scope["#childScope/0"], $fn($scope))));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
const $fn = ($scope) => function() {
	return "f:" + $scope._.input_label;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 ^input_label")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
