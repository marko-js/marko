// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__filters_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_fail#2", "filters_fail/8", ($scope) => _text($scope["#text/0"], $scope._.filters_fail ? boom() : "ok"));
const $try_content__setup = $try_content__filters_fail;
const $catch_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_label#1", "filters_label/7", ($scope) => _text($scope["#text/0"], $scope._.filters_label), 0, "__tests__/template.marko/subscribers/filters_label#3", 0);
const $catch_content__setup = $catch_content__filters_label;
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<div><button> </button></div>", "E ", $catch_content__setup);
const $filters = ($scope, filters) => {
	$filters_label($scope, filters?.label);
	$filters_fail($scope, filters?.fail);
};
const $filters_label__closure = /*@__PURE__*/ _closure($catch_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $filters_fail__closure = /*@__PURE__*/ _closure($try_content__filters_fail);
const $filters_fail = /*@__PURE__*/ _const("filters_fail", $filters_fail__closure);
const $input_filters = $filters;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_filters($scope, input.filters);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
