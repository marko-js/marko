// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_label__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : $scope._.input_label), "__tests__/template.marko_4_input_label#0:7_input_fail#0:8/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/12", $try_content__input_label__OR__input_fail, "__tests__/template.marko_4_input_label#0:7/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/13", $try_content__input_label__OR__input_fail, "__tests__/template.marko_4_input_fail#0:8/subscribe");
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/12", ($scope) => _text($scope["#text/1"], $scope._._._.input_label), "__tests__/template.marko_3_input_label#0:7/subscribe", ($scope) => $scope._._._, "__tests__/template.marko_0_input_label#7/subscribers", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__item($scope);
};
const $await_content__item = /*@__PURE__*/ _closure_get("item/15", ($scope) => _text($scope["#text/0"], $scope._.item), "__tests__/template.marko_3_item#2:2/subscribe");
const $await_content__$params = ($scope, x) => _text($scope["#text/2"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b><!>:<!>:<!></b>", "D%c%c%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__p = /*@__PURE__*/ _closure_get("p/14", ($scope) => $for_content__await_promise($scope, $scope._._.p), "__tests__/template.marko_2_p#0:9/subscribe", ($scope) => $scope._._);
const $for_content__setup = ($scope) => {
	$for_content__p($scope);
	$await_content($scope);
};
const $for_content__item__closure = /*@__PURE__*/ _closure($await_content__item);
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__item__closure);
const $for_content__$params = $for_content__item;
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $catch_content__input_items = /*@__PURE__*/ _closure_get("input_items/11", ($scope) => $catch_content__for($scope, [$scope._.input_items]), "__tests__/template.marko_1_input_items#0:6/subscribe", 0, "__tests__/template.marko_0_input_items#6/subscribers", 0);
const $catch_content__setup = $catch_content__input_items;
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($for_content__p);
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
	$input_items($scope, input.items);
	$input_label($scope, input.label);
	$input_fail($scope, input.fail);
};
const $input_items__closure = /*@__PURE__*/ _closure($catch_content__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
