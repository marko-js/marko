// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $for_content2__input_suffix__OR__count = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope["#LoopKey"] + ":" + $scope._._.input_suffix + "@" + $scope._._.count), "__tests__/template.marko_2_input_suffix#0:5_count#0:6/setup");
const $for_content2__input_suffix = /*@__PURE__*/ _closure_get("input_suffix/7", $for_content2__input_suffix__OR__count, "__tests__/template.marko_2_input_suffix#0:5/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_suffix#5/subscribers", 0);
const $for_content2__setup = ($scope) => {
	$for_content2__input_suffix($scope);
	$for_content2__count($scope);
};
const $for_content2__count = /*@__PURE__*/ _closure_get("count/8", $for_content2__input_suffix__OR__count, "__tests__/template.marko_2_count#0:6/subscribe", ($scope) => $scope._._);
const $for_content__for = /*@__PURE__*/ _for_of("#text/0", "<p> </p>", "D ", $for_content2__setup);
const $for_content__$params = ($scope, row) => $for_content__for($scope, [row?.cells, (cell) => cell]);
const $count__closure = /*@__PURE__*/ _closure($for_content2__count);
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#6/fill", "count/6", $count__closure);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><!>", "b%", 0, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, (row) => row.id]);
const $input = ($scope, input) => {
	$input_rows($scope, input.rows);
	$input_suffix($scope, input.suffix);
};
const $input_suffix__closure = /*@__PURE__*/ _closure($for_content2__input_suffix);
const $input_suffix = /*@__PURE__*/ _const("input_suffix", $input_suffix__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
