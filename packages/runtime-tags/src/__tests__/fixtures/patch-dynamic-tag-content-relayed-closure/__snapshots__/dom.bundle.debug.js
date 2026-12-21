// tags/wrap.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content$1 = $dynamicTag;
const $input$1 = ($scope, input) => $input_content$1($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, "D%l", 0, $input$1);

// tags/relay.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $wrap_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/relay.marko/subscribe/input_content#1", "input_content/4", ($scope) => $wrap_content__dynamicTag($scope, $scope._.input_content));
const $wrap_content__setup = $wrap_content__input_content;
const $wrap_content = /*@__PURE__*/ _content("__tests__/tags/relay.marko/content#0", "<!><!><!>", "b%", $wrap_content__setup);
function $setup$1($scope) {
	$input_content_direct($scope["#childScope/0"], $wrap_content($scope));
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $input_content__closure = /*@__PURE__*/ _closure($wrap_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var relay_default = /*@__PURE__*/ _template("__tests__/tags/relay.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $relay_content__filters_on = /*@__PURE__*/ _closure_get("filters_on/3", ($scope) => _text($scope["#text/1"], $scope._._.filters_on), ($scope) => $scope._._);
const $relay_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._._.filters,
		on: !$scope._._.filters.on
	});
}));
const $relay_content__setup = ($scope) => {
	$relay_content__filters_on($scope);
	$relay_content__setup__script($scope);
};
const $relay_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<button> </button>", " D ", $relay_content__setup);
const $else_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $relay_content($scope));
};
const $if = /*@__PURE__*/ _if("#text/0", "<p>none</p>", 0, 0, $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $else_content__setup);
const $filters = /*@__PURE__*/ _const("filters", ($scope) => {
	$filters_on($scope, $scope.filters?.on);
	$if($scope, !$scope.filters ? 0 : 1);
});
const $filters_on__closure = /*@__PURE__*/ _closure($relay_content__filters_on);
const $filters_on = /*@__PURE__*/ _const("filters_on", $filters_on__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#2"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $setup = $setup__$global_data;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
