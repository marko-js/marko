// tags/show-label.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $catch_content$1 = _content_resume("__tests__/tags/show-label.marko/content#0", "x");
const $try_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-label.marko/subscribe/filters_label#3", "filters_label/3", ($scope) => _text($scope["#text/0"], $scope._.filters_label));
const $try_content__setup$1 = $try_content__filters_label;
const $filters = ($scope, filters) => $filters_label($scope, filters?.label);
const $filters_label__closure = /*@__PURE__*/ _closure($try_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/tags/show-label.marko/global/$global_data#1"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $try$1 = /*@__PURE__*/ _try("#text/0", "<span><button> </button></span>", "E ", $try_content__setup$1, 0, $catch_content$1);
function $setup$1($scope) {
	$try$1($scope);
	$setup__$global_data($scope);
}
var show_label_default = /*@__PURE__*/ _template("__tests__/tags/show-label.marko", $template$1, "b%c", $setup$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $catch_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $catch_content = _content_resume("__tests__/template.marko/content#0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $catch_content__setup);
const $try_content__setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#2"), ($scope) => _text($scope["#text/0"], $scope.$global.data.filters.fail ? boom() : "ok"), "data", "filters", "fail", 0);
const $try_content__setup = $try_content__setup__$global_data;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
