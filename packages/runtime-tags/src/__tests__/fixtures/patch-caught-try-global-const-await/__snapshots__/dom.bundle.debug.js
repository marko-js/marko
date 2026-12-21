// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__filters_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_fail#8", "filters_fail/9", ($scope) => _text($scope["#text/0"], $scope._.filters_fail ? boom() : "ok"));
const $try_content__setup = $try_content__filters_fail;
const $await_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_label#6", "filters_label/8", ($scope) => _text($scope["#text/1"], $scope._._.filters_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/filters_label#5", 0);
const $await_content__setup = $await_content__filters_label;
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<div><button><!><!></button></div>", "E%b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__input_p = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_p#1", "input_p/7", ($scope) => $catch_content__await_promise($scope, $scope._.input_p), 0, "__tests__/template.marko/subscribers/input_p#3", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<!><!><!>", "b%", $catch_content__setup);
const $filters = ($scope, filters) => {
	$filters_label($scope, filters?.label);
	$filters_fail($scope, filters?.fail);
};
const $filters_label__closure = /*@__PURE__*/ _closure($await_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $filters_fail__closure = /*@__PURE__*/ _closure($try_content__filters_fail);
const $filters_fail = /*@__PURE__*/ _const("filters_fail", $filters_fail__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#2"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
const $input = ($scope, input) => $input_p($scope, input.p);
const $input_p__closure = /*@__PURE__*/ _closure($catch_content__input_p);
const $input_p = /*@__PURE__*/ _const("input_p", $input_p__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
