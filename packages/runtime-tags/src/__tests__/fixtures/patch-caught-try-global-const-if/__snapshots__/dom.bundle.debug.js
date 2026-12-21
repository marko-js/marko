// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__filters_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_fail#7", "filters_fail/5", ($scope) => _text($scope["#text/0"], $scope._.filters_fail ? boom() : "ok"));
const $try_content__setup = $try_content__filters_fail;
const $if_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_label#5", "filters_label/4", ($scope) => _text($scope["#text/0"], $scope._._.filters_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/filters_label#2", 1);
const $if_content__setup = $if_content__filters_label;
const $catch_content__if = /*@__PURE__*/ _if("#div/0", "<button> </button>", "D ", $if_content__setup);
const $catch_content__filters_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_label#3", "filters_label/4", ($scope) => $catch_content__if($scope, $scope._.filters_label ? 0 : 1), 0, "__tests__/template.marko/subscribers/filters_label#2", 0);
const $catch_content__setup = $catch_content__filters_label;
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<div></div>", " ", $catch_content__setup);
const $filters = ($scope, filters) => {
	$filters_label($scope, filters?.label);
	$filters_fail($scope, filters?.fail);
};
const $filters_label__closure = /*@__PURE__*/ _closure($catch_content__filters_label, $if_content__filters_label);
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
