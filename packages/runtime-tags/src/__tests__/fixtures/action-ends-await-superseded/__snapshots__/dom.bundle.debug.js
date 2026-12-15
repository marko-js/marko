// template.marko
const $template = "<p> </p><button>load</button><button>cached</button><!><!>";
const $walks = "D l b b%c";
const $await_content__$params = ($scope, b) => _text($scope["#text/0"], b);
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<i>loading</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__books = /*@__PURE__*/ _closure_get("books/9", ($scope) => $try_content__await_promise($scope, $scope._.books), 0, "__tests__/template.marko_1_books#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__books($scope);
	$await_content($scope);
};
const $books__closure = /*@__PURE__*/ _closure($try_content__books);
const $books = /*@__PURE__*/ _let("books/4", $books__closure);
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/6", ($scope) => {
	$load($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_0_$pattern#6/action", ($scope) => $scope.$loadFn, 1);
const $loadFn3 = /*@__PURE__*/ _const("$loadFn", ($scope) => $pattern2($scope, $scope.$loadFn));
const $try = /*@__PURE__*/ _try("#text/3", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$books($scope, Promise.resolve("cached"));
}));
function $setup($scope) {
	$books($scope, Promise.resolve("none"));
	$loadFn3($scope, $loadFn2($scope));
	$try($scope);
	$setup__script($scope);
}
const $load__script = _script("__tests__/template.marko_0_load#7", ($scope) => _on($scope["#button/1"], "click", $scope.load));
const $load = /*@__PURE__*/ _const("load", $load__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/0"], $scope.pending ? "pending" : "idle"));
const $loadFn2 = ($scope) => function() {
	$books($scope, new Promise((resolve) => globalThis.settleLoad = resolve));
};
_resumed["__tests__/template.marko_0/loadFn2"] = $loadFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
