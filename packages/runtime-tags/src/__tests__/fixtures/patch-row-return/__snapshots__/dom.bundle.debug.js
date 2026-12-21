// tags/price.marko
const $template$2 = "<b> </b>";
const $walks$2 = "D l";
const $setup$2 = ($_) => {};
const $input_cents = /*@__PURE__*/ _const("input_cents", ($scope) => {
	_text($scope["#text/0"], $scope.input_cents);
	_return($scope, $scope.input_cents > 1e3 ? "expensive" : "cheap");
});
const $input$2 = ($scope, input) => $input_cents($scope, input.cents);
var price_default = /*@__PURE__*/ _template("__tests__/tags/price.marko", $template$2, "D l", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/rows.marko
const $template$1 = "<button>Next</button><!><!><!>";
const $walks$1 = " b%b%c";
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__input_content__OR__row = /*@__PURE__*/ _or_setup("__tests__/tags/rows.marko/setup/input_content+row#5", 3, ($scope) => $for_content__dynamicTag($scope, $scope._.input_content, ($_) => ({ row: $scope.row })));
const $for_content__input_content = /*@__PURE__*/ _register("__tests__/tags/rows.marko/setup/input_content#4", /*@__PURE__*/ _for_closure("#text/1", $for_content__input_content__OR__row, 9));
const $for_content__setup = $for_content__input_content;
const $for_content__row = /*@__PURE__*/ _const("row", $for_content__input_content__OR__row);
const $for_content__$params = $for_content__row;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2");
const $input_rows__OR__input_content__OR__pick = /*@__PURE__*/ _or_setup("__tests__/tags/rows.marko/setup/input_rows+input_content+pick#2", 8, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ row: $scope.input_rows[$scope.pick % $scope.input_rows.length] })), 2);
const $pick = /*@__PURE__*/ _fill("__tests__/tags/rows.marko/fill/pick#1", /*@__PURE__*/ _fill_let("pick/7", $input_rows__OR__input_content__OR__pick));
const $setup__script = _script("__tests__/tags/rows.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$pick($scope, +$scope.pick + 1);
}));
function $setup$1($scope) {
	$pick($scope, 0);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/1", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_rows = /*@__PURE__*/ _const("input_rows", ($scope) => {
	$for($scope, [$scope.input_rows, "id"]);
	$input_rows__OR__input_content__OR__pick($scope);
});
const $input_content = /*@__PURE__*/ _const("input_content", ($scope) => {
	$input_rows__OR__input_content__OR__pick($scope);
	$for_content__input_content($scope);
});
const $input$1 = ($scope, input) => {
	$input_rows($scope, input.rows);
	$input_content($scope, input.content);
};
var rows_default = /*@__PURE__*/ _template("__tests__/tags/rows.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
const $rows_content__label = _var_resume("__tests__/template.marko/var/label#0", ($scope, label) => _text($scope["#text/2"], label));
const $rows_content__$params = ($scope, $params2) => $input_cents($scope["#childScope/0"], $params2[0].row?.cents);
const $rows_content__setup = ($scope) => _var($scope, "#childScope/0", $rows_content__label);
const $rows_content = _content_resume("__tests__/template.marko/content#1", /*@__PURE__*/ ((_w0) => `${_w0} <em> </em>`)($template$2), /*@__PURE__*/ ((_w0) => `0${_w0}&bD l`)("D l"), $rows_content__setup, $rows_content__$params);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $rows_content($scope));
}
const $input_list = ($scope, input_list) => $input_rows($scope["#childScope/0"], input_list);
const $input = ($scope, input) => $input_list($scope, input.list);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
