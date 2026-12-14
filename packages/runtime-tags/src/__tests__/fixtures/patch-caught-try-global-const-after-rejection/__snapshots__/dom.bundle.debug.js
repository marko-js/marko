// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom() {
	throw new Error("boom");
}
const $if_content2__setup = ($scope) => _text($scope["#text/0"], boom());
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill_let_resume("__tests__/template.marko_3_open#1/fill", "open/1", ($scope) => $if_content__if($scope, $scope.open ? 0 : 1));
const $if_content__setup = ($scope) => $if_content__open($scope, true);
const $try_content__filters_fail = /*@__PURE__*/ _closure_get("filters_fail/7", ($scope) => _text($scope["#text/0"], $scope._.filters_fail ? boom() : "ok"), "__tests__/template.marko_2_filters_fail#0:4/subscribe");
const $try_content__setup = $try_content__filters_fail;
const $catch_content__filters_label = /*@__PURE__*/ _closure_get("filters_label/6", ($scope) => _text($scope["#text/0"], $scope._.filters_label), "__tests__/template.marko_1_filters_label#0:3/subscribe", 0, "__tests__/template.marko_0_filters_label#3/subscribers", 0);
const $catch_content__setup = $catch_content__filters_label;
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<div><button> </button></div>", "E ", $catch_content__setup);
const $filters = ($scope, filters) => {
	$filters_label($scope, filters?.label);
	$filters_fail($scope, filters?.fail);
	$if($scope, filters?.reject ? 0 : 1);
};
const $filters_label__closure = /*@__PURE__*/ _closure($catch_content__filters_label);
const $filters_label = /*@__PURE__*/ _const("filters_label", $filters_label__closure);
const $filters_fail__closure = /*@__PURE__*/ _closure($try_content__filters_fail);
const $filters_fail = /*@__PURE__*/ _const("filters_fail", $filters_fail__closure);
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $setup__$global_data = /*@__PURE__*/ _fill_global("__tests__/template.marko_0_$global_data#7", ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", _global_path);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
