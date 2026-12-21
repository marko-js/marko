// tags/counter.marko
const $template$1 = "<button class=inc> </button>";
const $walks$1 = " D l";
const $x = /*@__PURE__*/ _let("x/2", ($scope) => {
	_text($scope["#text/1"], $scope.x);
	_return($scope, $scope.x);
});
const $setup__script = _script("__tests__/tags/counter.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$x($scope, +$scope.x + 1);
}));
function $setup$1($scope) {
	_return_change($scope, $valueChange($scope));
	$x($scope, 1);
	$setup__script($scope);
}
const $valueChange = ($scope) => (_new_x) => $x($scope, _new_x);
_resumed["__tests__/tags/counter.marko/fn/$valueChange#0"] = $valueChange;
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b1b%c";
function getCounter() {
	return counter_default;
}
const $if_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	_var_change($scope._["BranchScopes:#text/0"], 0, "count");
}));
const $if_content__setup = $if_content__setup__script;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $count);
const $count = _var_resume("__tests__/template.marko/var/count#0", ($scope, count) => {});
function $setup($scope) {
	$dynamicTag($scope, getCounter());
}
const $if = /*@__PURE__*/ _if("#text/2", "<button class=reset>reset</button>", " ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
