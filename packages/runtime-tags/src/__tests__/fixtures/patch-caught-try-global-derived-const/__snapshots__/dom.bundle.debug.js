// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $catch_content__label = /*@__PURE__*/ _closure_get("label/6", ($scope) => _text($scope["#text/0"], $scope._.label), "__tests__/template.marko_2_label#0:4/subscribe", 0, "__tests__/template.marko_0_label#4/subscribers", 0);
const $catch_content__setup = $catch_content__label;
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<div><button> </button></div>", "E ", $catch_content__setup);
const $try_content__filters_fail = /*@__PURE__*/ _closure_get("filters_fail/5", ($scope) => _text($scope["#text/0"], $scope._.filters_fail ? boom() : "ok"), "__tests__/template.marko_1_filters_fail#0:3/subscribe");
const $try_content__setup = $try_content__filters_fail;
const $filters = ($scope, filters) => {
	$label($scope, filters?.label + "!");
	$filters_fail($scope, filters?.fail);
};
const $label__closure = /*@__PURE__*/ _closure($catch_content__label);
const $label = /*@__PURE__*/ _const("label", $label__closure);
const $filters_fail__closure = /*@__PURE__*/ _closure($try_content__filters_fail);
const $filters_fail = /*@__PURE__*/ _const("filters_fail", $filters_fail__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global("__tests__/template.marko_0_$global_data#6", ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", _global_path);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
