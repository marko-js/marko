// tags/counter-box/index.marko
const $template$1 = "<span> </span><button class=mode>b</button><button class=go>go</button>";
const $walks$1 = "D l b b";
const $input_onA__OR__input_onB__OR__mode__script = _script_patch(_filled_id("__tests__/tags/counter-box/index.marko/effect/input_onA+input_onB+mode#0 input_onA input_onB"), ($scope) => _on($scope["#button/2"], "click", $scope.mode === "a" ? $scope.input_onA : $scope.input_onB));
const $input_onA__OR__input_onB__OR__mode = /*@__PURE__*/ _or_setup("__tests__/tags/counter-box/index.marko/setup/input_onA+input_onB+mode#3", 8, ($scope) => {
	_return_change($scope, $scope.mode === "a" ? $scope.input_onA : $scope.input_onB);
	$input_onA__OR__input_onB__OR__mode__script($scope);
}, 2);
const $mode = /*@__PURE__*/ _fill("__tests__/tags/counter-box/index.marko/fill/mode#2", /*@__PURE__*/ _fill_let("mode/7", ($scope) => {
	_text($scope["#text/0"], $scope.mode);
	_return($scope, $scope.mode);
	$input_onA__OR__input_onB__OR__mode($scope);
}));
const $setup__script = _script("__tests__/tags/counter-box/index.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$mode($scope, "b");
}));
function $setup$1($scope) {
	$mode($scope, "a");
	$setup__script($scope);
}
const $input_onA = /*@__PURE__*/ _const("input_onA", $input_onA__OR__input_onB__OR__mode);
const $input_onB = /*@__PURE__*/ _const("input_onB", $input_onA__OR__input_onB__OR__mode);
const $input$1 = ($scope, input) => {
	$input_onA($scope, input.onA);
	$input_onB($scope, input.onB);
};
var counter_box_default = /*@__PURE__*/ _template("__tests__/tags/counter-box/index.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1), $input$1);

// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $if_content__input_p = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_p#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	$input_onA($scope["#childScope/0"], $onA($scope));
	$input_onB($scope["#childScope/0"], $onB($scope));
}));
const $if_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/2"], "click", function() {
	_var_change($scope["#childScope/0"], 5, "count");
}));
const $if_content__setup = ($scope) => {
	$if_content__input_p._($scope);
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__count);
	$if_content__setup__script($scope);
};
const $if_content__count = _var_resume("__tests__/template.marko/var/count#2", ($scope, count) => {});
const $last = _let("last/6", ($scope) => _text($scope["#text/1"], $scope.last));
function $setup($scope) {
	$last($scope, "none");
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<button class=set>set</button>`)($template$1), /*@__PURE__*/ ((_w0) => `0${_w0}& b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_p($scope, input.p);
};
const $input_p = /*@__PURE__*/ _const("input_p", $if_content__input_p);
const $onB = ($scope) => function(v) {
	$last($scope._, $scope._.input_p + "b" + v);
};
const $onA = ($scope) => function(v) {
	$last($scope._, $scope._.input_p + "a" + v);
};
_resumed[_filled_id("__tests__/template.marko/fn/$onB#1 ^input_p")] = $onB;
_resumed[_filled_id("__tests__/template.marko/fn/$onA#0 ^input_p")] = $onA;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
