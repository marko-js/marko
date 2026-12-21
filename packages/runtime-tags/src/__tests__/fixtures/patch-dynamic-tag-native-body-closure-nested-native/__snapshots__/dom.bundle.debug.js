// tags/fold.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $inputbspan_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $inputbspan_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/fold.marko/subscribe/input_content#3", "input_content/7", ($scope) => $inputbspan_content__dynamicTag($scope, $scope._._.input_content), ($scope) => $scope._._, "__tests__/tags/fold.marko/subscribers/input_content#5", 0);
const $inputbspan_content__setup = $inputbspan_content__input_content;
const $inputbspan_content = /*@__PURE__*/ _content("__tests__/tags/fold.marko/content#2", "<!><!><!>", "b%", $inputbspan_content__setup);
_content_closures_resume($inputbspan_content);
const $inputadiv_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputbspan_content);
const $inputadiv_content__input_b = /*@__PURE__*/ _closure_get_setup("__tests__/tags/fold.marko/subscribe/input_b#1", "input_b/6", ($scope) => $inputadiv_content__dynamicTag($scope, $scope._.input_b || "span"), 0, "__tests__/tags/fold.marko/subscribers/input_b#4", 0);
const $inputadiv_content__setup = $inputadiv_content__input_b;
const $inputadiv_content = /*@__PURE__*/ _content("__tests__/tags/fold.marko/content#0", "<!><!><!>", "b%", $inputadiv_content__setup);
_content_closures_resume($inputadiv_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputadiv_content);
const $input_a = ($scope, input_a) => $dynamicTag($scope, input_a || "div");
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
	$input_content($scope, input.content);
};
const $input_b__closure = /*@__PURE__*/ _closure($inputadiv_content__input_b);
const $input_b = /*@__PURE__*/ _const("input_b", $input_b__closure);
const $input_content__closure = /*@__PURE__*/ _closure($inputbspan_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var fold_default = /*@__PURE__*/ _template("__tests__/tags/fold.marko", $template$1, "b%c", 0, $input);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $fold_content__filters_on = /*@__PURE__*/ _closure_get("filters_on/3", ($scope) => _text($scope["#text/1"], $scope._._.filters_on), ($scope) => $scope._._);
const $fold_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._._.filters,
		on: !$scope._._.filters.on
	});
}));
const $fold_content__setup = ($scope) => {
	$fold_content__filters_on($scope);
	$fold_content__setup__script($scope);
};
const $fold_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<button> </button>", " D ", $fold_content__setup);
const $else_content__setup = ($scope) => {
	$input_content($scope["#childScope/0"], $fold_content($scope));
	$input_a($scope["#childScope/0"]);
	$input_b($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", "<p>none</p>", 0, 0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $else_content__setup);
const $filters = /*@__PURE__*/ _const("filters", ($scope) => {
	$filters_on($scope, $scope.filters?.on);
	$if($scope, !$scope.filters ? 0 : 1);
});
const $filters_on__closure = /*@__PURE__*/ _closure($fold_content__filters_on);
const $filters_on = /*@__PURE__*/ _const("filters_on", $filters_on__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#2"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $setup = $setup__$global_data;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
