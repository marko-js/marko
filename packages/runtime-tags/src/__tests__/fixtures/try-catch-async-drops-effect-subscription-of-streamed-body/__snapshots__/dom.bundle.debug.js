// template.marko
const $template = "<pre id=log></pre><!><button class=toggle> </button>";
const $walks = "b%b D l";
const $await_content2__$params = ($scope, x) => _text($scope["#text/0"], x);
const $placeholder_content2 = _content_resume("__tests__/template.marko/content#5", "inner loading");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", " ", " ");
const $try_content3__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content3__setup = ($scope) => {
	$await_content2($scope);
	$try_content3__await_promise($scope, rejectAfter(new Error("nope"), 2));
};
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#4", "caught <!>", "b%", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko/content#3", "loading");
const $try_content2__show__script = _script("__tests__/template.marko/effect/show#1", ($scope) => document.getElementById("log").textContent += "[" + $scope._._._.show + "]");
const $try_content2__show = /*@__PURE__*/ _closure_get("show/4", $try_content2__show__script, ($scope) => $scope._._._, "__tests__/template.marko/subscribe/show#2");
const $try_content2__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content3__setup, $placeholder_content2);
const $try_content2__setup = ($scope) => {
	$try_content2__show($scope);
	$try_content2__try($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter(1, 1));
};
const $show__closure = /*@__PURE__*/ _closure($try_content2__show);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => {
	_text($scope["#text/2"], $scope.show);
	$show__closure($scope);
});
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, true);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
