// template.marko
const $template = "<p> </p><button>load</button><button>type</button><!><div><!></div>";
const $walks = "D l b b%bD%l";
const $await_content3__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<i>placeholder</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get("value/12", ($scope) => $try_content__await_promise($scope, $scope._.value), "__tests__/template.marko_1_value#0:5/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__value($scope);
	$try_content__other($scope);
	$await_content($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<s> </s>", "D ");
const $try_content__await_promise2 = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $try_content__other = /*@__PURE__*/ _closure_get("other/13", ($scope) => $try_content__await_promise2($scope, $scope._.other), "__tests__/template.marko_1_other#0:6/subscribe");
const $await_content3 = /*@__PURE__*/ _await_content("#text/4", "<em> </em>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/4", $await_content3__$params);
const $value__closure = /*@__PURE__*/ _closure($try_content__value);
const $value = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_value#5/fill", "value/5", ($scope) => {
	$await_promise($scope, $scope.value);
	$value__closure($scope);
});
const $other__closure = /*@__PURE__*/ _closure($try_content__other);
const $other = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_other#6/fill", "other/6", $other__closure);
const $label = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_label#7/fill", "label/7", ($scope) => _text($scope["#text/0"], $scope.label));
const $pattern2 = _action_resume(_let("$pattern/10", ($scope) => $load($scope, $scope.$pattern[0])), ($scope) => $scope.$loadFn, 0, "__tests__/template.marko_0_$pattern#10/action");
const $loadFn3 = /*@__PURE__*/ _const("$loadFn", ($scope) => $pattern2($scope, $scope.$loadFn));
const $try = /*@__PURE__*/ _try("#text/3", "<!><!><!><!>", "b%b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$label($scope, "typed");
	$other($scope, new Promise((resolve) => {
		globalThis.settleOther = resolve;
	}));
}));
function $setup($scope) {
	$await_content3($scope);
	$value($scope, "first");
	$other($scope, "first");
	$label($scope, "idle");
	$loadFn3($scope, $loadFn2($scope));
	$try($scope);
	$setup__script($scope);
}
const $load__script = _script("__tests__/template.marko_0_load#11", ($scope) => _on($scope["#button/1"], "click", $scope.load));
const $load = /*@__PURE__*/ _const("load", $load__script);
const $loadFn2 = ($scope) => function() {
	$label($scope, "loading");
	return $value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
_resumed["__tests__/template.marko_0/loadFn2"] = $loadFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
