// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__filters_fail = /*@__PURE__*/ _closure_get("filters_fail/5", ($scope) => _text($scope["#text/0"], $scope._.filters_fail ? boom() : "ok"), "__tests__/template.marko_2_filters_fail#0:3/subscribe");
const $try_content__setup = $try_content__filters_fail;
const $catch_content__filters_on = /*@__PURE__*/ _closure_get("filters_on/4", ($scope) => _text($scope["#text/0"], $scope._.filters_on), "__tests__/template.marko_1_filters_on#0:2/subscribe", 0, "__tests__/template.marko_0_filters_on#2/subscribers", 0);
const $catch_content__setup = $catch_content__filters_on;
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<div><button> </button></div>", "E ", $catch_content__setup);
const $filters = ($scope, filters) => {
	$filters_on($scope, filters?.on);
	$filters_fail($scope, filters?.fail);
};
const $filters_on__closure = /*@__PURE__*/ _closure($catch_content__filters_on);
const $filters_on = /*@__PURE__*/ _const("filters_on", $filters_on__closure);
const $filters_fail__closure = /*@__PURE__*/ _closure($try_content__filters_fail);
const $filters_fail = /*@__PURE__*/ _const("filters_fail", $filters_fail__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global("__tests__/template.marko_0_$global_data#6", ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", _global_path);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
