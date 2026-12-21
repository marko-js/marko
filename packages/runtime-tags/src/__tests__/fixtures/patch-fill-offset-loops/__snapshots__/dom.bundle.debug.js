// template.marko
const $template = "<main><h1> </h1><!><button>+</button></main>";
const $walks = "E l%b l";
const $for_content2__input_suffix__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_suffix+count#7", 1, ($scope) => _text($scope["#text/0"], $scope["#LoopKey"] + ":" + $scope._._.input_suffix + "@" + $scope._._.count));
const $for_content2__input_suffix = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_suffix#1", "input_suffix/9", $for_content2__input_suffix__OR__count, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_suffix#6", 0);
const $for_content2__setup = ($scope) => {
	$for_content2__input_suffix($scope);
	$for_content2__count($scope);
};
const $for_content2__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#2", "count/10", $for_content2__input_suffix__OR__count, ($scope) => $scope._._);
const $for_content__for = /*@__PURE__*/ _for_of("#text/0", "<p> </p>", "D ", $for_content2__setup);
const $for_content__$params = ($scope, row) => $for_content__for($scope, [row?.cells, (cell) => cell]);
const $count__closure = /*@__PURE__*/ _closure($for_content2__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#3", /*@__PURE__*/ _fill_let("count/8", $count__closure));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_heading = ($scope, input_heading) => _text($scope["#text/0"], input_heading);
const $for = /*@__PURE__*/ _for_of("#text/1", "<!><!><!>", "b%", 0, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, (row) => row.id]);
const $input = ($scope, input) => {
	$input_heading($scope, input.heading);
	$input_rows($scope, input.rows);
	$input_suffix($scope, input.suffix);
};
const $input_suffix__closure = /*@__PURE__*/ _closure($for_content2__input_suffix);
const $input_suffix = /*@__PURE__*/ _const("input_suffix", $input_suffix__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
