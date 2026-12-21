// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<button> </button>";
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__filters_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_fail#6", "filters_fail/5", ($scope) => _text($scope["#text/0"], $scope._.filters_fail ? boom() : "ok"));
const $try_content__setup = $try_content__filters_fail;
const $Label_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_label#4", "filters_label/4", ($scope) => _text($scope["#text/0"], $scope._._.filters_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/filters_label#3", 0);
const $Label_content__setup = $Label_content__filters_label;
const $catch_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope;
	$Label_content__setup($scope["#childScope/0"]);
};
const $catch_content = _content_resume("__tests__/template.marko/content#0", /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($Label_content__template), /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($Label_content__walks), $catch_content__setup);
const $filters = ($scope, filters) => {
	$filters_label($scope, filters?.label);
	$filters_fail($scope, filters?.fail);
};
const $filters_label__closure = /*@__PURE__*/ _closure($Label_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $filters_fail__closure = /*@__PURE__*/ _closure($try_content__filters_fail);
const $filters_fail = /*@__PURE__*/ _const("filters_fail", $filters_fail__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#2"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
