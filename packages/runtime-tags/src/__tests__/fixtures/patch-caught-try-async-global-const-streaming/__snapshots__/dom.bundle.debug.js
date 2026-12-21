// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "<i>wait</i>");
const $catch_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_label#6", "filters_label/7", ($scope) => _text($scope["#text/0"], $scope._.filters_label), 0, "__tests__/template.marko/subscribers/filters_label#5", 0);
const $catch_content__setup = $catch_content__filters_label;
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<div><button> </button></div>", "E ", $catch_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#0", "input_promise/6", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $filters = ($scope, filters) => $filters_label($scope, filters?.label);
const $filters_label__closure = /*@__PURE__*/ _closure($catch_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#3"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
const $input = ($scope, input) => $input_promise($scope, input.promise);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
