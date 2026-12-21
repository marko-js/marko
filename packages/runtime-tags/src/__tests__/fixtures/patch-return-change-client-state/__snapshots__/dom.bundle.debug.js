// tags/counter-box/index.marko
const $template$1 = "<span> </span><button class=mode>b</button>";
const $walks$1 = "D l b";
const $input_onA__OR__input_onB__OR__mode = /*@__PURE__*/ _or_setup("__tests__/tags/counter-box/index.marko/setup/input_onA+input_onB+mode#2", 7, ($scope) => _return_change($scope, $scope.mode === "a" ? $scope.input_onA : $scope.input_onB), 2);
const $mode = /*@__PURE__*/ _fill("__tests__/tags/counter-box/index.marko/fill/mode#1", /*@__PURE__*/ _fill_let("mode/6", ($scope) => {
	_text($scope["#text/0"], $scope.mode);
	_return($scope, $scope.mode);
	$input_onA__OR__input_onB__OR__mode($scope);
}));
const $setup__script$1 = _script("__tests__/tags/counter-box/index.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$mode($scope, "b");
}));
function $setup$1($scope) {
	$mode($scope, "a");
	$setup__script$1($scope);
}
const $input_onA = /*@__PURE__*/ _const("input_onA", $input_onA__OR__input_onB__OR__mode);
const $input_onB = /*@__PURE__*/ _const("input_onB", $input_onA__OR__input_onB__OR__mode);
const $input = ($scope, input) => {
	$input_onA($scope, input.onA);
	$input_onB($scope, input.onB);
};
var counter_box_default = /*@__PURE__*/ _template("__tests__/tags/counter-box/index.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1), $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<p> </p><button class=set>set</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&D l b`)($walks$1);
const $last = _let("last/4", ($scope) => _text($scope["#text/2"], $scope.last));
const $setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/3"], "click", function() {
	_var_change($scope["#childScope/0"], 5, "count");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_onA($scope["#childScope/0"], $onA($scope));
	$input_onB($scope["#childScope/0"], $onB($scope));
	_var($scope, "#childScope/0", $count);
	$last($scope, "none");
	$setup__script($scope);
}
const $count = _var_resume("__tests__/template.marko/var/count#2", ($scope, count) => {});
const $onB = ($scope) => function(v) {
	$last($scope, "b" + v);
};
const $onA = ($scope) => function(v) {
	$last($scope, "a" + v);
};
_resumed["__tests__/template.marko/fn/$onB#1"] = $onB;
_resumed["__tests__/template.marko/fn/$onA#0"] = $onA;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
