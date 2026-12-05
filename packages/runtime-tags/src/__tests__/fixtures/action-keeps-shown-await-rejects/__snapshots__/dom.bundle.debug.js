// template.marko
const $template = "<p> </p><button>load</button><!><!>";
const $walks = "D l b%c";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko_3*content", "<s> </s>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<i>placeholder</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get("value/9", ($scope) => $try_content__await_promise($scope, $scope._.value), 0, "__tests__/template.marko_1_value#0:3/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__value($scope);
	$await_content($scope);
};
const $value__closure = /*@__PURE__*/ _closure($try_content__value);
const $value = /*@__PURE__*/ _let("value/3", $value__closure);
const $label = /*@__PURE__*/ _draft("label/4", ($scope) => _text($scope["#text/0"], $scope.label));
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/7", ($scope) => $load($scope, $scope.$pattern[0])), ($scope) => $scope.$loadFn, 0, "__tests__/template.marko_0_$pattern#7/action");
const $loadFn3 = /*@__PURE__*/ _const("$loadFn", ($scope) => $pattern2($scope, $scope.$loadFn));
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content, $catch_content);
function $setup($scope) {
	$value($scope, "first");
	$label($scope, "idle");
	$loadFn3($scope, $loadFn2($scope));
	$try($scope);
}
const $load__script = _script("__tests__/template.marko_0_load#8", ($scope) => _on($scope["#button/1"], "click", $scope.load));
const $load = /*@__PURE__*/ _const("load", $load__script);
const $loadFn2 = ($scope) => function() {
	$label($scope, "loading");
	return $value($scope, new Promise((_, reject) => {
		globalThis.fail = reject;
	})).catch(() => {});
};
_resumed["__tests__/template.marko_0/loadFn2"] = $loadFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
