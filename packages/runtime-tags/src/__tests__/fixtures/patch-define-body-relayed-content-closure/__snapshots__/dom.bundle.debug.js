// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "D%l", 0, $input);

// template.marko
const $Body_content__walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)("D%l");
const $Body_content__template = /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}`)($template$1);
const $template = "<!><!><!>";
const $walks = "b%c";
const $Body_content2__filters_on = /*@__PURE__*/ _closure_get("filters_on/4", ($scope) => _text($scope["#text/1"], $scope._._._._.filters_on), ($scope) => $scope._._._._);
const $Body_content2__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._._._._.filters,
		on: !$scope._._._._.filters.on
	});
}));
const $Body_content2__setup = ($scope) => {
	$Body_content2__filters_on($scope);
	$Body_content2__setup__script($scope);
};
const $Body_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<button> </button>", " D ", $Body_content2__setup);
const $if_content2__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Body_content__setup($scope["#childScope/0"]);
	$Body_content__content($scope["#childScope/0"], $Body_content2($scope));
};
const $Body_content__filters_on = /*@__PURE__*/ _closure_get("filters_on/4", ($scope) => _text($scope["#text/0"], $scope._._._.filters_on), ($scope) => $scope._._._);
const $Body_content__setup = $Body_content__filters_on;
const $Body_content__content = ($scope, content) => $input_content($scope["#childScope/1"], content);
const $Body_content__$params = ($scope, $params2) => $Body_content__$temp($scope, $params2[0]);
const $Body_content__$temp = ($scope, $temp) => $Body_content__content($scope, $temp.content);
const $else_content__if = /*@__PURE__*/ _if("#text/0", $Body_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Body_content__walks), $if_content2__setup);
const $else_content__filters = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters#6", "filters/3", ($scope) => $else_content__if($scope, $scope._._.filters ? 0 : 1), ($scope) => $scope._._);
const $else_content__setup = $else_content__filters;
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<p>off</p>", 0, 0, "<!><!><!>", "b%", $else_content__setup);
const $if_content__filters_on = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, !$scope._.filters_on ? 0 : 1));
const $if_content__setup = $if_content__filters_on;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $filters__closure = /*@__PURE__*/ _closure($else_content__filters);
const $filters = /*@__PURE__*/ _const("filters", ($scope) => {
	$filters_on($scope, $scope.filters?.on);
	$if($scope, $scope.filters ? 0 : 1);
	$filters__closure($scope);
});
const $filters_on__closure = /*@__PURE__*/ _closure($Body_content__filters_on, $Body_content2__filters_on);
const $filters_on = /*@__PURE__*/ _const("filters_on", ($scope) => {
	$if_content__filters_on($scope);
	$filters_on__closure($scope);
});
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#3"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $setup = $setup__$global_data;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
