// tags/show-label.marko
const $template = "<!><!><!>";
const $catch_content = _content$1("b0", "x");
const $try_content__filters_label = /*@__PURE__*/ _closure_get_setup("b3", 3, ($scope) => _text($scope.a, $scope._.c));
const $try_content__setup = $try_content__filters_label;
const $filters = ($scope, filters) => $filters_label($scope, filters?.label);
const $filters_label = /*@__PURE__*/ _const(2, /* @__PURE__ */ _closure($try_content__filters_label));
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("b1"), ($scope) => $filters($scope, $scope.$.data.filters), "data", "filters", 0);
const $try = /*@__PURE__*/ _try(0, "<span><button> </button></span>", "E ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_data($scope);
}

// template.marko
const $if_content__setup = ($scope) => $setup($scope.a);
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
