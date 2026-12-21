// template.marko
const $template = "<button>inc</button><!><!>";
const $walks = " b%c";
const $await_content__x__script = _script("__tests__/template.marko/effect/x#4", ($scope) => console.log("await", $scope.x));
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/0"], $scope.x);
	$await_content__x__script($scope);
});
const $await_content__$params = $await_content__x;
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#3", "caught <!>", "b%", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__n = /*@__PURE__*/ _closure_get("n/3", ($scope) => $try_content__await_promise($scope, $scope._.n ? Promise.resolve($scope._.n) : Promise.reject(new Error("fail"))), 0, "__tests__/template.marko/subscribe/n#1");
const $try_content__setup = ($scope) => {
	$try_content__n($scope);
	$await_content($scope);
};
const $n__closure = /*@__PURE__*/ _closure($try_content__n);
const $n = /*@__PURE__*/ _let("n/2", $n__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
