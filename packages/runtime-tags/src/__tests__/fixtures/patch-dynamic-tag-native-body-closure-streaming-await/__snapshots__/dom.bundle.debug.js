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
const $input$1 = ($scope, input) => {
	$input_as($scope, input.as);
	$input_content($scope, input.content);
};
const $input_content__closure = /*@__PURE__*/ _closure($inputasdiv_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var fold_default = /*@__PURE__*/ _template("__tests__/tags/fold.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $placeholder_content = _content_resume("__tests__/template.marko/content#3", "loading");
const $fold_content__filters_on = /*@__PURE__*/ _closure_get("filters_on/8", ($scope) => _text($scope["#text/1"], $scope._._._._.filters_on), ($scope) => $scope._._._._);
const $fold_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._._._._.filters,
		on: !$scope._._._._.filters.on,
		v: $scope._._.v
	});
}));
const $fold_content__setup = ($scope) => {
	$fold_content__filters_on($scope);
	$fold_content__setup__script($scope);
};
const $fold_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<button> </button>", " D ", $fold_content__setup);
const $else_content__setup = ($scope) => {
	$input_content($scope["#childScope/0"], $fold_content($scope));
	$input_as($scope["#childScope/0"]);
};
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<p>none</p>", 0, 0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $else_content__setup);
const $await_content__filters = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters#7", "filters/7", ($scope) => $await_content__if($scope, !$scope._._.filters ? 0 : 1), ($scope) => $scope._._);
const $await_content__setup = $await_content__filters;
const $await_content__v = /*@__PURE__*/ _const("v");
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#0", "input_promise/6", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $filters__closure = /*@__PURE__*/ _closure($await_content__filters);
const $filters = /*@__PURE__*/ _const("filters", ($scope) => {
	$filters_on($scope, $scope.filters?.on);
	$filters__closure($scope);
});
const $filters_on__closure = /*@__PURE__*/ _closure($fold_content__filters_on);
const $filters_on = /*@__PURE__*/ _const("filters_on", $filters_on__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#4"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}
const $input = ($scope, input) => $input_promise($scope, input.promise);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
