// template.marko
const $template = "<p> </p><button class=plain>plain</button><button class=load>load</button><!><!><!>";
const $walks = "D l b b%b%c";
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content2 = _content_resume("__tests__/template.marko_5*content", "<i>loading</i>");
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<i>other loading</i>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__value = /*@__PURE__*/ _closure_get("value/12", ($scope) => $try_content2__await_promise($scope, $scope._.value), 0, "__tests__/template.marko_2_value#0:6/subscribe");
const $try_content2__setup = ($scope) => {
	$try_content2__value($scope);
	$await_content2($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<u> </u>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__other = /*@__PURE__*/ _closure_get("other/11", ($scope) => $try_content__await_promise($scope, $scope._.other), 0, "__tests__/template.marko_1_other#0:5/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__other($scope);
	$await_content($scope);
};
const $other__closure = /*@__PURE__*/ _closure($try_content__other);
const $other = /*@__PURE__*/ _let("other/5", $other__closure);
const $value__closure = /*@__PURE__*/ _closure($try_content2__value);
const $value = /*@__PURE__*/ _let("value/6", $value__closure);
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/8", ($scope) => {
	$load($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_0_$pattern#8/action", ($scope) => $scope.$loadFn, 1);
const $loadFn3 = /*@__PURE__*/ _const("$loadFn", ($scope) => $pattern2($scope, $scope.$loadFn));
const $try = /*@__PURE__*/ _try("#text/3", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $try2 = /*@__PURE__*/ _try("#text/4", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content2);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$other($scope, new Promise(() => {}));
}));
function $setup($scope) {
	$other($scope, Promise.resolve("other"));
	$value($scope, Promise.resolve("first"));
	$loadFn3($scope, $loadFn2($scope));
	$try($scope);
	$try2($scope);
	$setup__script($scope);
}
const $load__script = _script("__tests__/template.marko_0_load#9", ($scope) => _on($scope["#button/2"], "click", $scope.load));
const $load = /*@__PURE__*/ _const("load", $load__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/0"], $scope.pending ? "pending" : "idle"));
const $loadFn2 = ($scope) => function() {
	$value($scope, new Promise(() => {}));
};
_resumed["__tests__/template.marko_0/loadFn2"] = $loadFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
