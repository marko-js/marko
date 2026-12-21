// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $catch_content__text = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/text#1", "text/10", ($scope) => _text($scope["#text/0"], $scope._.text), 0, "__tests__/template.marko/subscribers/text#6", 0);
const $catch_content__setup = $catch_content__text;
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<div><button> </button></div>", "E ", $catch_content__setup);
const $try_content__filters_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_fail#5", "filters_fail/9", ($scope) => _text($scope["#text/0"], $scope._.filters_fail ? boom() : "ok"));
const $try_content__setup = $try_content__filters_fail;
const $filters = ($scope, filters) => {
	$filters_label($scope, filters?.label);
	$filters_fail($scope, filters?.fail);
};
const $text__closure = /*@__PURE__*/ _closure($catch_content__text);
const $text = /*@__PURE__*/ _const("text", $text__closure);
const $input_suffix__OR__filters_label = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_suffix+filters_label#3", 6, ($scope) => $text($scope, $scope.filters_label + $scope.input_suffix));
const $filters_label = /*@__PURE__*/ _const("filters_label", $input_suffix__OR__filters_label);
const $filters_fail__closure = /*@__PURE__*/ _closure($try_content__filters_fail);
const $filters_fail = /*@__PURE__*/ _const("filters_fail", $filters_fail__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#2"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
const $input_suffix = /*@__PURE__*/ _const("input_suffix", $input_suffix__OR__filters_label);
const $input = ($scope, input) => $input_suffix($scope, input.suffix);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
