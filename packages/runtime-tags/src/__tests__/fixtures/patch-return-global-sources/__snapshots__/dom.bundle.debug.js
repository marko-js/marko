// name.marko
const $template$2 = "";
const $walks$2 = "";
const $setup__$global_name = /*@__PURE__*/ _fill_global("__tests__/name.marko/global/$global_name#0", ($scope) => _return($scope, $scope.$global.name), "name");
const $setup$2 = $setup__$global_name;
var name_default = /*@__PURE__*/ _template("__tests__/name.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$2));

// value.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_p = /*@__PURE__*/ _const("input_p", ($scope) => _return($scope, $scope.input_p));
const $input$1 = ($scope, input) => $input_p($scope, input.p);
var value_default = /*@__PURE__*/ _template("__tests__/value.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = "<!><!><!><!><button><!>: <!> (<!>)</button>";
const $walks = "b1b1b1b D%c%c%l";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $name);
const $name = _var_resume("__tests__/template.marko/var/name#0", ($scope, name) => _text($scope["#text/7"], name));
const $dynamicTag3 = /*@__PURE__*/ _dynamic_tag("#text/4", 0, ($_) => $count);
const $input_on__OR__n = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+n#6", 16, ($scope) => $dynamicTag3($scope, $scope.input_on && value_default, ($_) => ({ p: $scope.n })));
const $input_on = /*@__PURE__*/ _const("input_on", ($scope) => {
	$dynamicTag($scope, $scope.input_on && name_default);
	$input_on__OR__n($scope);
});
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/2", 0, ($_) => $value);
const $value = _var_resume("__tests__/template.marko/var/value#1", ($scope, value) => _text($scope["#text/8"], value));
const $setup__$global_visible__OR__$global_city = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_visible+$global_city#4", ($scope) => $dynamicTag2($scope, $scope.$global.visible && value_default, ($_) => ({ p: $scope.$global.city })), "visible", "city");
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#5", /*@__PURE__*/ _fill_let("n/15", $input_on__OR__n));
const $setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/6"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__$global_visible__OR__$global_city($scope);
	$setup__script($scope);
}
const $count = _var_resume("__tests__/template.marko/var/count#2", ($scope, count) => _text($scope["#text/9"], count));
const $input = ($scope, input) => $input_on($scope, input.on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
