// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_fail__OR__input_label = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : $scope._.input_label), "__tests__/template.marko_4_input_fail#0:6_input_label#0:7/setup");
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/11", $try_content__input_fail__OR__input_label, "__tests__/template.marko_4_input_fail#0:6/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_label($scope);
};
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/12", $try_content__input_fail__OR__input_label, "__tests__/template.marko_4_input_label#0:7/subscribe");
const $if_content__draft__script = _script("__tests__/template.marko_3_draft#4", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope.draft);
});
const $if_content__draft = /*@__PURE__*/ _fill_let_change("__tests__/template.marko_3_draft#4/fill", "draft/4", ($scope) => {
	_text($scope["#text/1"], $scope.draft);
	$if_content__draft__script($scope);
});
const $if_content__input_label__OR__n = /*@__PURE__*/ _or(3, ($scope) => $if_content__draft($scope, $scope._._._.input_label, $valueChange($scope)), "__tests__/template.marko_3_input_label#0:7_n#0:10/setup");
const $if_content__input_label = /*@__PURE__*/ _closure_get("input_label/12", $if_content__input_label__OR__n, "__tests__/template.marko_3_input_label#0:7/subscribe", ($scope) => $scope._._._, "__tests__/template.marko_0_input_label#7/subscribers", 0);
const $if_content__setup__script = _script("__tests__/template.marko_3", ($scope) => _on($scope["#i/0"], "click", function() {
	$if_content__draft($scope, $scope.draft + "!");
}));
const $if_content__setup = ($scope) => {
	$if_content__input_label($scope);
	$if_content__n($scope);
	$if_content__x._($scope);
	$if_content__setup__script($scope);
};
const $if_content__n = /*@__PURE__*/ _closure_get("n/14", $if_content__input_label__OR__n, "__tests__/template.marko_3_n#0:10/subscribe", ($scope) => $scope._._._);
const $if_content__x = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/2"], $scope._.x), "__tests__/template.marko_3_x#2:2/setup");
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<i><!>:<!></i>", " D%c%", $if_content__setup);
const $await_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/11", ($scope) => $await_content__if($scope, $scope._._.input_fail ? 0 : 1), "__tests__/template.marko_2_input_fail#0:6/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_fail#6/subscribers", 0);
const $await_content__setup = $await_content__input_fail;
const $await_content__x = /*@__PURE__*/ _const("x", $if_content__x);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/13", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:8/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#8/fill", "p/8", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#9/fill", "resolve/9", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $n__closure = /*@__PURE__*/ _closure($if_content__n);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#10/fill", "n/10", $n__closure);
const $try = /*@__PURE__*/ _try("#text/2", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$resolve($scope);
	$n($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_fail($scope, input.fail);
	$input_label($scope, input.label);
};
const $input_fail__closure = /*@__PURE__*/ _closure($await_content__input_fail, $try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_label__closure = /*@__PURE__*/ _closure($if_content__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $valueChange = ($scope) => function(v) {
	$n($scope._._._, +$scope._._._.n + 1);
};
_resumed["__tests__/template.marko_3/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
