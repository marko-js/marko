// tags/fold.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $inputasdiv_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $inputasdiv_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/fold.marko/subscribe/input_content#1", "input_content/5", ($scope) => $inputasdiv_content__dynamicTag($scope, $scope._.input_content), 0, "__tests__/tags/fold.marko/subscribers/input_content#2", 0);
const $inputasdiv_content__setup = $inputasdiv_content__input_content;
const $inputasdiv_content = /*@__PURE__*/ _content("__tests__/tags/fold.marko/content#0", "<!><!><!>", "b%", $inputasdiv_content__setup);
_content_closures_resume($inputasdiv_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputasdiv_content);
const $input_as = ($scope, input_as) => $dynamicTag($scope, input_as || "div");
const $input = ($scope, input) => {
	$input_as($scope, input.as);
	$input_content($scope, input.content);
};
const $input_content__closure = /*@__PURE__*/ _closure($inputasdiv_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var fold_default = /*@__PURE__*/ _template("__tests__/tags/fold.marko", $template$1, "b%c", 0, $input);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $Body_content__filters_on = /*@__PURE__*/ _closure_get("filters_on/3", ($scope) => _text($scope["#text/1"], $scope._._.filters_on), ($scope) => $scope._._);
const $Body_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._._.filters,
		on: !$scope._._.filters.on
	});
}));
const $Body_content__setup = ($scope) => {
	$Body_content__filters_on($scope);
	$Body_content__setup__script($scope);
};
const $Body_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<button> </button>", " D ", $Body_content__setup);
const $else_content__Body = ($scope, Body) => $input_content($scope["#childScope/0"], Body);
const $else_content__setup = ($scope) => {
	$input_as($scope["#childScope/0"]);
	$else_content__Body($scope, { content: $Body_content($scope) });
};
const $if = /*@__PURE__*/ _if("#text/0", "<p>none</p>", 0, 0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $else_content__setup);
const $filters = /*@__PURE__*/ _const("filters", ($scope) => {
	$filters_on($scope, $scope.filters?.on);
	$if($scope, !$scope.filters ? 0 : 1);
});
const $filters_on__closure = /*@__PURE__*/ _closure($Body_content__filters_on);
const $filters_on = /*@__PURE__*/ _const("filters_on", $filters_on__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#2"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $setup = $setup__$global_data;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
