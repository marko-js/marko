// tags/show-label.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $catch_content = _content_resume("__tests__/tags/show-label.marko_2*content", "x");
const $try_content__filters_label = /*@__PURE__*/ _closure_get("filters_label/3", ($scope) => _text($scope["#text/0"], $scope._.filters_label), "__tests__/tags/show-label.marko_1_filters_label#0:2/subscribe");
const $try_content__setup = $try_content__filters_label;
const $filters = ($scope, filters) => $filters_label($scope, filters?.label);
const $filters_label__closure = /*@__PURE__*/ _closure($try_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global("__tests__/tags/show-label.marko_0_$global_data#5", ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", _global_path);
const $try = /*@__PURE__*/ _try("#text/0", "<span><button> </button></span>", "E ", $try_content__setup, 0, $catch_content);
function $setup$1($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
var show_label_default = /*@__PURE__*/ _template("__tests__/tags/show-label.marko", $template$1, "b%c", $setup$1);

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#2/fill", "open/2", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
