// tags/stock-badge.marko
const $template$2 = "<span class=badge><!> left</span>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_stock$2 = /*@__PURE__*/ _const("input_stock", ($scope) => {
	_text($scope["#text/0"], $scope.input_stock);
	_return($scope, $scope.input_stock > 5 ? "plenty" : "few");
});
const $input$2 = ($scope, input) => $input_stock$2($scope, input.stock);
var stock_badge_default = /*@__PURE__*/ _template("__tests__/tags/stock-badge.marko", $template$2, "D%l", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/sale-badge.marko
const $template$1 = "<span class=badge>Sale, <!> left</span>";
const $walks$1 = "Db%l";
const $input_stock$1 = ($scope, input_stock) => _text($scope["#text/0"], input_stock);
function $setup$1($scope) {
	_return($scope, "sale");
}
const $input$1 = ($scope, input) => $input_stock$1($scope, input.stock);
var sale_badge_default = /*@__PURE__*/ _template("__tests__/tags/sale-badge.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1), $input$1);

// template.marko
const $template = "<!><!><a><!> at <!></a>";
const $walks = "b1b D%c%l";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $level);
const $level__$global_store = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_store#1"), /*@__PURE__*/ _global_or(11, ($scope) => _attr($scope["#a/2"], "href", `/${_debug_global_read($scope.$global, "store").locale}/similar?level=${$scope.level}`), "#scopeOffset/1"), "store", "locale", 0);
const $level = _var_resume("__tests__/template.marko/var/level#0", /*@__PURE__*/ _const("level", ($scope) => {
	_text($scope["#text/3"], $scope.level);
	$level__$global_store($scope);
}));
const $input_sale__OR__input_stock = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_sale+input_stock#3", 9, ($scope) => $dynamicTag($scope, $scope.input_sale ? sale_badge_default : stock_badge_default, ($_) => ({ stock: $scope.input_stock })));
const $input_sale = /*@__PURE__*/ _const("input_sale", $input_sale__OR__input_stock);
const $input_stock = /*@__PURE__*/ _const("input_stock", $input_sale__OR__input_stock);
const $setup__$global_store = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_store#2"), ($scope) => _text($scope["#text/4"], $scope.$global.store.name), "store", "name", 0);
const $setup = $setup__$global_store;
const $input = ($scope, input) => {
	$input_sale($scope, input.sale);
	$input_stock($scope, input.stock);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
