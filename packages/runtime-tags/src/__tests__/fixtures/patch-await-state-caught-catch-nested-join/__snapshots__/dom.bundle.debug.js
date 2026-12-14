// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_label__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : $scope._.input_label), "__tests__/template.marko_4_input_label#0:6_input_fail#0:8/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/11", $try_content__input_label__OR__input_fail, "__tests__/template.marko_4_input_label#0:6/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/13", $try_content__input_label__OR__input_fail, "__tests__/template.marko_4_input_fail#0:8/subscribe");
const $await_content2__draft__script = _script("__tests__/template.marko_3_draft#7", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope.draft);
});
const $await_content2__draft = /*@__PURE__*/ _fill_let("__tests__/template.marko_3_draft#7/fill", "draft/7", ($scope) => {
	_text($scope["#text/1"], $scope.draft);
	$await_content2__draft__script($scope);
});
const $await_content2__input_label__OR__input_same = /*@__PURE__*/ _or(4, ($scope) => $await_content2__draft($scope, $scope._._._.input_label + $scope._._._.input_same), "__tests__/template.marko_3_input_label#0:6_input_same#0:7/setup");
const $await_content2__input_label = /*@__PURE__*/ _closure_get("input_label/11", $await_content2__input_label__OR__input_same, "__tests__/template.marko_3_input_label#0:6/subscribe", ($scope) => $scope._._._, "__tests__/template.marko_0_input_label#6/subscribers", 0);
const $await_content2__setup__script = _script("__tests__/template.marko_3", ($scope) => _on($scope["#i/0"], "click", function() {
	$await_content2__draft($scope, $scope.draft + "!");
}));
const $await_content2__setup = ($scope) => {
	$await_content2__input_label($scope);
	$await_content2__input_same($scope);
	$await_content2__x($scope);
	$await_content2__setup__script($scope);
};
const $await_content2__input_same = /*@__PURE__*/ _closure_get("input_same/12", $await_content2__input_label__OR__input_same, "__tests__/template.marko_3_input_same#0:7/subscribe", ($scope) => $scope._._._, "__tests__/template.marko_0_input_same#7/subscribers", 0);
const $await_content2__x = /*@__PURE__*/ _closure_get("x/15", ($scope) => _text($scope["#text/2"], $scope._.x), "__tests__/template.marko_3_x#2:2/subscribe");
const $await_content2__$params = ($scope, y) => _text($scope["#text/3"], y);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<i><!>:<!><!></i>", " D%c%b%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__p = /*@__PURE__*/ _closure_get("p/14", ($scope) => $await_content__await_promise($scope, $scope._._.p), "__tests__/template.marko_2_p#0:9/subscribe", ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__p($scope);
	$await_content2($scope);
};
const $await_content__x__closure = /*@__PURE__*/ _closure($await_content2__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/14", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:9/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p, $await_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#10/fill", "resolve/10", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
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
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
	$input_same($scope, input.same);
	$input_fail($scope, input.fail);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content2__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_same__closure = /*@__PURE__*/ _closure($await_content2__input_same);
const $input_same = /*@__PURE__*/ _const("input_same", $input_same__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
