// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__item_fail = /*@__PURE__*/ _closure_get("item_fail/11", ($scope) => _text($scope["#text/0"], $scope._.item_fail ? boom("x") : "ok"), "__tests__/template.marko_4_item_fail#1:4/subscribe");
const $try_content__setup = $try_content__item_fail;
const $await_content__item_label = /*@__PURE__*/ _closure_get("item_label/10", ($scope) => _text($scope["#text/0"], $scope._._.item_label), "__tests__/template.marko_3_item_label#1:3/subscribe", ($scope) => $scope._._, "__tests__/template.marko_1_item_label#3/subscribers", 0);
const $await_content__setup = $await_content__item_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/9", ($scope) => $catch_content__await_promise($scope, $scope._._.p), "__tests__/template.marko_2_p#0:7/subscribe", ($scope) => $scope._._);
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<!><!><!>", "b%", $catch_content__setup);
const $for_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $for_content__setup = $for_content__try;
const $for_content__$params = ($scope, item) => {
	$for_content__item_label($scope, item?.label);
	$for_content__item_fail($scope, item?.fail);
};
const $for_content__item_label__closure = /*@__PURE__*/ _closure($await_content__item_label);
const $for_content__item_label = /*@__PURE__*/ _const("item_label", $for_content__item_label__closure);
const $for_content__item_fail__closure = /*@__PURE__*/ _closure($try_content__item_fail);
const $for_content__item_fail = /*@__PURE__*/ _const("item_fail", $for_content__item_fail__closure);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#7/fill", "p/7", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#8/fill", "resolve/8", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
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
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_items($scope, input.items);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
