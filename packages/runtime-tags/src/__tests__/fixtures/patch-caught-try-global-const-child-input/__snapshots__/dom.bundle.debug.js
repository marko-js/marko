// tags/show-label.marko
const $template$1 = "<button> </button>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var show_label_default = /*@__PURE__*/ _template("__tests__/tags/show-label.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__filters_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_fail#5", "filters_fail/5", ($scope) => _text($scope["#text/0"], $scope._.filters_fail ? boom() : "ok"));
const $try_content__setup = $try_content__filters_fail;
const $catch_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_label#3", "filters_label/4", ($scope) => $input_label($scope["#childScope/0"], $scope._.filters_label), 0, "__tests__/template.marko/subscribers/filters_label#2", 0);
const $catch_content__setup = $catch_content__filters_label;
const $catch_content = _content_resume("__tests__/template.marko/content#0", /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($template$1), /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D l"), $catch_content__setup);
const $filters = ($scope, filters) => {
	$filters_label($scope, filters?.label);
	$filters_fail($scope, filters?.fail);
};
const $filters_label__closure = /*@__PURE__*/ _closure($catch_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $filters_fail__closure = /*@__PURE__*/ _closure($try_content__filters_fail);
const $filters_fail = /*@__PURE__*/ _const("filters_fail", $filters_fail__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#1"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
