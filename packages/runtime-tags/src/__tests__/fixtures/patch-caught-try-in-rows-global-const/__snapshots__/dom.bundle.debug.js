// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__filters_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_fail#6", "filters_fail/5", ($scope) => _text($scope["#text/0"], $scope._._.filters_fail ? boom() : "ok"), ($scope) => $scope._._);
const $try_content__setup = $try_content__filters_fail;
const $catch_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_label#4", "filters_label/4", ($scope) => _text($scope["#text/1"], $scope._._.filters_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/filters_label#3", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__filters_label($scope);
	$catch_content__n($scope);
};
const $catch_content__n = /*@__PURE__*/ _closure_get("n/6", ($scope) => _text($scope["#text/0"], $scope._.n));
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<b><!><!></b>", "D%b%", $catch_content__setup);
const $for_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $for_content__setup = $for_content__try;
const $for_content__n = /*@__PURE__*/ _const("n");
const $for_content__$params = $for_content__n;
const $filters = ($scope, filters) => {
	$filters_label($scope, filters?.label);
	$filters_fail($scope, filters?.fail);
};
const $filters_label__closure = /*@__PURE__*/ _closure($catch_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $filters_fail__closure = /*@__PURE__*/ _closure($try_content__filters_fail);
const $filters_fail = /*@__PURE__*/ _const("filters_fail", $filters_fail__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#1"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$for($scope, [[1, 2]]);
	$setup__$global_data($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
