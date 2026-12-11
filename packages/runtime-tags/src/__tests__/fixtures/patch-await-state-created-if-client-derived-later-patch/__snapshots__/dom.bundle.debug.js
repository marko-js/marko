// template.marko
const $template = "<button class=open>pend</button><button class=inc>inc</button><button class=settle>settle</button><!><!>";
const $walks = " b b b%c";
const $await_content__v = /*@__PURE__*/ _closure_get("v/15", ($scope) => _text($scope["#text/0"], $scope._.v), "__tests__/template.marko_2_v#1:2/subscribe");
const $await_content__setup = $await_content__v;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $if_content__v__closure = /*@__PURE__*/ _closure($await_content__v);
const $if_content__v = /*@__PURE__*/ _const("v", $if_content__v__closure);
const $if_content__input_label__OR__n = /*@__PURE__*/ _or(1, ($scope) => $if_content__v($scope, $scope._.input_label + $scope._.n), "__tests__/template.marko_1_input_label#0:8_n#0:11/setup");
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/3", 0, $if_content__input_label__OR__n, "__tests__/template.marko_1_input_label#0:8/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__p._($scope);
	$if_content__n._($scope);
	$await_content($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__p = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $if_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:9/setup");
const $if_content__n = /*@__PURE__*/ _if_closure("#text/3", 0, $if_content__input_label__OR__n, "__tests__/template.marko_1_n#0:11/setup");
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $if_content__p);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#10/fill", "resolve/10", ($scope) => _attr($scope["#button/2"], "disabled", !$scope.resolve));
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#11/fill", "n/11", $if_content__n);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$n($scope, +$scope.n + 1);
	});
	_on($scope["#button/2"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$resolve($scope);
	$n($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/3", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
