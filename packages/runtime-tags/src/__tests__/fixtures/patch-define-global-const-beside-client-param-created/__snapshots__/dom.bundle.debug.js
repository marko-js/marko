// template.marko
const $Row_content__walks = "b%c";
const $Row_content__template = "<!><!><!>";
const $template = "<!><!><button class=bump>bump</button>";
const $walks = "b%b b";
const $catch_content = _content_resume("__tests__/template.marko/content#3", "x");
const $if_content__x = /*@__PURE__*/ _register("__tests__/template.marko/setup/x#10", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Row_content__tag_input_x($scope["#childScope/0"], $scope._.x)));
const $if_content__setup = ($scope) => {
	$if_content__x._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Row_content__setup($scope["#childScope/0"]);
};
const $try_content__filters_label__OR__x = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/filters_label+x#8", 1, ($scope) => _text($scope["#text/0"], $scope._._.filters_label + $scope._.x));
const $try_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_label#7", "filters_label/6", $try_content__filters_label__OR__x, ($scope) => $scope._._);
const $try_content__setup = ($scope) => {
	$try_content__filters_label($scope);
	$try_content__x($scope);
};
const $try_content__x = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/x#2", "x/8", $try_content__filters_label__OR__x);
const $Row_content__try = /*@__PURE__*/ _try("#text/0", "<span> </span>", "D ", $try_content__setup, 0, $catch_content);
const $Row_content__setup = $Row_content__try;
const $Row_content__tag_input_x__closure = /*@__PURE__*/ _closure($try_content__x);
const $Row_content__tag_input_x = /*@__PURE__*/ _const("x", $Row_content__tag_input_x__closure);
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => $Row_content__tag_input_x($scope, $temp.x);
const $filters = ($scope, filters) => {
	$filters_label($scope, filters?.label);
	$if($scope, filters?.show ? 0 : 1);
};
const $filters_label__closure = /*@__PURE__*/ _closure($try_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Row_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Row_content__walks), $if_content__setup);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#4"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $x = /*@__PURE__*/ _fill("__tests__/template.marko/fill/x#5", /*@__PURE__*/ _fill_let("x/5", $if_content__x));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$x($scope, $scope.x + "!");
}));
function $setup($scope) {
	$x($scope, "1");
	$setup__$global_data($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
