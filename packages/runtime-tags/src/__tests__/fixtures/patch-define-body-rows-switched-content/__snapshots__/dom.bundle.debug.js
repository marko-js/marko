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
const $Body_content__walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)("D%l");
const $Body_content__template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($template$1);
const $template = "<!><!><!>";
const $walks = "b%c";
const $for_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Body_content__setup($scope["#childScope/0"]);
};
const $Body_content__filters_on = /*@__PURE__*/ _closure_get("filters_on/6", ($scope) => _text($scope["#text/1"], $scope._.filters_on));
const $Body_content__setup__script = _script("__tests__/template.marko/effect#5", ($scope) => _on($scope["#button/0"], "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._.filters,
		on: !$scope._.filters.on
	});
}));
const $Body_content__setup = ($scope) => {
	$Body_content__filters_on($scope);
	$Body_content__filters_b($scope);
	$Body_content__A($scope);
	$Body_content__B($scope);
	$Body_content__setup__script($scope);
};
const $Body_content__filters_b__OR__A__OR__B = /*@__PURE__*/ _or(3, ($scope) => $input_content($scope["#childScope/2"], $scope._.filters_b ? $scope._.B : $scope._.A), 2);
const $Body_content__filters_b = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/filters_b#7", "filters_b/7", $Body_content__filters_b__OR__A__OR__B);
const $Body_content__A = /*@__PURE__*/ _closure_get("A/8", $Body_content__filters_b__OR__A__OR__B);
const $Body_content__B = /*@__PURE__*/ _closure_get("B/9", $Body_content__filters_b__OR__A__OR__B);
const $B_content__filters_on = /*@__PURE__*/ _closure_get("filters_on/6", ($scope) => _text($scope["#text/1"], $scope._.filters_on));
const $B_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#i/0"], "click", function() {
	document.body.dataset.out = JSON.stringify({
		keys: Object.keys($scope._.filters),
		b: 1
	});
}));
const $B_content__setup = ($scope) => {
	$B_content__filters_on($scope);
	$B_content__setup__script($scope);
};
const $B_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<i>B <!></i>", " Db%", $B_content__setup);
const $A_content__filters_on = /*@__PURE__*/ _closure_get("filters_on/6", ($scope) => _text($scope["#text/1"], $scope._.filters_on));
const $A_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#i/0"], "click", function() {
	document.body.dataset.out = JSON.stringify({
		keys: Object.keys($scope._.filters),
		a: 1
	});
}));
const $A_content__setup = ($scope) => {
	$A_content__filters_on($scope);
	$A_content__setup__script($scope);
};
const $A_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<i>A <!></i>", " Db%", $A_content__setup);
const $filters = /*@__PURE__*/ _const("filters", ($scope) => {
	$filters_on($scope, $scope.filters?.on);
	$filters_b($scope, $scope.filters?.b);
});
const $filters_on__closure = /*@__PURE__*/ _closure($A_content__filters_on, $B_content__filters_on, $Body_content__filters_on);
const $filters_on = /*@__PURE__*/ _const("filters_on", $filters_on__closure);
const $filters_b__closure = /*@__PURE__*/ _closure($Body_content__filters_b);
const $filters_b = /*@__PURE__*/ _const("filters_b", $filters_b__closure);
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#6"), ($scope) => $filters($scope, $scope.$global.data.filters), "data", "filters", 0);
const $A = /*@__PURE__*/ _const("A");
const $B = /*@__PURE__*/ _const("B");
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", $Body_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Body_content__walks), $for_content__setup);
function $setup($scope) {
	$A($scope, { content: $A_content($scope) });
	$B($scope, { content: $B_content($scope) });
	$for($scope, [[1]]);
	$setup__$global_data($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
