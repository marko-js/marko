// tags/grid.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $for_content2__setup = ($scope) => {
	_attr($scope["#i/0"], "data-r", $scope._["#LoopKey"]);
	_attr($scope["#i/0"], "data-c", $scope["#LoopKey"]);
};
const $for_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<i></i>", " ", $for_content2__setup);
const $for_content__input_cols = /*@__PURE__*/ _register("__tests__/tags/grid.marko/setup/input_cols#1", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__for($scope, [$scope._.input_cols]), 5));
const $for_content__setup = $for_content__input_cols;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup);
const $input_rows$1 = ($scope, input_rows) => $for($scope, [input_rows]);
const $input$1 = ($scope, input) => {
	$input_rows$1($scope, input.rows);
	$input_cols$1($scope, input.cols);
};
const $input_cols$1 = /*@__PURE__*/ _const("input_cols", $for_content__input_cols);
var grid_default = /*@__PURE__*/ _template("__tests__/tags/grid.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<div>${_w0}</div><div>${_w1}</div>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&lD/${_w1}&l`)("b%c", "b%c");
function $setup($scope) {
	$input_rows$1($scope["#childScope/0"], [1, 2]);
	$input_cols$1($scope["#childScope/0"], [1]);
}
const $input_rows = ($scope, input_rows) => $input_rows$1($scope["#childScope/1"], input_rows);
const $input_cols = ($scope, input_cols) => $input_cols$1($scope["#childScope/1"], input_cols);
const $input = ($scope, input) => {
	$input_rows($scope, input.rows);
	$input_cols($scope, input.cols);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
